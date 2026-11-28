import { diagnostic, binomialMass, normalSurvival, normalBin, normalDensity, normalUpdate } from './models.mjs';

const $ = id => document.getElementById(id);
const val = id => $(id).valueAsNumber;
const txt = (id, value) => { $(id).textContent = value; };
const number = new Intl.NumberFormat('en', { maximumFractionDigits: 2 });
const pct = x => {
  if (x === null) return 'Undefined';
  if (x <= 0) return '0%';
  if (x >= 1) return '100%';
  if (x < 0.0001) return '< 0.01%';
  if (x > 0.9999) return '> 99.99%';
  return number.format(x * 100) + '%';
};
const prettyCount = x => Math.abs(x) < 1e-8 ? '0' : number.format(x);
const f2 = x => x.toFixed(2);

function showInput(id, label) {
  txt(id + '-value', label);
  $(id).setAttribute('aria-valuetext', label);
}

function connect(form, run, presets, prefix) {
  form.addEventListener('input', run);
  form.addEventListener('reset', event => {
    // Reset the binomial threshold bound before the browser clamps the default threshold.
    if (prefix === 'binom') $('threshold').max = $('trials').defaultValue;
    requestAnimationFrame(run);
  });
  form.addEventListener('submit', event => event.preventDefault());
  form.querySelectorAll('button[data-' + prefix + '-preset]').forEach(button => {
    button.addEventListener('click', () => {
      const values = presets[button.dataset[prefix + 'Preset']];
      if (prefix === 'binom') $('threshold').max = values.trials;
      for (const [id, value] of Object.entries(values)) $(id).value = value;
      run();
    });
  });
  form.querySelectorAll('output').forEach(el => el.setAttribute('aria-hidden', 'true'));
  run();
}

function renderBayes() {
  const p = val('prevalence'), s = val('sensitivity'), c = val('specificity');
  showInput('prevalence', p + '%'); showInput('sensitivity', s + '%'); showInput('specificity', c + '%');
  const result = diagnostic(p / 100, s / 100, c / 100);
  const { tp, fn, fp, tn, positive, posterior } = result;
  txt('bayes-posterior', pct(posterior)); txt('bayes-positive', prettyCount(positive));
  for (const [id, n] of Object.entries({ 'true-positive': tp, 'false-negative': fn, 'false-positive': fp, 'true-negative': tn })) txt(id, prettyCount(n));
  const [first, second] = $('bayes-split').children;
  first.style.width = (posterior ?? 0) * 100 + '%';
  second.style.width = (posterior === null ? 0 : 1 - posterior) * 100 + '%';
  txt('bayes-split-label', positive ? `${prettyCount(tp)} expected true positives and ${prettyCount(fp)} expected false positives.` : 'This test produces no positive results in the modeled population.');
  txt('bayes-formula', positive ? `${prettyCount(tp)} ÷ (${prettyCount(tp)} + ${prettyCount(fp)}) = ${pct(posterior)} (rounded)` : 'No positive results are possible, so conditioning on a positive result is undefined.');
}

const C = { l: 47, r: 542, t: 15, b: 194 };
function axes(max, ymin, ymax, ticks, bottom, density = false) {
  const xx = x => C.l + (x - ymin) / (ymax - ymin) * (C.r - C.l);
  const yy = y => C.b - y / max * (C.b - C.t);
  const h = [0, 0.25, 0.5, 0.75, 1].map(i => {
    const v = max * i, y = yy(v);
    return `<line class="grid" x1="${C.l}" y1="${y}" x2="${C.r}" y2="${y}"/><text x="${C.l - 7}" y="${y + 4}" text-anchor="end">${density ? number.format(v) : (v * 100).toFixed(v < .12 ? 1 : 0) + '%'}</text>`;
  }).join('') + `<path class="axis" fill="none" d="M${C.l} ${C.t}V${C.b}H${C.r}"/>` + ticks.map(x => {
    const px = xx(x);
    return `<line class="axis" x1="${px}" y1="${C.b}" x2="${px}" y2="${C.b + 4}"/><text x="${px}" y="${C.b + 19}" text-anchor="middle">${number.format(x)}</text>`;
  }).join('') + `<text x="${(C.l + C.r) / 2}" y="234" text-anchor="middle">${bottom}</text>`;
  return { xx, yy, h };
}
function path(points, xx, yy) {
  return points.map(([x, y], i) => (i ? 'L' : 'M') + f2(xx(x)) + ' ' + f2(yy(y))).join(' ');
}

function renderBinom() {
  const n = val('trials'), p = val('success');
  $('threshold').max = n;
  const k = val('threshold');
  showInput('trials', n); showInput('success', f2(p)); showInput('threshold', k);
  const mass = binomialMass(n, p), mean = n * p, sd = Math.sqrt(n * p * (1 - p));
  const approximate = mass.map((_, i) => normalBin(i, mean, sd));
  const exactTail = k === 0 ? 1 : mass.slice(k).reduce((a, b) => a + b, 0);
  const approxTail = normalSurvival((k - 0.5 - mean) / sd);
  txt('binom-exact', pct(exactTail)); txt('binom-approx', pct(approxTail));
  txt('binom-detail', `np = ${f2(mean)} · n(1−p) = ${f2(n * (1 - p))} · normal cutoff: ${k - 0.5}`);
  txt('binom-plot-desc', `For ${n} trials with p = ${f2(p)}, the tail from count ${k} is exactly ${pct(exactTail)} when rounded. The continuity-corrected normal approximation gives ${pct(approxTail)}.`);
  const ticks = [...new Set([0, ...[1, 2, 3, 4, 5].map(i => Math.round(n * i / 5))])];
  const { xx, yy, h } = axes(Math.max(...mass, ...approximate) * 1.05, -0.5, n + 0.5, ticks, 'Number of successes');
  const step = xx(1) - xx(0), width = step * (n > 45 ? 0.88 : 0.78);
  const bars = mass.map((v, i) => `<rect class="${i < k ? 'mass' : 'tail'}" x="${f2(xx(i) - width / 2)}" y="${f2(yy(v))}" width="${f2(width)}" height="${f2(Math.max(0, C.b - yy(v)))}"/>`).join('');
  $('binom-plot').querySelector('g').innerHTML = h + bars + `<path class="curve likelihood" d="${path(approximate.map((v, i) => [i, v]), xx, yy)}"/>`;
}

function renderNormal() {
  const m0 = val('prior-mean'), s0 = val('prior-sd'), xbar = val('sample-mean'), n = val('sample-n'), s = val('sample-sd');
  for (const [id, value] of Object.entries({
    'prior-mean': m0.toFixed(1), 'prior-sd': s0.toFixed(1), 'sample-mean': xbar.toFixed(1), 'sample-n': n, 'sample-sd': s.toFixed(1),
  })) showInput(id, value);
  const { mean, sd, standardError, priorPrecision, dataPrecision, dataWeight } = normalUpdate(m0, s0, xbar, n, s);
  txt('normal-mean', f2(mean)); txt('normal-sd', f2(sd));
  txt('normal-detail', `Prior precision ${f2(priorPrecision)} + data precision ${f2(dataPrecision)}. Data weight in the posterior mean: ${pct(dataWeight)}.`);
  txt('normal-plot-desc', `Prior mean ${f2(m0)} with standard deviation ${f2(s0)}. The normalized likelihood is centered at ${f2(xbar)} with standard error ${f2(standardError)}. The posterior mean is ${f2(mean)} with standard deviation ${f2(sd)}.`);
  const min = Math.min(m0 - 3.4 * s0, xbar - 3.4 * standardError, mean - 3.4 * sd);
  const max = Math.max(m0 + 3.4 * s0, xbar + 3.4 * standardError, mean + 3.4 * sd);
  const span = max - min;
  const ticks = Array.from({ length: 6 }, (_, i) => min + (0.07 + 0.86 * i / 5) * span);
  const { xx, yy, h } = axes(1.1 * normalDensity(mean, mean, sd), min, max, ticks, 'Possible value of the unknown mean', true);
  const series = [[m0, s0, 'prior'], [xbar, standardError, 'likelihood'], [mean, sd, 'posterior']].map(([m, st, name]) => {
    // Merge fine samples around the peak with samples of the entire shared axis.
    const xs = Array.from({ length: 161 }, (_, i) => min + i * span / 160)
      .concat(Array.from({ length: 81 }, (_, i) => m + (i - 40) * st / 10).filter(x => x > min && x < max))
      .sort((a, b) => a - b);
    const pts = xs.map(x => [x, normalDensity(x, m, st)]);
    return `<path class="curve ${name}" d="${path(pts, xx, yy)}"/>`;
  });
  $('normal-plot').querySelector('g').innerHTML = h + series.join('');
}

connect($('bayes-controls'), renderBayes, {
  rare: { prevalence: 1, sensitivity: 95, specificity: 98 },
  common: { prevalence: 10, sensitivity: 95, specificity: 98 },
}, 'bayes');
connect($('binom-controls'), renderBinom, {
  skewed: { trials: 18, success: 0.08, threshold: 3 },
  bell: { trials: 100, success: 0.5, threshold: 56 },
}, 'binom');
connect($('normal-controls'), renderNormal, {
  strong: { 'prior-mean': 0, 'prior-sd': 0.4, 'sample-mean': 3, 'sample-n': 4, 'sample-sd': 2 },
  informative: { 'prior-mean': 0, 'prior-sd': 2, 'sample-mean': 3, 'sample-n': 40, 'sample-sd': 2 },
}, 'normal');

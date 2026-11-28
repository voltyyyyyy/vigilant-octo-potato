export function diagnostic(prevalence, sensitivity, specificity, population = 10000) {
  const condition = population * prevalence;
  const healthy = population - condition;
  const tp = condition * sensitivity;
  const fp = healthy * (1 - specificity);
  const positive = tp + fp;
  return { tp, fn: condition - tp, fp, tn: healthy - fp, positive, posterior: positive > 0 ? tp / positive : null };
}

export function binomialMass(n, p) {
  const mass = Array(n + 1).fill(0);
  if (p === 0 || p === 1) {
    mass[p ? n : 0] = 1;
    return mass;
  }
  // Set the mode to a relative weight of 1, walk both ways using ratios, then normalize.
  const mode = Math.min(n, Math.floor((n + 1) * p));
  mass[mode] = 1;
  for (let i = mode; i > 0; i--) mass[i - 1] = mass[i] * (i / (n - i + 1)) * ((1 - p) / p);
  for (let i = mode; i < n; i++) mass[i + 1] = mass[i] * ((n - i) / (i + 1)) * (p / (1 - p));
  const sum = mass.reduce((a, b) => a + b, 0);
  return mass.map(x => x / sum);
}

// Approximation to the complementary error function on [0, ∞).
// Evaluating tails directly avoids subtracting tiny probabilities from 1.
function erfcPositive(z) {
  if (!z) return 1;
  const t = 1 / (1 + z / 2);
  return t * Math.exp(-z * z - 1.26551223 + t * (
    1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (
      0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))
    ))))
  ));
}

export function normalSurvival(z) {
  const h = 0.5 * erfcPositive(Math.abs(z) / Math.SQRT2);
  return z >= 0 ? h : 1 - h;
}
export function normalBin(i, mean, sd) {
  const lo = (i - 0.5 - mean) / sd;
  const hi = (i + 0.5 - mean) / sd;
  return Math.max(0, lo + hi < 0 ? normalSurvival(-hi) - normalSurvival(-lo) : normalSurvival(lo) - normalSurvival(hi));
}
export function normalDensity(x, mean, sd) {
  return Math.exp(-0.5 * ((x - mean) / sd) ** 2) / (Math.sqrt(2 * Math.PI) * sd);
}
export function normalUpdate(priorMean, priorSD, sampleMean, sampleSize, observationSD) {
  const priorPrecision = 1 / priorSD ** 2;
  const dataPrecision = sampleSize / observationSD ** 2;
  const total = priorPrecision + dataPrecision;
  return {
    mean: (priorMean * priorPrecision + sampleMean * dataPrecision) / total,
    sd: Math.sqrt(1 / total),
    standardError: observationSD / Math.sqrt(sampleSize),
    priorPrecision,
    dataPrecision,
    dataWeight: dataPrecision / total,
  };
}

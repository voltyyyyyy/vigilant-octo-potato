---
aliases: ["Chebyshev", "Markov"]
---

# Markov and Chebyshev inequalities

[[SC2500 notes/START HERE|START HERE]] · [[05 Concentration and sample averages|Lesson 5]]

> [!question] Guiding question
> How much can we say about a tail if we only know one or two moments?

> [!tip] Key idea
> Markov controls a nonnegative random variable using its mean. Chebyshev applies Markov to the squared deviation from the mean.

If a nonnegative quantity has a small average, there is only so much probability it can place on very large values. Every outcome above the threshold already contributes at least the threshold. For a two-sided question about missing the mean, squared deviations make departures in either direction count the same way.

## Explanation and derivation

A concentration inequality bounds the chance of a large deviation. Since $\{|X-\mathbb{E}[X]|<t\}$ is the complement of $\{|X-\mathbb{E}[X]|\ge t\}$, subtracting an upper bound $c$ from one gives
$\textcolor{teal}{\mathbb{P}(|X-\mathbb{E}[X]|<t)\ge1-c}$.
A one-sided bound instead controls only deviations above or below a threshold.

For $X\ge0$ with finite mean and $t>0$, the inequality $X\ge t\mathbf{1}_{\{X\ge t\}}$ holds on both the event and its complement. Taking expectations gives $\mathbb{E}[X]\ge t\mathbb{E}[\mathbf{1}_{\{X\ge t\}}]=t\mathbb{P}(X\ge t)$. Divide by $t$ for Markov's inequality.

$$
\mathbb{P}(X\ge t)\le \frac{\mathbb{E}[X]}{t}.
$$

With a density, split $\int_0^\infty xf_X(x)\,\mathrm{d} x$ at $t$. The first part is nonnegative and the second is at least $t\int_t^\infty f_X(x)\,\mathrm{d} x=t\mathbb{P}(X\ge t)$.

![Figure: tails](assets/fig-tails.svg)

One shaded upper tail for Markov, and two plum tails outside the teal central interval for two-sided concentration.

For a variable $X$ with mean $\mu$ and finite variance, apply Markov to $Y=(X-\mu)^2\ge0$ at threshold $s=t^2$. The event $\{Y\ge s\}$ is $\{|X-\mu|\ge\sqrt{s}\}$, so Chebyshev's inequality follows.

$$
\mathbb{P}(|X-\mu|\ge t)\le \frac{\mathbb{E}[(X-\mu)^2]}{t^2}
 =\frac{\operatorname{Var}(X)}{t^2}.
$$

A lower bound on the central event follows by taking complements. The original $X$ in Chebyshev may take negative values because Markov acts on the square.

Use Markov with a nonnegative quantity and a known mean. Use Chebyshev when you have a finite variance and want a guarantee about distance from the mean. The resulting number is an upper limit, so the actual tail can be much smaller.

## Connect this to

- [[Expectation]]
- [[Variance, covariance, and correlation]]
- [[Sample averages and the weak law]]
- [[Hoeffding's inequality]]
- [[Loss, risk, and generalization]]

**Previous:** [[Multivariate normal distributions]] · **Next:** [[Sample averages and the weak law]]

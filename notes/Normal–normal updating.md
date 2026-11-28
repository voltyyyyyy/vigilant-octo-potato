# Normal–normal updating

[[SC2500 notes/START HERE|START HERE]] · [[07 Bayesian inference and prediction|Lesson 7]]

> [!question] Guiding question
> How do prior and sample information combine when the observation variance is known?

> [!tip] Key idea
> Completing the square shows how prior precision and data precision add. Precision is inverse variance.

The example starts with a prior centered at 100 g and then receives a sample average. The updated center should lean toward whichever represents the more precise measurement of the mean. In the algebra, the coefficient of the squared term records how strongly each information source penalizes moving away from its preferred center.

## Explanation and derivation

Suppose $\mu\sim\mathcal{N}(\mu_0,\tau_0^2)$ and, given $\mu$, the $X_i$ are independent $\mathcal{N}(\mu,\sigma^2)$ with known $\sigma^2$. Multiplying the likelihood by the prior gives

$$
\pi(\mu\mid D)\propto\exp\!\left[
 -\frac12\left(\frac{\sum_i(x_i-\mu)^2}{\sigma^2}
             +\frac{(\mu-\mu_0)^2}{\tau_0^2}\right)\right].
$$

Expanding the likelihood's square gives $\sum_i(x_i-\mu)^2=\sum_i x_i^2-2\mu\sum_i x_i+n\mu^2$. The prior contributes $\mu^2-2\mu\mu_0+\mu_0^2$. Drop terms constant in $\mu$. If

$$
A=\frac n{\sigma^2}+\frac1{\tau_0^2},
 \qquad B=\frac{\sum_i x_i}{\sigma^2}+\frac{\mu_0}{\tau_0^2},
$$

the resulting quadratic is $A\mu^2-2B\mu=A(\mu-B/A)^2-B^2/A$. The $\mu$-independent term disappears upon normalization. Thus the posterior is $\mathcal{N}(\mu_n,\tau_n^2)$, where

$$
\begin{aligned}
\tau_n^2&=\frac1A=\frac{\sigma^2\tau_0^2}{n\tau_0^2+\sigma^2},\\
 \mu_n&=\frac BA=
 \frac{\sigma^2}{n\tau_0^2+\sigma^2}\mu_0+
 \frac{n\tau_0^2}{n\tau_0^2+\sigma^2}\bar x.
\end{aligned}
$$

The inverse variance is called precision. Posterior precision adds prior precision and data precision. The means are weighted by their relative precisions. As $n$ increases, divide the data weight's numerator and denominator by $n\tau_0^2$ to get $1/(1+\sigma^2/(n\tau_0^2))\to1$. The posterior variance decreases as its inverse $A$ increases. Its ratio to $\sigma^2/n$ is $n\tau_0^2/(n\tau_0^2+\sigma^2)$, the same weight tending to 1. With a more diffuse prior ($\tau_0^2\to\infty$ at fixed $n$), $\mu_n\to\bar x$ and $\tau_n^2\to\sigma^2/n$. In the frequentist version, $\mu$ is fixed and $\bar X_n$ itself has sampling variance $\sigma^2/n$.

## Worked example

With $\mu_0=100,\tau_0^2=4,\sigma^2=1$ and observed measurements $99,101,103$, $\bar x=101$. The posterior variance is $1/(3+1/4)=4/13$, and the mean is

$$
\mu_3=\frac{303+25}{3+1/4}=\frac{1312}{13}\approx100.923.
$$

The posterior shifts toward the observed average and has smaller variance than the prior.

![Figure: posterior](assets/fig-posterior.svg)

The left panel uses the 100 g example to illustrate the normal update. The right panel compares two priors with the same mean and different strength.

At fixed observation noise, taking more readings gives the sample average more weight. At fixed sample size, sharpening the prior has the opposite effect. The posterior spread describes uncertainty about the mean, which is only one part of a future reading’s spread.

Hold the two means apart in the [normal updating experiment](/sc2500/labs/#posterior). Increase the sample size and watch the posterior move toward the sample mean and narrow.

## Connect this to

- [[The normal distribution]]
- [[SC2500 notes/Bayesian updating|Bayesian updating]]
- [[Posterior predictive distributions]]

**Previous:** [[SC2500 notes/Bayesian updating|Bayesian updating]] · **Next:** [[Posterior predictive distributions]]

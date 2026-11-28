# Posterior predictive distributions

[[SC2500 notes/START HERE|START HERE]] · [[07 Bayesian inference and prediction|Lesson 7]]

> [!question] Guiding question
> How do we predict a future observation while keeping the uncertainty about the parameter?

> [!tip] Key idea
> Average each conditional prediction over the posterior. Predictive uncertainty includes both observation noise and uncertainty about the parameter.

Imagine ordering one more measurement after using earlier readings to estimate a mean. Even if you knew the mean exactly, the next reading would still vary. Since the mean is uncertain too, first ask what the future looks like at each possible mean, then average those answers using the posterior weights.

## Explanation and derivation

Assume the future observation $X_{\mathrm{new}}$ is independent of $D$ given $\theta$, so $p(x_{\mathrm{new}}\mid D,\theta)=p(x_{\mathrm{new}}\mid\theta)$. Factor the conditional joint density of $X_{\mathrm{new}},\theta$ given $D$ and integrate out $\theta$. Substituting the posterior from [[SC2500 notes/Bayesian updating|Bayesian updating]] gives

$$
\begin{aligned}
\textcolor{purple}{p(x_{\mathrm{new}}\mid D)}
 &=\textcolor{teal}{\int p(x_{\mathrm{new}}\mid\theta)\pi(\theta\mid D)\,\mathrm{d}\theta}\\
 &=\frac{\int p(x_{\mathrm{new}}\mid\theta)\pi(\theta)\prod_i p(x_i\mid\theta)\,\mathrm{d}\theta}
 {\int \pi(u)\prod_i p(x_i\mid u)\,\mathrm{d} u}.
\end{aligned}
$$

The posterior is a distribution over parameters. The predictive law is a distribution over a future observation.

## Predicting one more normal observation

In the preceding model, write $X_{\mathrm{new}}=\mu+\epsilon$, with $\epsilon\sim\mathcal{N}(0,\sigma^2)$ independent of the posterior draw of $\mu$. Conditional independence lets the exponential expectation factor.

$$
M_{X_{\mathrm{new}}\mid D}(t)
 =M_{\mu\mid D}(t)M_\epsilon(t)
 =e^{\mu_n t+\tau_n^2t^2/2}e^{\sigma^2 t^2/2}
 =e^{\mu_n t+(\tau_n^2+\sigma^2)t^2/2}.
$$

The normal MGF in [[The normal distribution]] and its uniqueness give $X_{\mathrm{new}}\mid D\sim\mathcal{N}(\mu_n,\sigma^2+\tau_n^2)$. The extra $\tau_n^2$ accounts for uncertainty about $\mu$. In the worked example the predictive variance is $1+4/13=17/13$.

A posterior interval for the mean and a predictive interval for a new reading answer different questions. In the normal example, the predictive variance adds measurement noise to the posterior variance of the mean.

Use the [normal updating experiment](/sc2500/labs/#posterior) to see how the posterior for the mean narrows with sample size. The predictive calculation above adds the observation variance to that remaining uncertainty.

## Connect this to

- [[SC2500 notes/Bayesian updating|Bayesian updating]]
- [[Normal–normal updating]]
- [[The normal distribution]]
- [[Moment-generating functions]]

**Previous:** [[Normal–normal updating]] · **Next:** [[Bayes classification and naive Bayes]]

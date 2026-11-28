---
aliases: ["Posterior", "Prior"]
---

# Bayesian updating

[[SC2500 notes/START HERE|START HERE]] · [[07 Bayesian inference and prediction|Lesson 7]]

> [!question] Guiding question
> How do we turn a prior distribution and the likelihood into a new parameter distribution?

> [!tip] Key idea
> Multiply prior by likelihood and normalize over the parameter. The denominator is the marginal likelihood, not a fitted-parameter likelihood.

## Explanation and derivation

Bayes' rule for events extends to densities. Start with a prior density $\pi(\theta)$ for an unknown parameter, and a sampling density $p(x\mid\theta)$. The joint density for $\theta$ and the conditionally i.i.d.\ sample $D=(x_1,\ldots,x_n)$ is $\pi(\theta)p(D\mid\theta)=\pi(\theta)\prod_i p(x_i\mid\theta)$. Integrating this joint density over a dummy parameter $u$ gives the marginal density $p(D)=\int\pi(u)\prod_i p(x_i\mid u)\,\mathrm{d} u$. Divide the joint by this positive marginal, as in [[Conditional distributions and independence#Conditional densities|Conditional distributions and independence]], to get

$$
\pi(\theta\mid D)=
 \frac{\textcolor{purple}{\pi(\theta)}\prod_i p(x_i\mid\theta)}
 {\int \pi(u)\prod_i p(x_i\mid u)\,\mathrm{d} u}.
$$

For discrete parameters, use a sum. The denominator is the evidence and is constant with respect to $\theta$, so the numerator identifies the posterior kernel. For sequential updating, factor $p(D,D'\mid\theta)=p(D'\mid D,\theta)p(D\mid\theta)$. The factor $\pi(\theta)p(D\mid\theta)$ is proportional to $\pi(\theta\mid D)$. Thus the new posterior is proportional to $p(D'\mid D,\theta)\pi(\theta\mid D)$.

A maximum a posteriori (MAP) estimate is a maximizer of the posterior density. The evidence is constant in $\theta$. Taking logs of the remaining product turns the likelihood terms into a sum, giving

$$
\widehat\theta_{\mathrm{MAP}}
 =\operatorname*{arg\,max}_\theta\left[\log\pi(\theta)+\sum_i\log p(x_i\mid\theta)\right].
$$

When the prior is positive and its log contributes negligibly compared with a well-behaved, identifying log likelihood, MAP and MLE can approach the same parameter. Such convergence depends on the model and prior.

## Connect this to

- [[SC2500 notes/Bayes' rule for events|Bayes' rule for events]]
- [[Conditional distributions and independence]]
- [[Maximum likelihood estimation]]
- [[Normal–normal updating]]
- [[Posterior predictive distributions]]

**Previous:** [[Bernoulli information and efficiency]] · **Next:** [[Normal–normal updating]]

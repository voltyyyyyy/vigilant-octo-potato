---
aliases: ["MLE", "Likelihood"]
---

# Maximum likelihood estimation

[[SC2500 notes/START HERE|START HERE]] · [[06 Estimation, likelihood, and efficiency|Lesson 6]]

> [!question] Guiding question
> Which model parameter makes the observed data most plausible under the chosen model?

> [!tip] Key idea
> For independent observations, likelihood multiplies and log-likelihood adds. Taking logs preserves the maximizer where the likelihood is positive.

With a fixed sequence of heads and tails in front of you, compare how much support different candidate coin biases give that same sequence. The candidate bias changes across the comparison, and the observed flips stay fixed. Multiplying their probabilities gives the score for each candidate, and the log turns that product into a sum you can optimize.

## Explanation and derivation

A fitted probability model can approximate a data distribution and generate new samples from the fitted law. For i.i.d.\ observations $x_1,\ldots,x_n$, the **likelihood** of a parameter in a model $\{p_\theta\}$ is the joint mass or density evaluated at those observations. Independence and the monotonicity of the logarithm give

$$
L_n(\theta)=p_\theta(x_1,\ldots,x_n)=\prod_i p_\theta(x_i),\qquad
 \ell_n(\theta)=\log\left(\prod_i p_\theta(x_i)\right)=\sum_i\log p_\theta(x_i).
$$

$$
\textcolor{purple}{\widehat\theta_{\mathrm{MLE}}=\operatorname*{arg\,max}_{\theta\in\Theta}\ell_n(\theta)}.
$$

Maximizing the sum, its average, or the original product gives the same fitted parameter. In a continuous model this product is a density value for the observed data.

![Figure: fitted](assets/fig-fitted.svg)

Schematic data distribution (dashed) and fitted distribution (teal). A generative model can draw new samples from the fitted curve.

## Worked example: Bernoulli maximum likelihood

For $k=\sum_i x_i$ successes,

$$
\begin{aligned}
L_n(\theta)&=\prod_i\theta^{x_i}(1-\theta)^{1-x_i}
           =\theta^k(1-\theta)^{n-k},\\
 \ell_n(\theta)&=k\log\theta+(n-k)\log(1-\theta),\\
 \ell_n'(\theta)&=\frac{k}{\theta}+(n-k)\frac{-1}{1-\theta}
           =\frac{k}{\theta}-\frac{n-k}{1-\theta}.
 \end{aligned}
$$

For $0<k<n$, setting this to zero gives $k(1-\theta)=(n-k)\theta$, so $\widehat\theta=k/n$. The second derivative $-k/\theta^2-(n-k)/(1-\theta)^2$ is negative. When $k=0$, $L_n(\theta)=(1-\theta)^n$ decreases on $[0,1]$, so the maximum is at 0. When $k=n$, $L_n(\theta)=\theta^n$ increases on that interval, so the maximum is at 1.

![Figure: likelihood log](assets/fig-likelihood-log.svg)

The increasing logarithm preserves the ordering of positive likelihoods and turns products into sums.

A likelihood maximum selects the best-fitting candidate under the model. For a probability distribution over candidate parameters, you also need a prior and a normalizing step. When every observed flip agrees, inspect the boundary before relying on a derivative.

## Connect this to

- [[SC2500 notes/Estimators, bias, and consistency|Estimators, bias, and consistency]]
- [[Gaussian maximum likelihood]]
- [[KL divergence and the population objective]]
- [[Squared error and the Cramér–Rao bound]]
- [[SC2500 notes/Bayesian updating|Bayesian updating]]

**Previous:** [[Sample variance]] · **Next:** [[Gaussian maximum likelihood]]

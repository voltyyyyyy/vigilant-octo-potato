# Estimators, bias, and consistency

[[SC2500 notes/START HERE|START HERE]] · [[06 Estimation, likelihood, and efficiency|Lesson 6]]

> [!question] Guiding question
> How do we tell a rule computed from data apart from the parameter it is trying to estimate?

> [!tip] Key idea
> An estimator is random before observing the sample. Unbiasedness concerns its expectation at a fixed sample size; consistency concerns convergence as sample size grows.

Suppose you use today’s sample proportion to estimate an unknown success rate. Tomorrow’s equally sized sample gives a different estimate by the same rule. To discuss bias, imagine repeating today’s sample size. To discuss consistency, imagine increasing the size and checking how often the rule misses the target.

## Explanation and derivation

A data-generating process defines a distribution $P$, and repeated observations expose only a finite sample $X_1,\ldots,X_n$. Inference goes from those observations back toward an unknown feature of $P$, such as its mean, or toward a fitted PMF or density in a model family $\{p_\theta:\theta\in\Theta\}$.

![Figure: process](assets/fig-process.svg)

A data-generating process produces observations. Statistical inference uses observations to learn about that process.

An estimator $T=\widehat\theta(X_1,\ldots,X_n)$ is a function of the random sample. Its estimate is the realized value $\widehat\theta(x_1,\ldots,x_n)$. For example, use the sample mean for the population mean, or the sample median for a median. Unbiasedness means $\mathbb{E}_\theta[T]=\theta$ across samples. Consistency means that for every $\varepsilon>0$, $\mathbb{P}_\theta(|T_n-\theta|>\varepsilon)\to0$. The sampling spread of an estimator can be substantial even when its mean is correct.

![Figure: bias](assets/fig-bias.svg)

Teal estimates are centered at the true parameter. Plum estimates are centered to its right. The vertically jittered dots represent repeated samples.

Under the independent-sampling assumptions of [[Sample averages and the weak law]], the sample mean is unbiased for $\mu$, its variance is $\sigma^2/n$, and it is consistent by the weak law derived there. For Bernoulli data use the mean $p$ derived in [[Binomial and Poisson counts]]. The sample mean counts the ones and divides by $n$, so it is the sample proportion. For Poisson data the mean is $\lambda$ by [[Moment-generating functions]], so the mean count estimates $\lambda$.

Bias measures systematic error at a given size. Even a rule centered correctly can vary widely, and consistency describes how the whole sampling distribution concentrates as sample size grows.

## Connect this to

- [[Expectation]]
- [[Sample averages and the weak law]]
- [[Sample variance]]
- [[Maximum likelihood estimation]]
- [[Squared error and the Cramér–Rao bound]]

**Previous:** [[Central limit theorem and binomial tails]] · **Next:** [[Sample variance]]

---
aliases: ["Fisher information", "Cramér–Rao"]
---

# Squared error and the Cramér–Rao bound

[[SC2500 notes/START HERE|START HERE]] · [[06 Estimation, likelihood, and efficiency|Lesson 6]]

> [!question] Guiding question
> What limits the variance of an unbiased estimator in a regular model?

> [!tip] Key idea
> Separate variance from squared bias first. The stated Cramér–Rao bound applies only under its regularity and unbiasedness conditions.

Imagine plotting estimates from repeated samples around a target. The cloud may be shifted, wide, or both. Expanding a squared miss around the mean estimate separates those two costs, because the centered part averages to zero. The information calculation then asks what spread remains possible if the estimator is required to stay unbiased.

## Explanation and derivation

Let $T$ have finite second moment and write $m=\mathbb{E}_\theta[T]$. Add and subtract $m$ before expanding.

$$
\|T-\theta\|^2=\|T-m\|^2+2(m-\theta)^{\mathsf T}(T-m)+\|m-\theta\|^2.
$$

The mixed term averages to $2(m-\theta)^{\mathsf T}(\mathbb{E}_\theta[T]-m)=0$, and the last term is constant. Thus

$$
\mathbb{E}_\theta[\|T-\theta\|^2]
 =\underbrace{\mathbb{E}_\theta[\|T-m\|^2]}_{\textcolor{purple}{\text{variance component}}}
 +\underbrace{\|m-\theta\|^2}_{\textcolor{purple}{\text{squared bias}}}.
$$

These are the variance component (trace of the covariance matrix for vectors) and squared bias. For an unbiased estimator, mean squared error is the variance component alone.

![Figure: mse](assets/fig-mse.svg)

The data, estimator, realized estimate, and true target used in the square-error calculation.

## The score and its information

For an interior scalar parameter in a regular model, the single-observation *score* is $s_\theta(X)=\partial_\theta\log p_\theta(X)$, and *Fisher information* is $I(\theta)=\mathbb{E}_\theta[s_\theta(X)^2]$. Assume a common support, sufficient smoothness to differentiate under expectation, and finite positive information. The score then has mean zero.

$$
\mathbb{E}_\theta[s_\theta(X)]=\int \partial_\theta p_\theta(x)\,\mathrm{d} x
 =\partial_\theta\int p_\theta(x)\,\mathrm{d} x=0.
$$

For an i.i.d.\ sample the log-likelihood is a sum, so its derivative is $S_n=\sum_i s_\theta(X_i)$. Expand the square.

$$
\mathbb{E}_\theta[S_n^2]=\sum_i I(\theta)+\sum_{i\ne j}\mathbb{E}_\theta[s_\theta(X_i)]\mathbb{E}_\theta[s_\theta(X_j)]
 =nI(\theta).
$$

Here independence factors each mixed expectation and the score means are zero.

Let $p_\theta^{(n)}(x)$ be the sample density. For an estimator $T$ unbiased throughout a neighborhood of $\theta$, differentiate its expectation. Under the stated regularity,

$$
\begin{aligned}
1&=\partial_\theta \mathbb{E}_\theta[T]
   =\int T(x)\partial_\theta p_\theta^{(n)}(x)\,\mathrm{d} x\\
  &=\int T(x)p_\theta^{(n)}(x)\partial_\theta\log p_\theta^{(n)}(x)\,\mathrm{d} x
   =\mathbb{E}_\theta[T S_n].
\end{aligned}
$$

Subtracting $\mathbb{E}_\theta[T]\mathbb{E}_\theta[S_n]=0$ and applying Cauchy–Schwarz (the exponent-2 case of Hölder's inequality) yields

$$
1=\mathbb{E}_\theta[(T-\mathbb{E}_\theta[T]) S_n]
 \le\sqrt{\operatorname{Var}_\theta(T)\,nI(\theta)}.
$$

Squaring gives $\operatorname{Var}_\theta(T)\ge1/[nI(\theta)]$. An unbiased estimator attaining the bound is efficient in this sense.

Use the squared-error decomposition to compare overall errors, including biased estimates. Use the stated information bound to benchmark unbiased estimators in a regular model. A smaller variance achieved through bias falls outside that comparison.

## Connect this to

- [[Variance, covariance, and correlation]]
- [[SC2500 notes/Estimators, bias, and consistency|Estimators, bias, and consistency]]
- [[Maximum likelihood estimation]]
- [[Bernoulli information and efficiency]]

**Previous:** [[KL divergence and the population objective]] · **Next:** [[Bernoulli information and efficiency]]

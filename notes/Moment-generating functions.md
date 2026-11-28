# Moment-generating functions

[[SC2500 notes/START HERE|START HERE]] · [[03 Expectation, moments, and count models|Lesson 3]]

> [!question] Guiding question
> How can one function encode moments and help identify the law of a sum?

> [!tip] Key idea
> When an MGF exists near zero, its derivatives give moments. The MGF of a sum factors into a product for independent summands.

Suppose you know the distribution of each of several independent counts, but you need the distribution of their total. Directly adding probabilities means accounting for every combination that reaches the same total. Exponentiation turns that sum into a product before you average, and independence then separates the factors.

## Explanation and derivation

The moment-generating function packages moments into one function.

$$
M_X(t)=\mathbb{E}[e^{tX}]
 =\sum_x e^{tx}p_X(x)\quad\text{or}\quad\int e^{tx}f_X(x)\,\mathrm{d} x.
$$

When finite on an open interval around zero, it has the expansion

$$
M_X(t)=1+\mu_1t+\frac{\mu_2t^2}{2!}+\frac{\mu_3t^3}{3!}+\cdots .
$$

Choose $a>0$ such that $M_X(a)$ and $M_X(-a)$ are finite. Since $e^{a|X|}\le e^{aX}+e^{-aX}$, the absolute sum $\sum_k |tX|^k/k!$ is bounded in expectation by $\mathbb{E}[e^{a|X|}]$ for $|t|<a$. Interchanging expectation and the series then gives $M_X(t)=\sum_{k\ge0}t^k\mathbb{E}[X^k]/k!$, with $\mathbb{E}[X^0]=1$. The $k$th derivative at zero is $k!$ times the coefficient of $t^k$, namely $\mu_k$. The variance identity in [[Variance, covariance, and correlation]] therefore reads $\operatorname{Var}(X)=M_X''(0)-[M_X'(0)]^2$. By the uniqueness theorem for MGFs, equality on a neighborhood of zero implies equality of laws.

For $X\sim\operatorname{Pois}(\lambda)$,

$$
\begin{aligned}
M_X(t)
 &=e^{-\lambda}\sum_{k=0}^{\infty}\frac{(\lambda e^t)^k}{k!}
   =\exp\!\bigl(\lambda(e^t-1)\bigr),\\
M_X'(t)&=\lambda e^tM_X(t),\\
M_X''(t)&=\bigl(\lambda e^t+\lambda^2e^{2t}\bigr)M_X(t).
\end{aligned}
$$

Therefore $\mathbb{E}[X]=\lambda$, $\mathbb{E}[X^2]=\lambda+\lambda^2$, and $\operatorname{Var}(X)=\lambda$.

The derivatives recover moments, and equality of MGFs on a neighborhood of zero can identify a distribution. Check existence near zero before using either argument.

## Connect this to

- [[Raw, centered, and standardized moments]]
- [[Binomial and Poisson counts]]
- [[The normal distribution]]
- [[Central limit theorem and binomial tails]]
- [[Posterior predictive distributions]]

**Previous:** [[Binomial and Poisson counts]] · **Next:** [[Transformations of random variables]]

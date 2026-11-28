# KL divergence and the population objective

[[SC2500 notes/START HERE|START HERE]] · [[06 Estimation, likelihood, and efficiency|Lesson 6]]

> [!question] Guiding question
> What is maximum likelihood trying to fit if we could average over the entire data distribution?

> [!tip] Key idea
> KL divergence is directional. A term independent of the model parameter separates minimizing KL from maximizing expected log-likelihood whenever the decomposition is well-defined.

Suppose you repeatedly score a candidate model by the log-probability or log-density it gives observations. With access to the true population, you could average that score over the actual law. Comparing with the score the true law gives itself yields the gap that KL measures.

## Explanation and derivation

For densities $p,q$, the Kullback–Leibler divergence weights each log ratio by the true distribution $p$.

$$
D_{\mathrm{KL}}(p\|q)=\int \textcolor{teal}{p(x)}\log\frac{p(x)}{q(x)}\,\mathrm{d} x
 =\mathbb{E}_p\left[\log\frac{p(X)}{q(X)}\right].
$$

Use a sum for PMFs. Terms at $p=0$ contribute zero, and positive $p$-mass with $q=0$ gives infinite divergence. **The comparison is directional.** For example, the ratio $0.50/0.01=50$ illustrates a large mismatch on one outcome. The contribution at that outcome in a PMF would be $0.50\log 50$.

## Why KL divergence is nonnegative

The function $u-1-\log u$ has derivative $1-1/u$, which changes from negative to positive at $u=1$, where its value is zero. Thus $-\log u\ge1-u$, with equality only at 1. When $q>0$ on the positive $p$-mass, apply this at $u=q/p$ and integrate.

$$
D_{\mathrm{KL}}(p\|q)\ge\int_{\{p>0\}}(p-q)\,\mathrm{d} x
 =1-\int_{\{p>0\}}q\,\mathrm{d} x\ge0.
$$

Equality holds exactly when the two densities agree almost everywhere.

For each fixed $\theta$, apply the law of large numbers to the integrable variables $\log p_\theta(X_i)$. Their empirical mean converges to $\mathbb{E}_p[\log p_\theta(X)]$. When the terms are finite,

$$
\textcolor{teal}{\mathbb{E}_p[\log p_\theta(X)]}
 =\textcolor{purple}{\mathbb{E}_p[\log p(X)]}
 -\mathbb{E}_p\!\left[\log\frac{p(X)}{p_\theta(X)}\right]
 =\textcolor{purple}{\mathbb{E}_p[\log p(X)]}-D_{\mathrm{KL}}(p\|p_\theta).
$$

The plum term is constant in $\theta$. Maximizing expected log likelihood is therefore equivalent to minimizing KL divergence. Convergence of the maximizing parameter itself requires further assumptions such as uniform control of the empirical objective and an identifiable population optimum.

This makes the expected log-likelihood a way to compare model candidates under the true sampling distribution. If the model family misses the true law, the best available candidate can still leave a positive gap. The direction matters because the true law supplies the averaging weights.

## Connect this to

- [[Expectation]]
- [[Maximum likelihood estimation]]
- [[Gaussian maximum likelihood]]
- [[Loss, risk, and generalization]]

**Previous:** [[Gaussian maximum likelihood]] · **Next:** [[Squared error and the Cramér–Rao bound]]

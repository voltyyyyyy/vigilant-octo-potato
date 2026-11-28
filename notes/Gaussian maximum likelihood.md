# Gaussian maximum likelihood

[[SC2500 notes/START HERE|START HERE]] · [[06 Estimation, likelihood, and efficiency|Lesson 6]]

> [!question] Guiding question
> How do the Gaussian log-likelihood and the fitted mean and covariance connect?

> [!tip] Key idea
> The likelihood calculation uses the sample mean and the covariance with denominator n. For a full-rank Gaussian density, check whether the fitted covariance is positive definite.

Picture fitting an ellipse to a cloud of measurements. Moving its center changes every residual. Changing the covariance changes both how quickly density falls in different directions and the volume over which it spreads. The log-likelihood keeps those effects separate so the mean and covariance can be optimized in turn.

## Explanation and derivation

Let $x_i\in\mathbb{R}^d$ be independent draws from the Gaussian density in [[Multivariate normal distributions]], with $\theta=(\mu,\Sigma)$ and positive definite $\Sigma$. The log of its normalizing factor is $-\tfrac d2\log(2\pi)-\tfrac12\log\det\Sigma$, and taking the log of its exponential gives its quadratic exponent. Sum these terms over $i$ and discard the constant $-nd\log(2\pi)/2$ to get

$$
\ell_n(\mu,\Sigma)=-\frac n2\log\det\Sigma
 -\frac12\sum_i(x_i-\mu)^{\mathsf T}\Sigma^{-1}(x_i-\mu).
$$

Set $r_i=x_i-\bar x$, $d=\bar x-\mu$, and $K=\Sigma^{-1}$, so $\sum_i r_i=0$. Then

$$
\begin{aligned}
\sum_i(x_i-\mu)^{\mathsf T}K(x_i-\mu)
 &=\sum_i r_i^{\mathsf T}Kr_i+2d^{\mathsf T}K\sum_i r_i+nd^{\mathsf T}Kd\\
 &=\sum_i r_i^{\mathsf T}Kr_i+nd^{\mathsf T}Kd.
\end{aligned}
$$

Because $K$ is positive definite, the last term is minimized exactly at $d=0$. Thus $\widehat\mu=\bar x$.

## Deriving the covariance optimum

Define $S=n^{-1}\sum_i r_i r_i^{\mathsf T}$. The identity $r_i^{\mathsf T}Kr_i=\operatorname{tr}(Kr_ir_i^{\mathsf T})$ and $\log\det\Sigma=-\log\det K$ turn the remaining objective into $\frac n2[\log\det K-\operatorname{tr}(KS)]$. If $S$ is positive definite, let $B=S^{1/2}KS^{1/2}$. Then $\operatorname{tr}(KS)=\operatorname{tr}(B)$ and $\log\det K=\log\det B-\log\det S$. For the positive eigenvalues $b_j$ of $B$, the part that depends on $B$ is $\sum_j(\log b_j-b_j)$. Each term has derivative $1/b_j-1$ and second derivative $-1/b_j^2<0$, so every maximum is at $b_j=1$. Consequently $B=I$, $K=S^{-1}$, and $\widehat\Sigma=S$.

If $S$ is singular, take a unit null vector $v$ and set $K=I+(a-1)vv^{\mathsf T}$ for $a\ge1$. Then $\det K=a$ and $\operatorname{tr}(KS)=\operatorname{tr} S+(a-1)v^{\mathsf T}Sv=\operatorname{tr} S$. Letting $a\to\infty$ makes the objective unbounded.

With finite second moments, the same residual expansion used for scalar variance gives $S=n^{-1}\sum_i X_iX_i^{\mathsf T}-\bar X_n\bar X_n^{\mathsf T}$. The weak law in [[Sample averages and the weak law#Integrable observations|Sample averages and the weak law]] applies entrywise because every coordinate product is integrable by Cauchy–Schwarz. Thus $S$ tends in probability to $\mathbb{E}[XX^{\mathsf T}]-\mu\mu^{\mathsf T}=\operatorname{Cov}(X)$.

The fitted covariance balances the observed spread with the Gaussian normalization. If the data lie in a lower-dimensional plane, the full-rank model cannot attain the same optimum by shrinking that direction all the way to zero variance.

## Connect this to

- [[Multivariate normal distributions]]
- [[Maximum likelihood estimation]]
- [[Sample variance]]
- [[KL divergence and the population objective]]

**Previous:** [[Maximum likelihood estimation]] · **Next:** [[KL divergence and the population objective]]

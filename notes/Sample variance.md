# Sample variance

[[SC2500 notes/START HERE|START HERE]] · [[06 Estimation, likelihood, and efficiency|Lesson 6]]

> [!question] Guiding question
> Why does one variance formula divide by n − 1 instead of n?

> [!tip] Key idea
> Estimating the mean from the same data lowers the expected residual sum of squares. The n − 1 correction restores unbiasedness in the stated sampling model.

The average of a data set is chosen from those very points, so it automatically fits them better in squared distance than the unknown population mean does. To estimate population spread from the fitted residuals, find how much of the expected sum of squares went into moving the center.

## Explanation and derivation

If $\mu$ were known, $n^{-1}\sum_i(X_i-\mu)^2$ would be unbiased for $\sigma^2$. Centering at the fitted mean reduces the sum of squares. Write $u_i=X_i-\mu$ and $d=\bar X_n-\mu$, so $\sum_i u_i=nd$. Expanding yields

$$
\begin{aligned}
\sum_i(X_i-\bar X_n)^2&=\sum_i(u_i-d)^2
   =\sum_i u_i^2-2d\sum_i u_i+nd^2\\
 &=\sum_i u_i^2-2nd^2+nd^2=\sum_i u_i^2-nd^2.
\end{aligned}
$$

[[Sample averages and the weak law]] gives $\mathbb{E}[d^2]=\sigma^2/n$. The expected residual sum of squares is therefore $n\sigma^2-n(\sigma^2/n)=(n-1)\sigma^2$. Dividing by $n$ gives mean $(n-1)\sigma^2/n$. For $n\ge2$, the corrected estimator

$$
S^2=\frac{1}{n-1}\sum_i(X_i-\bar X_n)^2
$$

has expectation $(n-1)\sigma^2/(n-1)=\sigma^2$. To check consistency for i.i.d.\ observations with finite second moment, expand the residuals around zero.

$$
\frac1n\sum_i(X_i-\bar X_n)^2
 =\frac1n\sum_iX_i^2-2\bar X_n\frac1n\sum_iX_i+\bar X_n^2
 =\frac1n\sum_i X_i^2-\bar X_n^2.
$$

Apply the integrable weak law in [[Sample averages and the weak law#Integrable observations|Sample averages and the weak law]] to $X_i$ and $X_i^2$. The continuous mapping rule gives convergence in probability to $\mathbb{E}[X^2]-\mu^2=\sigma^2$. The corrected estimator multiplies this expression by $n/(n-1)\to1$, so it has the same limit.

Dividing by the sample size describes the average squared distance of the observed points from their own center. Under the stated sampling assumptions, dividing the same residual sum by one less estimates population variance without bias.

## Connect this to

- [[Variance, covariance, and correlation]]
- [[Sample averages and the weak law]]
- [[SC2500 notes/Estimators, bias, and consistency|Estimators, bias, and consistency]]
- [[Gaussian maximum likelihood]]

**Previous:** [[SC2500 notes/Estimators, bias, and consistency|Estimators, bias, and consistency]] · **Next:** [[Maximum likelihood estimation]]

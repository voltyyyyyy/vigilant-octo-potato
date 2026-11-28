---
aliases: ["CLT"]
---

# Central limit theorem and binomial tails

[[SC2500 notes/START HERE|START HERE]] · [[05 Concentration and sample averages|Lesson 5]]

> [!question] Guiding question
> What does the error in a sample average look like after we rescale it?

> [!tip] Key idea
> The weak law describes where the mean goes. The CLT describes the shape of the standardized fluctuation around that mean.

If you draw repeated batches of coin flips, the unscaled fractions increasingly pile up near the true probability. Recenter those fractions and magnify their deviations by their shrinking standard error. The rescaled histogram can then settle into a recognizable shape even while the original histogram collapses.

## Explanation and derivation

The weak law gives the location of the average. The central limit theorem describes its fluctuations on the scale where they remain visible. For i.i.d.\ observations with $0<\sigma^2<\infty$, let

$$
Z_n=\frac{\sqrt n(\bar X_n-\mu)}{\sigma}.
$$

The results of [[Sample averages and the weak law]] give $\mathbb{E}[Z_n]=\sqrt n(\mu-\mu)/\sigma=0$ and $\operatorname{Var}(Z_n)=n(\sigma^2/n)/\sigma^2=1$. The i.i.d.\ central limit theorem gives, for every real $t$,

$$
\mathbb{P}(Z_n\le t)\longrightarrow \Phi(t)
 =\frac{1}{\sqrt{2\pi}}\int_{-\infty}^t e^{-u^2/2}\,\mathrm{d} u .
$$

Thus a single standardized average is one draw from its sampling distribution. Repeated samples and averages give a cloud that approaches the standard normal shape. Solving the standardization gives $\bar X_n=\mu+(\sigma/\sqrt n)Z_n$, so the affine Gaussian result of [[The normal distribution]] gives the approximation $\mathcal{N}(\mu,\sigma^2/n)$. For independent Gaussian observations this law is exact. Indeed, the average has MGF $\prod_{i=1}^n M_{X_i}(t/n)=[e^{\mu t/n+\sigma^2t^2/(2n^2)}]^n=e^{\mu t+\sigma^2t^2/(2n)}$, which identifies this normal law by [[Moment-generating functions]].

## Deriving the normal limit

Let $U=(X-\mu)/\sigma$ and $\varphi(u)=\mathbb{E}[e^{iuU}]$ be its characteristic function, with $i^2=-1$. For real $z$, the identity
$e^{iz}=1+iz-z^2\int_0^1(1-v)e^{ivz}\,\mathrm{d} v$
follows by twice integrating the derivative of $e^{ivz}$ in $v$. With $z=uU$, the integral is bounded by $1/2$, and it tends to $1/2$ pointwise as $u\to0$. Since $\mathbb{E}[U]=0$ and $\mathbb{E}[U^2]=1$, dominated convergence gives $\varphi(u)=1-u^2/2+o(u^2)$. Independence then gives

$$
\mathbb{E}[e^{itZ_n}]=\prod_{j=1}^n\mathbb{E}[e^{itU_j/\sqrt n}]
             =\bigl[1-t^2/(2n)+o(1/n)\bigr]^n\longrightarrow e^{-t^2/2}.
$$

The standard normal has this characteristic function. If $\psi(t)=\int e^{itx}f_{0,1}(x)\,\mathrm{d} x$, the derivative of the normal density is $f_{0,1}'(x)=-xf_{0,1}(x)$. Therefore

$$
\psi'(t)=i\int xe^{itx}f_{0,1}(x)\,\mathrm{d} x
 =-i\int e^{itx}f_{0,1}'(x)\,\mathrm{d} x
 =-t\psi(t).
$$

The integration-by-parts boundary term vanishes as the density decays. Since $\psi(0)=1$, solving gives $\psi(t)=e^{-t^2/2}$. Lévy's continuity theorem turns the characteristic-function limit into convergence in distribution. The normal CDF is continuous everywhere, giving the displayed CDF limit.

![Figure: clt](assets/fig-clt.svg)

The left panel shows the sampling law of the raw average narrowing as $n$ grows. The right panel shows repeated standardized averages under their standard normal limit.

## Approximating binomial tails

For a binomial count $S_n$, add its disjoint masses from [[Binomial and Poisson counts]]:

$$
\mathbb{P}(S_n\ge k)=\sum_{j=k}^n\binom nj p^j(1-p)^{n-j}.
$$

To approximate the sum for $0<p<1$, subtract its mean $np$ and divide by its standard deviation $\sqrt{np(1-p)}$, both derived in [[Binomial and Poisson counts]]. This gives $Z_n=(S_n-np)/\sqrt{np(1-p)}$. The error function is defined by the first integral below. For $\Phi(t)$, use the symmetry value $\Phi(0)=1/2$ and substitute $u=\sqrt2\,v$ in the integral from zero to $t$. This gives

$$
\operatorname{erf}(z)=\frac{2}{\sqrt\pi}\int_0^z e^{-u^2}\,\mathrm{d} u,\qquad
 \Phi(t)=\frac{1+\operatorname{erf}(t/\sqrt2)}2.
$$

## A continuity-corrected example

The event $S_n\ge k$ starts at the lower boundary $k-0.5$ of the bin centered at $k$. For $S_{100}\sim\operatorname{Bin}(100,0.5)$,

$$
\mathbb{P}(S_{100}\ge60)\approx
 1-\Phi\!\left(\frac{59.5-50}{5}\right)=1-\Phi(1.9)\approx0.0287.
$$

The approximation is generally better away from very rare tails and when both expected counts $np,n(1-p)$ are substantial.

For a binomial count, a whole bar of width one represents each integer outcome. Include the full last bar for an inclusive tail by putting the normal cutoff at its outer half-integer edge. The exact binomial sum remains the reference when the count is small or very skewed.

In the [binomial-to-normal experiment](/sc2500/labs/#binomial-clt), keep the number of trials fixed and move the success probability away from one half. Compare the exact and corrected tail estimates.

## Connect this to

- [[Sample averages and the weak law]]
- [[Binomial and Poisson counts]]
- [[The normal distribution]]
- [[Moment-generating functions]]
- [[Hoeffding's inequality]]

**Previous:** [[Hoeffding's inequality]] · **Next:** [[SC2500 notes/Estimators, bias, and consistency|Estimators, bias, and consistency]]

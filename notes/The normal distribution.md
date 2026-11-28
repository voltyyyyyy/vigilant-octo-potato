---
aliases: ["Gaussian", "Standard normal"]
---

# The normal distribution

[[SC2500 notes/START HERE|START HERE]] · [[04 Transformations and Gaussian laws|Lesson 4]]

> [!question] Guiding question
> Where do the bell curve, its normalizing constant, and standardization come from?

> [!tip] Key idea
> Standardizing translates and rescales a normal variable into the standard normal. An affine transformation of a normal variable remains normal.

If two Gaussian measurements use different units or have different spreads, the same raw gap can represent very different departures from their means. Subtracting each mean locates its center, and dividing by its standard deviation measures the gap in comparable units. Both models can then use the same standard normal areas.

## Explanation and derivation

For mean parameter $\mu$ and scale $\sigma>0$, the Gaussian density is proportional to a bell-shaped kernel $q(x)=e^{-(x-\mu)^2/(2\sigma^2)}$. In general, a nonnegative kernel $q$ with finite positive integral defines $f=q/Z$, $Z=\int q$, so $\int f=1$. Two kernels proportional by a positive constant give the same normalized density.

$$
\int_{\mathbb{R}} e^{-(x-\mu)^2/(2\sigma^2)}\,\mathrm{d} x
 =\sqrt{2}\sigma\int_{\mathbb{R}}e^{-u^2}\,\mathrm{d} u=\sqrt{2\pi}\sigma,
 \qquad u=\frac{x-\mu}{\sqrt{2}\sigma}.
$$

Thus $\mathcal{N}(\mu,\sigma^2)$ has density

$$
f_X(x)=\frac{1}{\sqrt{2\pi}\sigma}e^{-(x-\mu)^2/(2\sigma^2)},\qquad
F_X(x)=\Phi\!\left(\frac{x-\mu}{\sigma}\right),
$$

Here $\Phi(z)$ is the standard normal CDF. Starting from the density integral for $F_X(x)$, put $v=(u-\mu)/\sigma$, so $\,\mathrm{d} u=\sigma\,\mathrm{d} v$. The upper limit $u=x$ becomes $v=(x-\mu)/\sigma$. After cancellation of $\sigma$, the resulting integral is $\Phi((x-\mu)/\sigma)$.

![Figure: normal](assets/fig-normal.svg)

The Gaussian density is centered at $\mu$ with scale $\sigma$. Its CDF accumulates area and crosses $1/2$ at $\mu$.

## Deriving the Gaussian integral

If $I=\int_\mathbb{R} e^{-u^2}\,\mathrm{d} u$, the product of two copies gives an integral over the plane. In polar coordinates,

$$
I^2=\iint_{\mathbb{R}^2}e^{-(x^2+y^2)}\,\mathrm{d} x\,\mathrm{d} y
 =\int_0^{2\pi}\int_0^\infty e^{-r^2}r\,\mathrm{d} r\,\mathrm{d}\theta
 =2\pi\left[-\tfrac12e^{-r^2}\right]_{0}^{\infty}=\pi.
$$

Take the positive root. The factor $r$ is the polar-coordinate Jacobian.

Expanding $-\frac{1}{2\sigma^2}(x-\mu)^2$ shows that a factor involving only $\mu,\sigma$ can be absorbed into normalization in $x$. Completing the square in $M_X(t)$ illustrates that technique.

$$
\begin{aligned}
tx-\frac{(x-\mu)^2}{2\sigma^2}
 &=\mu t+\frac{\sigma^2t^2}{2}
   -\frac{(x-\mu-\sigma^2t)^2}{2\sigma^2},\\
M_X(t)&=\int_\mathbb{R} e^{tx}f_X(x)\,\mathrm{d} x\\
 &=e^{\mu t+\sigma^2t^2/2}\int_\mathbb{R}
       \frac{e^{-(x-\mu-\sigma^2t)^2/(2\sigma^2)}}{\sqrt{2\pi}\sigma}\,\mathrm{d} x
 =e^{\mu t+\sigma^2t^2/2},\\
M_X'(t)&=(\mu+\sigma^2t)M_X(t),\\
M_X''(t)&=\bigl(\sigma^2+(\mu+\sigma^2t)^2\bigr)M_X(t).
\end{aligned}
$$

The shifted Gaussian in the integral has area one. At $t=0$ the derivatives give $\mathbb{E}[X]=\mu$, $\mathbb{E}[X^2]=\sigma^2+\mu^2$, and $\operatorname{Var}(X)=\sigma^2$.

Now take $X\sim\mathcal{N}(\mu,\sigma^2)$ and apply the affine density rule from [[Transformations of random variables]]. For $a\ne0$,

$$
\begin{aligned}
f_Y(y)
 &=\frac{1}{|a|\sqrt{2\pi}\sigma}
       \exp\!\left[-\frac{((y-b)/a-\mu)^2}{2\sigma^2}\right]\\
 &=\frac{1}{\sqrt{2\pi a^2\sigma^2}}
       \exp\!\left[-\frac{(y-(a\mu+b))^2}{2a^2\sigma^2}\right].
\end{aligned}
$$

Thus the new mean is $a\mu+b$ and the new variance is $a^2\sigma^2$. When $a=0$, all mass is at $b$. In particular $(X-\mu)/\sigma\sim\mathcal{N}(0,1)$.

![Figure: affine normal](assets/fig-affine-normal.svg)

An affine transform stretches by $a$ and shifts by $b$. The curves compare $X\sim\mathcal{N}(0,1)$ and $Y=1.6X+2$.

The normalizing constant makes the total area one. Standardization lets you reuse the same CDF while the affine transformation rule keeps track of what happens when you return to the original units.

## Connect this to

- [[Transformations of random variables]]
- [[Moment-generating functions]]
- [[Multivariate normal distributions]]
- [[Central limit theorem and binomial tails]]
- [[Normal–normal updating]]

**Previous:** [[Transformations of random variables]] · **Next:** [[Multivariate normal distributions]]

# Transformations of random variables

[[SC2500 notes/START HERE|START HERE]] · [[04 Transformations and Gaussian laws|Lesson 4]]

> [!question] Guiding question
> If we change coordinates, what happens to the probability already in the model?

> [!tip] Key idea
> Probability is preserved under the change of variables. Density changes with the local scale, and a many-to-one map may require adding contributions from several branches.

A temperature conversion preserves the same group of observations while shifting and stretching the numerical interval used to describe them. Stretched intervals must have lower density if their probability stays the same. A squaring transformation is different because positive and negative inputs can fold into the same output range.

## Explanation and derivation

A function $g$ maps a random variable $X$ to a new variable $Y=g(X)$. Start with $\{Y\in A\}=\{X\in g^{-1}(A)\}$. In the discrete case, every input with $g(x)=y$ contributes its mass.

$$
p_Y(y)=\sum_{x:g(x)=y}p_X(x).
$$

If $X$ is uniform on $\{-1,0,1\}$ and $Y=X^2$, this gives $p_Y(1)=2/3$ and $p_Y(0)=1/3$.

For continuously differentiable $g$ with nonzero derivative on an interval supporting $X$, the probability of a small output interval is the probability of its corresponding input interval. An output width $\Delta y$ corresponds to input width approximately $|(g^{-1})'(y)|\Delta y$, giving

$$
f_Y(y)=f_X(g^{-1}(y))\,|(g^{-1})'(y)|.
$$

Equivalently $f_X(x)=f_Y(g(x))|g'(x)|$. To derive this formula, write $u=g^{-1}(y)$. For increasing $g$, the event $g(X)\le y$ equals $X\le u$. Hence $F_Y(y)=F_X(u)$ and $F_Y'(y)=f_X(u)u'(y)$. For decreasing $g$, the event is $X\ge u$. Since the $X$-law has a density, $F_Y(y)=1-F_X(u)$ and $F_Y'(y)=-f_X(u)u'(y)$. The sign of $u'$ in the two cases produces its absolute value. Set the density to zero outside the transformed support. With $Y=aX+b$, $a\ne0$, the inverse is $u=(y-b)/a$ and $u'=1/a$. Substituting gives $f_Y(y)=|a|^{-1}f_X((y-b)/a)$.

## A transformation with two branches

For $Y=X^2$ with a density for $X$ on $\mathbb{R}$, $F_Y(y)=F_X(\sqrt y)-F_X(-\sqrt y)$ for $y>0$. Differentiate to obtain

$$
f_Y(y)=\frac{f_X(\sqrt y)+f_X(-\sqrt y)}{2\sqrt y},\qquad y>0.
$$

The two terms account for both preimages, just as in the discrete sum.

For a differentiable bijection $T=(g,h)$ with a differentiable inverse, a small area is scaled by $|\det J_T(x)|$, where the rows are the gradients of $g$ and $h$.

$$
J_T(x)=\begin{pmatrix}
 \partial_1g&\partial_2g\\
 \partial_1h&\partial_2h
 \end{pmatrix},\qquad
 \det\begin{pmatrix}a&b\\c&d\end{pmatrix}=ad-bc.
$$

The multivariable change-of-variables theorem for integrals applies to a differentiable bijection with continuously differentiable inverse. For $Y=T(X)$ and a region $C$ in the domain,

$$
\int_C f_X(x)\,\mathrm{d} x=\mathbb{P}(X\in C)=\mathbb{P}(Y\in T(C))
 =\int_{T(C)}f_Y(y)\,\mathrm{d} y=\int_C f_Y(T(x))|\det J_T(x)|\,\mathrm{d} x.
$$

Since this holds for all such regions, $f_X(x)=f_Y(T(x))|\det J_T(x)|$ almost everywhere. For invertible $A$, the Jacobian of $T(x)=Ax+b$ is $A$, and $T^{-1}(y)=A^{-1}(y-b)$. Solving the density identity gives

$$
f_Y(y)=\frac{f_X(A^{-1}(y-b))}{|\det A|}.
$$

Start by tracing the output range back to the input. A one-to-one smooth transformation rescales the density by the inverse derivative. A folded transformation gathers the probability contributed by each valid branch.

## Connect this to

- [[CDFs, mass functions, and densities]]
- [[Joint and marginal distributions]]
- [[The normal distribution]]
- [[Multivariate normal distributions]]

**Previous:** [[Moment-generating functions]] · **Next:** [[The normal distribution]]

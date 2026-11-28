# Joint and marginal distributions

[[SC2500 notes/START HERE|START HERE]] · [[02 Random variables and distributions|Lesson 2]]

> [!question] Guiding question
> What can we learn about one variable when the model describes two together?

> [!tip] Key idea
> To get the marginal for X, sum or integrate out Y over the allowable support. Draw the support before setting the integration limits.

Look at the joint table below as a record of two measurements per observation. To answer a question about the first measurement alone, add across every compatible value of the second. In a density plot the same operation sweeps across a slice, whose width can change from one first-coordinate value to the next.

## Explanation and derivation

A random vector $(X,Y)$ records two measurements per outcome, such as height and weight, two die rolls, or $(i,i^2)$ from a single roll $i$. For measurable $A\subseteq\mathbb{R}^2$,

$$
P_{X,Y}(A)=\mathbb{P}\bigl(\{\omega:(X(\omega),Y(\omega))\in A\}\bigr),\qquad
F_{X,Y}(x,y)=\mathbb{P}(X\le x,Y\le y).
$$

![Figure: joint](assets/fig-joint.svg)

A schematic height–weight cloud and its upward trend. The adjoining sketch represents a slice of a joint law at $Y=y_0$.

Define the joint PMF by $p_{X,Y}(x,y)=\mathbb{P}(X=x,Y=y)$. The cells are nonnegative and sum to one since the events partition the joint outcomes. For fixed $x$, the events $\{X=x,Y=y\}$ partition $\{X=x\}$ as $y$ varies. Additivity gives the row sum for $p_X(x)$. Fixing $y$ gives the column sum.

$$
p_X(x)=\sum_y p_{X,Y}(x,y),\qquad p_Y(y)=\sum_x p_{X,Y}(x,y).
$$

![Figure: joint table](assets/fig-joint-table.svg)

A joint PMF table. Sum rows and columns to obtain the marginal probabilities.

For two independent fair dice, $p_{X,Y}(i,j)=1/36$ for $1\le i,j\le6$, so every marginal cell is $6/36=1/6$. For $Y=X^2$ with $X$ one fair roll, only $(i,i^2)$ carry mass, each $1/6$.

A joint density is a nonnegative function $f_{X,Y}$ satisfying $\mathbb{P}((X,Y)\in A)=\iint_A f_{X,Y}(x,y)\,\mathrm{d} y\,\mathrm{d} x$. Taking $A=\mathbb{R}^2$ gives unit integral. Since $\{X\in C\}=\{(X,Y)\in C\times\mathbb{R}\}$,

$$
\mathbb{P}(X\in C)=\iint_{C\times\mathbb{R}}f_{X,Y}(x,y)\,\mathrm{d} y\,\mathrm{d} x
 =\int_C\left[\int_{\mathbb{R}}f_{X,Y}(x,y)\,\mathrm{d} y\right]\,\mathrm{d} x.
$$

The bracketed function is a density for $X$. Interchanging the coordinates gives the marginal density of $Y$.

$$
f_X(x)=\int_\mathbb{R} f_{X,Y}(x,y)\,\mathrm{d} y,\qquad
f_Y(y)=\int_\mathbb{R} f_{X,Y}(x,y)\,\mathrm{d} x.
$$

The support determines the effective integration limits.

![Figure: count support](assets/fig-count-support.svg)

The curved support described by $x^2\le y\le1$.

## A joint density on curved support

Let $f(x,y)=cx^2y$ on $x^2\le y\le1$, and zero elsewhere. This region has $x\in[-1,1]$, so normalization gives

$$
1=c\int_{-1}^1 x^2\frac{1-x^4}{2}\,\mathrm{d} x
   =c\left(\frac13-\frac17\right)=\frac{4c}{21}.
$$

Thus $c=21/4$. At fixed $|x|\le1$, the allowed $y$ values range from $x^2$ to 1. At fixed $0\le y\le1$, the allowed $x$ values range from $-\sqrt y$ to $\sqrt y$. Hence

$$
\begin{aligned}
f_X(x)&=\int_{x^2}^1 cx^2y\,\mathrm{d} y
        =\frac{cx^2}{2}(1-x^4)=\frac{21}{8}x^2(1-x^4),\\
f_Y(y)&=\int_{-\sqrt y}^{\sqrt y}cx^2y\,\mathrm{d} x
        =\frac{cy}{3}\bigl(y^{3/2}+y^{3/2}\bigr)=\frac72 y^{5/2}.
\end{aligned}
$$

Both densities vanish outside their respective ranges.

Sketch the allowed pairs before choosing the integration limits. The slice for a marginal should include every pair with the fixed coordinate and stop wherever the joint density becomes zero.

## Connect this to

- [[CDFs, mass functions, and densities]]
- [[Conditional distributions and independence]]
- [[Variance, covariance, and correlation]]
- [[Multivariate normal distributions]]

**Previous:** [[CDFs, mass functions, and densities]] · **Next:** [[Conditional distributions and independence]]

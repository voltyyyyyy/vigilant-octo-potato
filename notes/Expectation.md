# Expectation

[[SC2500 notes/START HERE|START HERE]] · [[03 Expectation, moments, and count models|Lesson 3]]

> [!question] Guiding question
> How do we average outcomes when they are not equally likely?

> [!tip] Key idea
> Expectation is a probability-weighted average. Linearity does not require independence.

Imagine repeating a random payoff many times and putting each result in a ledger. A payoff that occurs twice as often contributes about twice as much to the average. The probability weights in an expectation encode those relative frequencies, even when one run can never produce the average itself.

## Explanation and derivation

Expectation summarizes the location of a distribution by weighting each value by its probability. To average a function of a measurement, keep the same weights and substitute the transformed value.

$$
\mathbb{E}[g(X)]=
 \begin{cases}
 \displaystyle\sum_x g(x)p_X(x),& X\text{ discrete},\\[3pt]
 \displaystyle\int_\mathbb{R} g(x)f_X(x)\,\mathrm{d} x,&X\text{ with a density}.
 \end{cases}
$$

For discrete $X$, the events $\{X=x\}$ partition the sample space up to probability zero, and $g(X)=g(x)$ on each such event. Summing the value times the event probability gives the first formula. For a density, first take $g=\mathbf{1}_A$: its expectation is $\mathbb{P}(X\in A)=\int_A f_X(x)\,\mathrm{d} x$. Finite sums of such indicators give the integral for simple functions, and approximation by simple functions extends it to nonnegative functions. Subtract the two parts of $g$ when $\mathbb{E}[|g(X)|]<\infty$. Use $g(x)=x$ for the mean. Apply the same argument to the pairs $(x,y)$ and to the joint density for $\mathbb{E}[g(X,Y)]$.

$$
\mathbb{E}[g(X,Y)]=\sum_{x,y}g(x,y)p_{X,Y}(x,y)
 \quad\text{or}\quad
 \iint_{\mathbb{R}^2} g(x,y)f_{X,Y}(x,y)\,\mathrm{d} y\,\mathrm{d} x.
$$

These formulas are used for integrable quantities, or in the extended nonnegative sense. The multivariable version composes the observation map $\Omega\to\mathbb{R}^n$ with $g:\mathbb{R}^n\to\mathbb{R}$.

The PMF already supplies normalized weights. An empirical mean of $n$ equally weighted observations instead gives each observation weight $1/n$.

For a density the constant, scaling, and shift rules follow from the expectation integral.

$$
\begin{aligned}
\mathbb{E}[c]&=\int c f_X(x)\,\mathrm{d} x=c\int f_X(x)\,\mathrm{d} x=c,\\
 \mathbb{E}[cX]&=\int cx f_X(x)\,\mathrm{d} x=c\int x f_X(x)\,\mathrm{d} x=c\mathbb{E}[X],\\
 \mathbb{E}[X+c]&=\int (x+c)f_X(x)\,\mathrm{d} x=\mathbb{E}[X]+\mathbb{E}[c]=\mathbb{E}[X]+c.
\end{aligned}
$$

The same algebra applies to a sum weighted by a PMF. For integrable $X,Y$ with a joint density, distribute the integrand.

$$
\mathbb{E}[aX+bY]=a\iint x f_{X,Y}(x,y)\,\mathrm{d} y\,\mathrm{d} x
           +b\iint y f_{X,Y}(x,y)\,\mathrm{d} y\,\mathrm{d} x.
$$

Using the marginals in the first integral gives

$$
\iint x f_{X,Y}(x,y)\,\mathrm{d} y\,\mathrm{d} x
 =\int x\left[\int f_{X,Y}(x,y)\,\mathrm{d} y\right]\,\mathrm{d} x
 =\int x f_X(x)\,\mathrm{d} x.
$$

The analogous term for $y$ gives $\mathbb{E}[aX+bY]=a\mathbb{E}[X]+b\mathbb{E}[Y]$. The same argument works with sums. More generally the variables are functions on the same probability space, so distributing the expectation integral on that space gives linearity for any jointly defined integrable variables.

Linearity lets you add the average contributions of several components even when they move together. To describe how much the total fluctuates, you also need the terms that capture their co-movement.

## Connect this to

- [[Random variables]]
- [[CDFs, mass functions, and densities]]
- [[Variance, covariance, and correlation]]
- [[Raw, centered, and standardized moments]]
- [[Sample averages and the weak law]]

**Previous:** [[Conditional distributions and independence]] · **Next:** [[Variance, covariance, and correlation]]

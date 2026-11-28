---
aliases: ["Covariance", "Correlation"]
---

# Variance, covariance, and correlation

[[SC2500 notes/START HERE|START HERE]] · [[03 Expectation, moments, and count models|Lesson 3]]

> [!question] Guiding question
> How can we measure spread and tell whether two variables move together?

> [!tip] Key idea
> Zero covariance rules out linear association as measured by covariance, but it need not rule out dependence.

Two groups can share a mean even though one stays near it and the other often wanders away. Signed deviations cancel, so square them before averaging to measure spread. For two variables, multiply their signed deviations instead. The product is positive when both lie on the same side of their means and negative when they lie on opposite sides.

## Explanation and derivation

Variance averages the squared distance from the mean. If $\mu=\mathbb{E}[X]$, then

$$
\operatorname{Var}(X)=\mathbb{E}[(X-\mu)^2]
 =\mathbb{E}[X^2]-2\mu\mathbb{E}[X]+\mu^2=\mathbb{E}[X^2]-\mu^2.
$$

The defining average uses $\sum_x(x-\mu)^2p_X(x)$ for a PMF and $\int (x-\mu)^2f_X(x)\,\mathrm{d} x$ for a density. For $Y=aX+b$, $Y-\mathbb{E}[Y]=a(X-\mu)$, so $\operatorname{Var}(Y)=a^2\operatorname{Var}(X)$. In particular constants have variance zero, and a shift leaves variance alone.

For variables with finite second moments, define covariance by $\operatorname{Cov}(X,Y)=\mathbb{E}[(X-\mu_X)(Y-\mu_Y)]$, where $\mu_X=\mathbb{E}[X]$ and $\mu_Y=\mathbb{E}[Y]$. Linearity yields

$$
\operatorname{Cov}(X,Y)=\mathbb{E}[XY]-\mu_Y\mathbb{E}[X]-\mu_X\mathbb{E}[Y]+\mu_X\mu_Y
          =\mathbb{E}[XY]-\mu_X\mu_Y.
$$

The sign reflects whether centered values tend to have matching or opposing signs. With $U=X-\mu_X$ and $V=Y-\mu_Y$, the centered value of $X+Y$ is $U+V$. Thus

$$
\operatorname{Var}(X+Y)=\mathbb{E}[(U+V)^2]=\mathbb{E}[U^2]+2\mathbb{E}[UV]+\mathbb{E}[V^2]
 =\operatorname{Var}(X)+2\operatorname{Cov}(X,Y)+\operatorname{Var}(Y).
$$

If $X,Y$ are independent with finite second moments, their joint law factors, so

$$
\mathbb{E}[XY]=\iint xy f_X(x)f_Y(y)\,\mathrm{d} y\,\mathrm{d} x
 =\left(\int x f_X(x)\,\mathrm{d} x\right)\left(\int y f_Y(y)\,\mathrm{d} y\right)=\mathbb{E}[X]\mathbb{E}[Y],
$$

For discrete variables the same factorization reads $\sum_{x,y}xy\,p_X(x)p_Y(y)=(\sum_x xp_X(x))(\sum_y yp_Y(y))$. Thus independence gives zero covariance. For a portfolio with return $aX+bY$, expand $\mathbb{E}[(aU+bV)^2]$ to obtain $a^2\operatorname{Var}(X)+2ab\operatorname{Cov}(X,Y)+b^2\operatorname{Var}(Y)$. With $a,b>0$ it reduces portfolio variance when the covariance is negative.

Define the covariance matrix of a column vector $W$ as $\mathbb{E}[(W-\mathbb{E}[W])(W-\mathbb{E}[W])^{\mathsf T}]$. Entry $i,j$ of the outer product is the product of the two centered coordinates, so its expectation is $\operatorname{Cov}(W_i,W_j)$. The diagonal entries are $\mathbb{E}[(W_i-\mathbb{E}[W_i])^2]=\operatorname{Var}(W_i)$.

For positive standard deviations define the correlation coefficient by $\rho_{X,Y}=\operatorname{Cov}(X,Y)/(\sigma_X\sigma_Y)$. Cauchy–Schwarz gives

$$
|\operatorname{Cov}(X,Y)|=|\mathbb{E}[UV]|\le\sqrt{\mathbb{E}[U^2]\mathbb{E}[V^2]}=\sigma_X\sigma_Y.
$$

Dividing by the positive product shows that $\rho_{X,Y}\in[-1,1]$.

## Zero covariance with exact dependence

Let $X$ be uniform on $\{-1,0,1\}$ and $Y=X^2$. The symmetry gives $\mathbb{E}[X]=\mathbb{E}[X^3]=0$, so $\operatorname{Cov}(X,Y)=0$. Yet $\mathbb{P}(Y=0\mid X=0)=1$ and $\mathbb{P}(Y=0)=1/3$. The U-shape sketched in the notes is precisely the sort of relationship a linear correlation can miss.

![Figure: uncorrelated](assets/fig-uncorrelated.svg)

A symmetric curved relationship can have zero covariance.

Variance measures the strength of fluctuations in squared units. Correlation scales covariance by both standard deviations so you can compare it across measurement units. The squared-variable example shows why cancellation of positive and negative products still leaves room for exact nonlinear dependence.

## Connect this to

- [[Expectation]]
- [[Joint and marginal distributions]]
- [[Conditional distributions and independence]]
- [[Raw, centered, and standardized moments]]
- [[SC2500 notes/Markov and Chebyshev inequalities|Markov and Chebyshev inequalities]]
- [[Sample variance]]

**Previous:** [[Expectation]] · **Next:** [[Raw, centered, and standardized moments]]

# Raw, centered, and standardized moments

[[SC2500 notes/START HERE|START HERE]] · [[03 Expectation, moments, and count models|Lesson 3]]

> [!question] Guiding question
> Which features of a distribution can we summarize using powers of a variable?

> [!tip] Key idea
> Raw moments use powers of X; centered moments use deviations from the mean. Standardizing also divides by a nonzero scale.

Compare the two sets of readings below. Both balance at 15, but one has readings on either side while the other always reads 15. Subtracting 15 makes the comparison about distance from a shared center. Dividing by a positive standard deviation lets you ask how many standard deviations away a reading is.

## Explanation and derivation

The $k$th raw moment is $\mu_k=\mathbb{E}[X^k]$, whenever it exists. The first is the mean. The $k$th central moment is $\mathbb{E}[(X-\mu)^k]$. The second is variance. Dividing by $\sigma^k$, for $\sigma>0$, gives moments of the standardized variable. The third standardized moment is skewness and the fourth is kurtosis using the unadjusted convention. Replace the expectation by $n^{-1}\sum_i$ for empirical moments, and use $\bar x$ to center empirical observations.

For the four values $14,15,15,16$, the mean is $(14+15+15+16)/4=15$, and the raw second moment is

$$
(14^2+15^2+15^2+16^2)/4=225.5.
$$

Four copies of 15 give mean $4(15)/4=15$ and raw second moment $4(15^2)/4=225$. Centered at 15, the first sample has variance $(1+0+0+1)/4=0.5$, and the second has variance $0$. Squaring increases the influence of observations farther from the center.

![Figure: moment dots](assets/fig-moment-dots.svg)

The dot plots compare two equally weighted samples with the same mean and different spread.

Raw moments preserve information about the original origin. Centered moments describe deviations from the mean. Standardized moments compare shape on a common scale, provided the spread is positive and the moment exists.

## Connect this to

- [[Expectation]]
- [[Variance, covariance, and correlation]]
- [[Moment-generating functions]]
- [[The normal distribution]]

**Previous:** [[Variance, covariance, and correlation]] · **Next:** [[Binomial and Poisson counts]]

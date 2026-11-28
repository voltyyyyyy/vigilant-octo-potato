# Bernoulli information and efficiency

[[SC2500 notes/START HERE|START HERE]] · [[06 Estimation, likelihood, and efficiency|Lesson 6]]

> [!question] Guiding question
> Can a familiar estimator actually reach the variance lower bound?

> [!tip] Key idea
> For a Bernoulli parameter in the interior, compute the score and check the sample proportion's variance against the bound.

In the four-trial example, one extra success moves the estimate by exactly one quarter. Could another unbiased rule move less on repeated samples? The score makes that question calculable by measuring how a success or failure changes the log-likelihood as the parameter varies.

## Explanation and derivation

For $0<\theta<1$, start with $\log p_\theta(x)=x\log\theta+(1-x)\log(1-\theta)$. Differentiating gives $s_\theta(x)=x/\theta-(1-x)/(1-\theta)$. In the square, the cross term vanishes because $x(1-x)=0$ at both outcomes. Also $\mathbb{E}[X^2]=0^2(1-\theta)+1^2\theta=\theta$ and $\mathbb{E}[(1-X)^2]=1^2(1-\theta)+0^2\theta=1-\theta$. Hence

$$
I(\theta)=\frac{\theta}{\theta^2}+\frac{1-\theta}{(1-\theta)^2}
 =\frac1{\theta(1-\theta)}.
$$

The sample proportion has variance $n^{-2}n\theta(1-\theta)=\theta(1-\theta)/n$ and is unbiased. It reaches the lower bound and is efficient.

## Worked example with four trials

How much variance can an unbiased estimator avoid when $\theta=1/4$? Assume four independent Bernoulli trials with common success probability $\theta$. The score for the sample is the sum of the single-trial scores because the joint likelihood is a product. Each score has mean $\theta(1/\theta)+(1-\theta)(-1/(1-\theta))=0$. Thus the expected square of the sum has four equal diagonal terms and zero cross terms by independence.

At $\theta=1/4$, each score contributes $1/[(1/4)(3/4)]=16/3$ units of information. Sample information is $4(16/3)=64/3$, so its reciprocal is $3/64$. For $T=(X_1+X_2+X_3+X_4)/4$, linearity gives $\mathbb E[T]=4\theta/4=\theta$. Since $X_i^2=X_i$, each trial has variance $\theta-\theta^2=3/16$. Independence gives $\operatorname{Var}(T)=4(3/16)/16=3/64$, exactly the reciprocal information. The constant zero estimator has zero variance but fails the unbiasedness assumption because its mean is zero for every $\theta$.

Compare the unbiasedness requirement in [[Squared error and the Cramér–Rao bound#The score and its information|the score and information derivation]] and the likelihood estimate in [[Maximum likelihood estimation#Worked example: Bernoulli maximum likelihood|Bernoulli maximum likelihood]].

The reciprocal information and the actual sampling variance agree for the sample proportion. With the regularity and unbiasedness conditions in force, that agreement establishes efficiency at the interior parameter value.

## Connect this to

- [[Binomial and Poisson counts]]
- [[SC2500 notes/Estimators, bias, and consistency|Estimators, bias, and consistency]]
- [[Squared error and the Cramér–Rao bound]]
- [[Maximum likelihood estimation]]

**Previous:** [[Squared error and the Cramér–Rao bound]] · **Next:** [[SC2500 notes/Bayesian updating|Bayesian updating]]

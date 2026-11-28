# Binomial and Poisson counts

[[SC2500 notes/START HERE|START HERE]] · [[03 Expectation, moments, and count models|Lesson 3]]

> [!question] Guiding question
> Which assumptions turn a count into a binomial or Poisson random variable?

> [!tip] Key idea
> Track how the count is generated: a binomial count comes from a fixed number of independent Bernoulli trials, whereas a Poisson model has count support on all nonnegative integers.

Before choosing a count model, ask how the opportunities arise. A fixed batch of comparable trials gives a finite list of opportunities, so the count cannot exceed the batch size. A count over a time interval may instead have no fixed trial total. The examples below show what each model assumes about the opportunities.

## Explanation and derivation

If $X_i$ records success on trial $i$, and the $n$ trials are independent with success probability $p$, then $S_n=\sum_{i=1}^n X_i$ has a binomial law. A specified sequence with $k$ successes has probability $p^k(1-p)^{n-k}$. There are $\binom nk$ positions for the successes. Thus

$$
\mathbb{P}(S_n=k)=\binom nkp^k(1-p)^{n-k},\qquad k=0,\ldots,n.
$$

For a Bernoulli variable, $\mathbb{E}[X_i]=0(1-p)+1p=p$. Since $X_i^2=X_i$, $\operatorname{Var}(X_i)=p-p^2=p(1-p)$. For the count, linearity gives $\mathbb{E}[S_n]=\sum_i p=np$, and independence removes the cross covariances, giving $\operatorname{Var}(S_n)=\sum_i p(1-p)=np(1-p)$.

Poisson models count arrivals during an interval, such as emails or hospital admissions per day. Let $\lambda$ denote the mean count in the full interval. For the small-slot model, divide the interval into $n$ independent trials of probability $\lambda/n$, with at most one arrival per trial.

![Figure: poisson time](assets/fig-poisson-time.svg)

A time interval with three observed arrivals, then the same interval split into small trials with probability $\lambda/n$ per trial.

For fixed $k$, expand the binomial formula.

$$
\begin{aligned}
\binom nk(\lambda/n)^k(1-\lambda/n)^{n-k}
 &=\frac{\lambda^k}{k!}
 \left[\prod_{j=0}^{k-1}\left(1-\frac jn\right)\right]
 (1-\lambda/n)^n(1-\lambda/n)^{-k}\\
 &\longrightarrow e^{-\lambda}\frac{\lambda^k}{k!}.
\end{aligned}
$$

The product and last factor tend to 1 at fixed $k$. For the middle factor, $n\log(1-\lambda/n)\to-\lambda$ since $\log(1-u)/u\to-1$ as $u\to0$. Exponentiating gives $e^{-\lambda}$. The limiting masses sum to $e^{-\lambda}\sum_{k\ge0}\lambda^k/k!=e^{-\lambda}e^\lambda=1$. A realized count such as three is one observation. The model parameter $\lambda$ is an average and can be noninteger.

## Worked examples

For one admission per day on average, set $\lambda=1$ in the Poisson mass function.

$$
\begin{aligned}
\mathbb{P}(X=0)&=\frac{e^{-1}1^0}{0!}=\frac1e,\\
 \mathbb{P}(X=3)&=\frac{e^{-1}1^3}{3!}=\frac1{6e},\\
 \mathbb{P}(X\ge3)&=1-\mathbb{P}(X=0)-\mathbb{P}(X=1)-\mathbb{P}(X=2)\\
 &=1-\frac1e-\frac1e-\frac1{2e}=1-\frac5{2e}.
\end{aligned}
$$

For 10 emails per day on average, $\mathbb{P}(X=12)=e^{-10}10^{12}/12!$. An empirical input to a count model can be the mean of observed counts. The observed counts $2,4,3$ give $\widehat\lambda=3$ for the next equal-sized window.

![Figure: tile](assets/fig-tile.svg)

Estimating the Poisson mean from the counts in three equal-sized tiles.

Use the binomial mass when you can identify a fixed number of independent trials with a common success probability. A Poisson count can model arrivals by their expected count over an interval. The rare-event limit explains when the second model approximates the first.

Compare an exact binomial tail with a continuous approximation in the [binomial-to-normal experiment](/sc2500/labs/#binomial-clt).

## Connect this to

- [[Total probability and independence]]
- [[Variance, covariance, and correlation]]
- [[Moment-generating functions]]
- [[Central limit theorem and binomial tails]]
- [[SC2500 notes/Estimators, bias, and consistency|Estimators, bias, and consistency]]

**Previous:** [[Raw, centered, and standardized moments]] · **Next:** [[Moment-generating functions]]

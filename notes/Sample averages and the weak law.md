---
aliases: ["Weak law", "WLLN"]
---

# Sample averages and the weak law

[[SC2500 notes/START HERE|START HERE]] · [[05 Concentration and sample averages|Lesson 5]]

> [!question] Guiding question
> Why does an average stabilize as we collect more independent observations?

> [!tip] Key idea
> The weak law says the sample mean converges in probability to the population mean. Keep this distinct from the CLT, which studies the shape of its scaled error.

Repeat a coin experiment in two batches and compare their fractions of heads. The fractions will usually differ. Increasing the batch size reduces how much each flip can sway its average, and independence stops many small errors from always moving together. The variance calculation below measures the effect.

## Explanation and derivation

For independent observations $X_1,\ldots,X_n$ with common mean $\mu$ and finite variance $\sigma^2$, define $\bar X_n=n^{-1}\sum_iX_i$. From [[Expectation]],
$\mathbb{E}[\bar X_n]=n^{-1}\sum_i\mathbb{E}[X_i]=n^{-1}n\mu=\mu$.
Set $U_i=X_i-\mu$. Expanding the centered square gives

$$
\begin{aligned}
\operatorname{Var}(\bar X_n)
 &=\mathbb{E}\!\left[\left(\frac1n\sum_i U_i\right)^2\right]\\
 &=\frac1{n^2}\left(\sum_i\mathbb{E}[U_i^2]+\sum_{i\ne j}\mathbb{E}[U_iU_j]\right)
 =\frac{n\sigma^2}{n^2}=\frac{\sigma^2}{n}.
\end{aligned}
$$

The mixed terms vanish because independence gives $\mathbb{E}[U_iU_j]=\mathbb{E}[U_i]\mathbb{E}[U_j]=0$.
For $n=2$, the two contributions are each $\sigma^2/4$, so they add to $\sigma^2/2$. For every $\varepsilon>0$, Chebyshev now implies

$$
\mathbb{P}(|\bar X_n-\mu|\ge\varepsilon)\le\frac{\sigma^2}{n\varepsilon^2}\longrightarrow0,
 \qquad
 \mathbb{P}(|\bar X_n-\mu|<\varepsilon)\longrightarrow1.
$$

This is the finite-variance weak law of large numbers. For a fair die, $\mu=(1+2+3+4+5+6)/6=3.5$. Thus a long-run empirical average concentrates around 3.5 even though no individual roll equals 3.5.

## Integrable observations

The weak law also holds for i.i.d.\ variables with $\mathbb{E}|X|<\infty$. To see this, truncate at $K$ by $U_i=X_i\mathbf{1}_{\{|X_i|\le K\}}$ and write $R_i=X_i-U_i$. Then

$$
|\bar X_n-\mathbb{E}[X]|
 \le |\bar U_n-\mathbb{E}[U_1]|+|\bar R_n|+\mathbb{E}|R_1|.
$$

The first term tends to zero in probability by the bounded, finite-variance case. For any $\varepsilon>0$, Markov gives
$\mathbb{P}(|\bar R_n|>\varepsilon/3)\le3\mathbb{E}|R_1|/\varepsilon$, since $\mathbb{E}|\bar R_n|\le n^{-1}\sum_i\mathbb{E}|R_i|=\mathbb{E}|R_1|$. Integrability makes $\mathbb{E}|R_1|=\mathbb{E}[|X_1|\mathbf{1}_{\{|X_1|>K\}}]\to0$ as $K\to\infty$. First choose $K$ to make the last two terms small, then let $n\to\infty$ for the first term.

For any fixed tolerance, the weak law says the probability of missing the target by more than that tolerance goes to zero. The CLT answers a different question about the shape of errors when you zoom in as their typical size shrinks.

## Connect this to

- [[Variance, covariance, and correlation]]
- [[SC2500 notes/Markov and Chebyshev inequalities|Markov and Chebyshev inequalities]]
- [[Central limit theorem and binomial tails]]
- [[SC2500 notes/Estimators, bias, and consistency|Estimators, bias, and consistency]]
- [[Sample variance]]

**Previous:** [[SC2500 notes/Markov and Chebyshev inequalities|Markov and Chebyshev inequalities]] · **Next:** [[Hoeffding's inequality]]

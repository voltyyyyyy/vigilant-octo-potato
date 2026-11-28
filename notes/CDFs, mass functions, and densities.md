---
aliases: ["CDF", "PMF", "PDF", "Density"]
---

# CDFs, mass functions, and densities

[[SC2500 notes/START HERE|START HERE]] · [[02 Random variables and distributions|Lesson 2]]

> [!question] Guiding question
> How do we read cumulative probability, point mass, and density from the same distribution?

> [!tip] Key idea
> A discrete PMF gives point probabilities. A continuous density gives probability by area; its height is not a point probability.

## Explanation and derivation

The cumulative distribution function (CDF) is defined by $F_X(t)=\mathbb{P}(X\le t)$. If $a\le b$, the inclusion $\{X\le a\}\subseteq\{X\le b\}$ makes $F_X$ nondecreasing.

For increasing events $E_j$, the disjoint differences $E_1,E_2\setminus E_1,E_3\setminus E_2,\ldots$ sum to $\bigcup_j E_j$. Countable additivity gives $\mathbb{P}(\bigcup_j E_j)=\lim_j\mathbb{P}(E_j)$ because $\mathbb{P}(E_j)$ is the $j$th partial sum. Taking complements gives the corresponding limit for decreasing events. The sets $\{X\le j\}$ increase to $\Omega$, and $\{X\le-j\}$ decrease to $\varnothing$, since $X$ is real-valued. Thus $F_X(+\infty)=1$ and $F_X(-\infty)=0$. If $t_j\downarrow t$, continuity for decreasing events gives $F_X(t_j)\to F_X(t)$.

Disjoint differences of threshold events give the interval and point probabilities.

$$
\begin{aligned}
F_X(b)&=\mathbb{P}(X\le a)+\mathbb{P}(a<X\le b),\\
F_X(t)&=\mathbb{P}(X<t)+\mathbb{P}(X=t),\\
 \mathbb{P}(X<t)&=\lim_{j\to\infty}\mathbb{P}(X\le t-1/j)=F_X(t-).
\end{aligned}
$$

Rearranging gives $\mathbb{P}(a<X\le b)=F_X(b)-F_X(a)$ and $\mathbb{P}(X=t)=F_X(t)-F_X(t-)$.

Equal CDFs give equal probabilities of every interval $(a,b]$. By uniqueness of a probability measure specified on these intervals, the two laws coincide. On the same fair coin space, the head indicator and its complement have equal CDFs and different values on every outcome.

A discrete $X$ has probability concentrated on a finite or countable set $S$. Its probability mass function (PMF) is defined by $p_X(x)=\mathbb{P}(X=x)$. The events $\{X=x\}$ are disjoint. Countable additivity gives

$$
1=\mathbb{P}(X\in S)=\sum_{x\in S}p_X(x),\qquad
F_X(t)=\mathbb{P}\Bigl(\bigcup_{x\in S,\ x\le t}\{X=x\}\Bigr)=\sum_{x\in S,\ x\le t}p_X(x).
$$

For masses $1/4,1/2,1/4$ at $0,1,2$, the CDF levels are $0,\ 1/4,\ 1/4+1/2=3/4,\ 3/4+1/4=1$. A Bernoulli variable has support $\{0,1\}$, with $p_X(1)=p$ and $p_X(0)=1-p$. A categorical law has $k$ possible labels with probabilities $p_i\ge0,\sum_i p_i=1$, as with a six-sided die. A Bernoulli law is its two-category case after encoding the labels as 0 and 1.

![Figure: mass](assets/fig-mass.svg)

PMF with masses $1/4,1/2,1/4$ and its CDF. Filled dots show included left endpoints on each step.

If a distribution has a probability density function (PDF) $f_X$, then $f_X\ge0$, $\int_\mathbb{R} f_X(x)\,\mathrm{d} x=1$, and

$$
\mathbb{P}(X\in A)=\int_A f_X(x)\,\mathrm{d} x,\qquad
F_X(t)=\int_{-\infty}^t f_X(x)\,\mathrm{d} x.
$$

The CDF integral follows by taking $A=(-\infty,t]$. The fundamental theorem of calculus gives $F_X'=f_X$ wherever $f_X$ is continuous. A singleton contributes $\int_{\{a\}}f_X(x)\,\mathrm{d} x=0$, so endpoint choices leave interval probabilities unchanged.

The uniform law on $[0,1]$ has constant density $c$ on that interval and zero elsewhere. Normalization gives $1=\int_0^1 c\,\mathrm{d} x=c$. Its CDF integrates this unit height.

$$
F_X(t)=
 \begin{cases}
 0,&t<0,\\
 \int_0^t 1\,\mathrm{d} x=t,&0\le t\le1,\\
 \int_0^1 1\,\mathrm{d} x=1,&t>1.
 \end{cases}
$$

The existence of a density is a property of the law. The range of possible values alone is insufficient to establish it.

![Figure: density](assets/fig-density.svg)

The left panel shades the area between $a$ and $b$. The middle and right panels show the uniform PDF and CDF.

## Connect this to

- [[Random variables]]
- [[Joint and marginal distributions]]
- [[Expectation]]
- [[Transformations of random variables]]
- [[Central limit theorem and binomial tails]]

**Previous:** [[Random variables]] · **Next:** [[Joint and marginal distributions]]

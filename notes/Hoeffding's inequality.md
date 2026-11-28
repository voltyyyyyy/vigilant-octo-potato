# Hoeffding's inequality

[[SC2500 notes/START HERE|START HERE]] · [[05 Concentration and sample averages|Lesson 5]]

> [!question] Guiding question
> How does knowing that observations are bounded sharpen our tail guarantee?

> [!tip] Key idea
> Independence and bounded ranges give an exponential bound; it is a guarantee, not a normal approximation.

A single observation from a bounded scale has a fixed maximum influence on the average. If many independent observations move the average far upward, enough of them have to pull in that direction together. Exponentiating the sum lets the proof count that unlikely combination through a product.

## Explanation and derivation

Bounded observations allow faster-decaying guarantees. If the $X_i$ are independent and $a_i\le X_i\le b_i$, write $V=\sum_i(b_i-a_i)^2$. For $V>0$ and $t>0$,

$$
\mathbb{P}(|\bar X_n-\mathbb{E}[\bar X_n]|\ge t)
 \le 2\exp\!\left(-\frac{2n^2t^2}{V}\right).
$$

The one-sided bound has the same exponential with prefactor 1. If all widths vanish, the average is deterministic. For Bernoulli observations with $p=1/2$, use $\sigma^2=p(1-p)=1/4$ in Chebyshev for $1/(4nt^2)$. Hoeffding uses $[a_i,b_i]=[0,1]$, so $V=n$ and $2e^{-2n^2t^2/n}=2e^{-2nt^2}$. At fixed $t$, the latter decays exponentially in $n$.

## Why the bound is exponential

For $U\in[a,b]$, put $M(s)=\mathbb{E}[e^{sU}]$ and $K(s)=\log M(s)-s\mathbb{E}[U]$. Boundedness permits differentiation inside the expectation. Let $\mathbb{E}_s$ denote expectation under the original law weighted by $e^{sU}/M(s)$. Then

$$
\begin{aligned}
K'(s)&=\frac{\mathbb{E}[Ue^{sU}]}{M(s)}-\mathbb{E}[U]=\mathbb{E}_s[U]-\mathbb{E}[U],\\
K''(s)&=\frac{\mathbb{E}[U^2e^{sU}]}{M(s)}
   -\left(\frac{\mathbb{E}[Ue^{sU}]}{M(s)}\right)^2
   =\mathbb{E}_s[U^2]-(\mathbb{E}_s[U])^2.
\end{aligned}
$$

The last expression is the variance under the weighted law. For $m=(a+b)/2$, the variance identity gives
$\operatorname{Var}_s(U)=\mathbb{E}_s[(U-m)^2]-(\mathbb{E}_s[U]-m)^2\le(b-a)^2/4$.
Since $K(0)=K'(0)=0$, integration gives $K(s)=\int_0^s(s-u)K''(u)\,\mathrm{d} u\le s^2(b-a)^2/8$ for $s\ge0$. For $W_i=X_i-\mathbb{E}[X_i]$, Markov and independence give

$$
\begin{aligned}
\mathbb{P}\left(\sum_i W_i\ge nt\right)
 &\le e^{-snt}\mathbb{E}[e^{s\sum_i W_i}]
  =e^{-snt}\prod_i\mathbb{E}[e^{sW_i}]\\
 &\le \exp(-snt+s^2V/8).
\end{aligned}
$$

Differentiating the exponent gives $-nt+sV/4=0$, so $s=4nt/V$ minimizes it. Substitution gives $-4n^2t^2/V+2n^2t^2/V=-2n^2t^2/V$. Applying the same argument to $-X_i$ keeps the widths $b_i-a_i$ and bounds the lower tail. Adding yields the two-sided inequality.

Use this finite-sample guarantee when the observations are independent and their ranges are known. It gives a ceiling on the tail probability. For an estimate of the actual tail in a suitable setting, compare with the CLT or the exact model.

## Connect this to

- [[SC2500 notes/Markov and Chebyshev inequalities|Markov and Chebyshev inequalities]]
- [[Sample averages and the weak law]]
- [[Moment-generating functions]]
- [[Central limit theorem and binomial tails]]
- [[Loss, risk, and generalization]]

**Previous:** [[Sample averages and the weak law]] · **Next:** [[Central limit theorem and binomial tails]]

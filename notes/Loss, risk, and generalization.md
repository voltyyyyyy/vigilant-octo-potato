---
aliases: ["Generalization", "Empirical risk"]
---

# Loss, risk, and generalization

[[SC2500 notes/START HERE|START HERE]] · [[08 Classification and prediction risk|Lesson 8]]

> [!question] Guiding question
> How far can a measured average loss be from the loss on new data?

> [!tip] Key idea
> A guarantee for one fixed classifier differs from a guarantee that stays valid after choosing a classifier on the same sample.

Two spam filters can tie on a batch of messages and behave differently tomorrow. The observed average loss comes from one sample, while population risk averages over all future draws from the model. If you try many filters on that same batch, an unusually lucky one can win even when its true risk is higher.

## Explanation and derivation

For numerical prediction, loss can be squared error $\ell(h(x),y)=(h(x)-y)^2$. For classification, zero–one loss is $\mathbf{1}_{\{h(x)\ne y\}}$. The *population risk* is the expected loss of a fresh pair from the same law. To estimate it, average observed losses.

$$
L(h)=\mathbb{E}[\ell(h(X),Y)],\qquad
 \widehat L_n(h)=\frac1n\sum_i\ell(h(X_i),Y_i).
$$

For fixed $h$ and i.i.d.\ evaluation data, each loss $Z_i=\ell(h(X_i),Y_i)$ is a function of its own observation pair, so the losses are i.i.d. Their mean is $L(h)$ by definition and their average is $\widehat L_n(h)$. Integrability and [[Sample averages and the weak law#Integrable observations|Sample averages and the weak law]] give $\widehat L_n(h)\to L(h)$ in probability.

![Figure: risk](assets/fig-risk.svg)

Left, height predictions from weight $x$ and their residuals. Right, the sampling law of empirical risk for a fixed $h$. The teal zone has error less than $t$.

## From concentration to a risk bound

For finite $\operatorname{Var}(Z_i)=\sigma_Z^2$, [[Sample averages and the weak law]] gives $\operatorname{Var}(\widehat L_n(h))=\sigma_Z^2/n$. Substituting its mean and variance into Chebyshev's inequality from [[SC2500 notes/Markov and Chebyshev inequalities|Markov and Chebyshev inequalities]] gives

$$
\mathbb{P}(|\widehat L_n(h)-L(h)|\ge t)
 \le \frac{\sigma_Z^2}{nt^2}.
$$

The event $\{L(h)>\widehat L_n(h)+t\}$ is contained in the absolute-deviation event above. Taking complements gives $L(h)\le\widehat L_n(h)+t$ with probability at least $1-\sigma_Z^2/(nt^2)$. For $\sigma_Z>0$, putting $t=\sigma_Z/n^{1/4}$ changes the failure bound to $\sigma_Z^2/(n\sigma_Z^2/n^{1/2})=1/\sqrt n$. For a given $\delta\in(0,1)$, setting $t=c/\sqrt n$ gives $\sigma_Z^2/c^2\le\delta$ whenever $c\ge\sigma_Z/\sqrt\delta$.

With loss in $[a,b]$ and $b>a$, use the lower tail in [[Hoeffding's inequality#Why the bound is exponential|Hoeffding's inequality]] with $V=n(b-a)^2$. To make its bound at most $\delta$, solve

$$
\exp[-2nt^2/(b-a)^2]\le\delta
 \quad\Longleftrightarrow\quad
t\ge (b-a)\sqrt{\frac{\log(1/\delta)}{2n}} .
$$

For fixed $\delta$, both choices scale as $n^{-1/2}$.

## A classifier chosen on the same sample

For a finite nonempty class $\mathcal H$, let $E_h=\{|\widehat L_n(h)-L(h)|\ge t\}$. With losses in $[0,1]$, [[Hoeffding's inequality]] gives $\mathbb{P}(E_h)\le2e^{-2nt^2}$ for each fixed $h$. The event that the maximum gap is at least $t$ is $\bigcup_h E_h$, so the union bound yields

$$
\mathbb{P}\left(\max_{h\in\mathcal H}|\widehat L_n(h)-L(h)|\ge t\right)
 \le\sum_{h\in\mathcal H}\mathbb{P}(E_h)\le2|\mathcal H|e^{-2nt^2}.
$$

On the event that all gaps are at most $t$, let $\widehat h$ minimize $\widehat L_n$ and $h_*$ minimize $L$. Then

$$
L(\widehat h)
 \le\widehat L_n(\widehat h)+t
 \le\widehat L_n(h_*)+t
 \le L(h_*)+2t.
$$

The first and last steps use the uniform gap. The middle step follows from the choice of $\widehat h$.

Use the fixed-rule concentration argument when the rule is chosen independently of the evaluation sample. If the same sample selects a rule from a finite class, control all the candidates together so the guarantee applies to the one selected.

## Connect this to

- [[Bayes classification and naive Bayes]]
- [[Sample averages and the weak law]]
- [[SC2500 notes/Markov and Chebyshev inequalities|Markov and Chebyshev inequalities]]
- [[Hoeffding's inequality]]
- [[KL divergence and the population objective]]

**Previous:** [[Bayes classification and naive Bayes]]

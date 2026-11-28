# Bayes' rule for events

[[SC2500 notes/START HERE|START HERE]] · [[01 Events and conditioning|Lesson 1]]

> [!question] Guiding question
> If you know how likely the evidence is under each hypothesis, how do you reverse the conditioning?

> [!tip] Key idea
> The likelihood of the evidence under a hypothesis is not the posterior probability of the hypothesis. The prior and the overall frequency of the evidence matter.

Among 10,000 people with the test characteristics below, roughly 100 have the condition and 95 of those test positive. A second stream of positives comes from the other 9,900 people. To answer “given a positive result,” put both streams into the denominator and count only true positives in the numerator.

## Explanation and derivation

Bayes' rule computes the probability of a hypothesis $A$ after observing evidence $B$. The reversal of conditioning is a calculation about association. Assume $\mathbb{P}(A),\mathbb{P}(A^c),\mathbb{P}(B)>0$. The multiplication rule gives $\mathbb{P}(A\cap B)=\mathbb{P}(B\mid A)\mathbb{P}(A)$, while the partition $A,A^c$ gives the denominator by total probability. This yields

$$
\mathbb{P}(A\mid B)=\frac{\mathbb{P}(A)\mathbb{P}(B\mid A)}{\mathbb{P}(B)}
 =\frac{\mathbb{P}(A)\mathbb{P}(B\mid A)}
 {\mathbb{P}(A)\mathbb{P}(B\mid A)+\mathbb{P}(A^c)\mathbb{P}(B\mid A^c)}.
$$

Here $\mathbb{P}(A)$ is the prior, $\mathbb{P}(B\mid A)$ is the likelihood of the observed evidence under the hypothesis, and $\mathbb{P}(A\mid B)$ is the posterior. For a positive test $T$ and disease event $D$, suppose $\mathbb{P}(D)=0.01$ and $\mathbb{P}(T\mid D)=0.95$. Write $r=\mathbb{P}(T\mid D^c)$ for the false-positive probability. The two routes to a positive test have probabilities $0.95(0.01)=0.0095$ and $r(0.99)$. Therefore

$$
\mathbb{P}(D\mid T)=\frac{0.95(0.01)}{0.95(0.01)+r(0.99)}
 =\frac{0.0095}{0.0095+0.99r}.
$$

For example, a specificity of $0.98$ means $r=1-0.98=0.02$. Then $\mathbb{P}(D\mid T)=0.0095/(0.0095+0.0198)\approx0.3242$.

## Worked example

Choose uniformly from five coins with head probabilities $q\in\{0,1/4,1/2,3/4,1\}$ and toss the chosen coin repeatedly. Given the coin, the tosses are independent. Write $H_i$ for heads on toss $i$. Averaging over the hidden coin gives

$$
\mathbb{P}(H_1)=\frac{0+1/4+1/2+3/4+1}{5}=\tfrac12,\qquad
 \mathbb{P}(H_2\cap H_1)=\frac{0^2+(1/4)^2+(1/2)^2+(3/4)^2+1^2}{5}
 =\tfrac38.
$$

Hence $\mathbb{P}(H_2\mid H_1)=(3/8)/(1/2)=3/4$. The first head increases the posterior weight on larger $q$. For a *specified order* of three heads and one tail, the likelihood is $q^3(1-q)$. The nonzero terms at $q=1/4,1/2,3/4$ are $(1/4)^3(3/4)=3/256$, $(1/2)^3(1/2)=16/256$, and $(3/4)^3(1/4)=27/256$. Therefore the evidence probability is $46/(5\cdot256)=23/640$. Let $E$ be the observed sequence and $C_q$ the event that the selected coin has head probability $q$. Bayes' rule then gives

$$
\mathbb{P}(C_q\mid E)=\frac{q^3(1-q)/5}{46/(5\cdot256)}
 =\frac{256q^3(1-q)}{46}.
$$

The five weights in increasing order of $q$ are $0,3/46,8/23,27/46,0$. If only the number of heads is observed, the $\binom43=4$ orders multiply both numerator and denominator by 4, so they cancel in the posterior.

The balance can change even if the test stays the same. A rarer condition shrinks the true-positive stream, while even a small false-positive rate applied to a large group can dominate the positives.

In the [base rates experiment](/sc2500/labs/#base-rates), hold sensitivity and specificity fixed and lower prevalence. Watch the true-positive share of all positives change.

## Connect this to

- [[SC2500 notes/Conditional probability and the multiplication rule|Conditional probability and the multiplication rule]]
- [[Total probability and independence]]
- [[SC2500 notes/Bayesian updating|Bayesian updating]]
- [[Bayes classification and naive Bayes]]

**Previous:** [[Total probability and independence]] · **Next:** [[Random variables]]

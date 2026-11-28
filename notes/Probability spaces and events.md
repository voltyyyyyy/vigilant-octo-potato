# Probability spaces and events

[[SC2500 notes/START HERE|START HERE]] · [[01 Events and conditioning|Lesson 1]]

> [!question] Guiding question
> How do we turn outcomes into probabilities without counting the same outcome twice?

> [!tip] Key idea
> An event is a collection of outcomes. When a union overlaps, split it into disjoint pieces before adding probabilities.

When two dice land, “the total is seven” can describe several different outcomes. List the ordered pairs first, then group the pairs that answer the question. Keeping those two levels separate lets you count correctly when you ask whether at least one of two events occurs.

## Explanation and derivation

A probability model starts with a sample space $\Omega$, its measurable events $\mathcal F$, and a probability measure $\mathbb{P}$. An outcome is one element $\omega\in\Omega$. An event is a set of outcomes in $\mathcal F$. The collection $\mathcal F$ contains $\Omega$ and is closed under complements and countable unions. The event $A\cup B$ occurs when either event occurs, $A\cap B$ when both occur, and $A^c$ when $A$ fails to occur.

## The probability axioms

A probability measure obeys three axioms. They require $\mathbb{P}(A)\ge0$, $\mathbb{P}(\Omega)=1$, and $\mathbb{P}(\bigcup_i A_i)=\sum_i\mathbb{P}(A_i)$ for pairwise disjoint events. Apply additivity to $\Omega=\Omega\mathbin{\dot\cup}\varnothing$ and then to $\Omega=A\mathbin{\dot\cup}A^c$.

$$
\begin{aligned}
1&=1+\mathbb{P}(\varnothing), & \mathbb{P}(\varnothing)&=0,\\
 1&=\mathbb{P}(A)+\mathbb{P}(A^c), & \mathbb{P}(A^c)&=1-\mathbb{P}(A).
\end{aligned}
$$

If the $N=|\Omega|$ outcomes have equal mass $q$, then $1=\sum_{\omega\in\Omega}q=Nq$, giving $\mathbb{P}(A)=\sum_{\omega\in A}q=|A|/N$.

If $A\subseteq B$, then $B=A\mathbin{\dot\cup}(B\setminus A)$, where the dot marks a disjoint union. Thus

$$
\mathbb{P}(B)=\mathbb{P}(A)+\mathbb{P}(B\setminus A)\geq \mathbb{P}(A).
$$

The three disjoint pieces $A\setminus B$, $A\cap B$, and $B\setminus A$ partition the union. Additivity on the disjoint pieces within $A$ gives $\mathbb{P}(A\setminus B)=\mathbb{P}(A)-\mathbb{P}(A\cap B)$. The equivalent partition of $B$ gives $\mathbb{P}(B\setminus A)=\mathbb{P}(B)-\mathbb{P}(A\cap B)$. Substitute into the sum.

$$
\begin{aligned}
\mathbb{P}(A\cup B)&=\mathbb{P}(A\setminus B)+\mathbb{P}(A\cap B)+\mathbb{P}(B\setminus A)\\
 &=\bigl[\mathbb{P}(A)-\mathbb{P}(A\cap B)\bigr]+\mathbb{P}(A\cap B)\\
 &\quad+\bigl[\mathbb{P}(B)-\mathbb{P}(A\cap B)\bigr]\\
 &=\mathbb{P}(A)+\mathbb{P}(B)-\mathbb{P}(A\cap B).
\end{aligned}
$$

![Figure: events](assets/fig-events.svg)

Disjoint regions of $A\cup B$. The teal lens is the part of $B$ that remains in $A$ when we condition on $B$.

## Worked example

Let $M,H$ mean passing math and history, respectively. The four possibilities are both pass, math only, history only, and neither. Suppose $\mathbb{P}(M)=0.70$, $\mathbb{P}(H)=0.85$, and $\mathbb{P}(M\cap H)=0.65$. Math only has probability $0.70-0.65=0.05$, and history only has probability $0.85-0.65=0.20$. Adding the two exclusive outcomes and then the shared outcome gives

$$
\begin{aligned}
\mathbb{P}(\text{exactly one pass})&=0.05+0.20=0.25,\\
 \mathbb{P}(\text{at least one pass})&=0.25+0.65=0.90,\\
 \mathbb{P}(\text{neither})&=1-0.90=0.10.
\end{aligned}
$$

When an outcome qualifies in two ways, it still happens only once. Subtracting the overlap repairs the double count. With unequal outcome probabilities, keep the same disjoint pieces and add their probability weights.

## Connect this to

- [[SC2500 notes/Conditional probability and the multiplication rule|Conditional probability and the multiplication rule]]
- [[Total probability and independence]]
- [[CDFs, mass functions, and densities]]

**Next:** [[SC2500 notes/Conditional probability and the multiplication rule|Conditional probability and the multiplication rule]]

# Total probability and independence

[[SC2500 notes/START HERE|START HERE]] · [[01 Events and conditioning|Lesson 1]]

> [!question] Guiding question
> When can we average over cases, and when does one event change the chance of another?

> [!tip] Key idea
> Total probability uses a partition. Independence is a separate condition that lets you replace a conditional probability by a marginal one.

Suppose a process uses several routes, each reached at a different rate. To predict a success before you know which route was used, multiply each route’s success rate by how often that route occurs. You can add those contributions because an observation belongs to only one route.

## Explanation and derivation

When $B_1,\ldots,B_k$ partition $\Omega$, the events $A\cap B_i$ partition $A$. Each positive-probability case contributes its probability multiplied by the conditional chance of $A$.

$$
\mathbb{P}(A)=\sum_i\mathbb{P}(A\cap B_i)=\sum_{i:\mathbb{P}(B_i)>0}\mathbb{P}(B_i)\mathbb{P}(A\mid B_i).
$$

![Figure: partition](assets/fig-partition.svg)

The partition $B_1,\ldots,B_4$ divides $A$ into the teal pieces used in the total-probability sum.

## Worked example

Draw twice without replacement from two black and three white balls. Let $B_i$ be the event that draw $i$ is black. The color strings $bb,bw,wb,ww$ are possible, and

$$
\begin{aligned}
\mathbb{P}(B_1\cap B_2)&=\frac25\frac14=\frac1{10},\\
 \mathbb{P}(B_2)&=\frac25\frac14+\frac35\frac24=\frac25.
\end{aligned}
$$

Conditional on black first, the urn holds one black and three white balls, so $\mathbb{P}(B_2\mid B_1)=1/4$. Conditional on white first, it holds two of each color, so $\mathbb{P}(B_2\mid B_1^c)=1/2$. The same marginal probability $2/5$ on both draws therefore coexists with dependence.

Two events are independent by definition if $\mathbb{P}(A\cap B)=\mathbb{P}(A)\mathbb{P}(B)$. For $\mathbb{P}(B)>0$, insert the product into the conditional formula.

$$
\mathbb{P}(A\mid B)=\frac{\mathbb{P}(A\cap B)}{\mathbb{P}(B)}
 =\frac{\mathbb{P}(A)\mathbb{P}(B)}{\mathbb{P}(B)}=\mathbb{P}(A).
$$

Conversely, if $\mathbb{P}(A\mid B)=\mathbb{P}(A)$, the multiplication rule gives $\mathbb{P}(A\cap B)=\mathbb{P}(A\mid B)\mathbb{P}(B)=\mathbb{P}(A)\mathbb{P}(B)$. A family $(A_i)_{i\in I}$ is mutually independent when

$$
\mathbb{P}\Bigl(\bigcap_{i\in J}A_i\Bigr)=\prod_{i\in J}\mathbb{P}(A_i)
 \quad\text{for every nonempty finite }J\subseteq I.
$$

For two independent fair binary trials the joint success probability is $1/4$, and the conditional success probability given the other success is $(1/4)/(1/2)=1/2$.

A partition tells you which routes to add. Independence tells you when the success rate within a route already equals the overall rate. Check the within-route rates before making that simplification.

## Connect this to

- [[SC2500 notes/Conditional probability and the multiplication rule|Conditional probability and the multiplication rule]]
- [[SC2500 notes/Bayes' rule for events|Bayes' rule for events]]
- [[Conditional distributions and independence]]
- [[Binomial and Poisson counts]]

**Previous:** [[SC2500 notes/Conditional probability and the multiplication rule|Conditional probability and the multiplication rule]] · **Next:** [[SC2500 notes/Bayes' rule for events|Bayes' rule for events]]

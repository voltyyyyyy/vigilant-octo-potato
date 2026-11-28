# Conditional probability and the multiplication rule

[[SC2500 notes/START HERE|START HERE]] · [[01 Events and conditioning|Lesson 1]]

> [!question] Guiding question
> Once you learn that an event occurred, which outcomes are still possible?

> [!tip] Key idea
> Conditioning on B keeps the overlap with B and divides by the probability of B. Check that the denominator is positive.

Imagine marking every outcome where B occurs. Once you learn B happened, those marked outcomes form the whole population for your next question. Within that population, A succeeds only on the overlap. Dividing by the weight of B puts the surviving possibilities back on a total scale of one.

## Explanation and derivation

Learning that $B$ occurred restricts possible outcomes to $B$. Divide by its probability to rescale the restricted space to total mass one.

$$
\mathbb{P}_B(A)=\mathbb{P}(A\mid B)=\frac{\mathbb{P}(A\cap B)}{\mathbb{P}(B)},\qquad \mathbb{P}(B)>0.
$$

For example, if $B$ is class ending at 5:30 and $A$ is being out at 6, $\mathbb{P}(A\mid B)$ considers only days on which class ended at 5:30. The same construction gives a probability measure on $B$. Since $A\cap B\subseteq B$, monotonicity gives $0\le\mathbb{P}(A\cap B)\le\mathbb{P}(B)$. Divide by $\mathbb{P}(B)>0$ to get $0\le\mathbb{P}_B(A)\le1$. Normalization holds because $\mathbb{P}_B(B)=\mathbb{P}(B\cap B)/\mathbb{P}(B)=1$. For pairwise disjoint $A_i$, the sets $A_i\cap B$ are disjoint, and distributivity gives

$$
\mathbb{P}_B\Bigl(\bigcup_i A_i\Bigr)
 =\frac{\mathbb{P}(\bigcup_i(A_i\cap B))}{\mathbb{P}(B)}
 =\sum_i\frac{\mathbb{P}(A_i\cap B)}{\mathbb{P}(B)}
 =\sum_i\mathbb{P}_B(A_i).
$$

## Worked example

Draw one of six equally likely numbered balls. The pictured white balls have labels $1,1,2$, and the shaded balls have labels $1,2,2$. The recorded outcome lies in $\{(w,1),(w,2),(b,1),(b,2)\}$, with probabilities determined by multiplicity. Write $A=\{\text{number 1}\}$ and $B=\{\text{white}\}$. Counting the labels gives

$$
\mathbb{P}(A)=\frac{2+1}{6},\qquad
 \mathbb{P}(B)=\frac{2+1}{6},\qquad
 \mathbb{P}(A\cap B)=\frac26.
$$

Therefore $\mathbb{P}(A\mid B)=(2/6)/(3/6)=2/3$.

![Figure: balls](assets/fig-balls.svg)

The six equally likely balls, grouped by color.

For an eligible set of four balls containing one numbered 1, the conditional probability is $(1/6)/(4/6)=1/4$. An eligible set of two balls containing one numbered 1 instead gives $(1/6)/(2/6)=1/2$.

Rearranging gives $\mathbb{P}(A\cap B)=\mathbb{P}(A\mid B)\mathbb{P}(B)$. Apply it twice to obtain

$$
\mathbb{P}(A\cap B\cap C)
 =\mathbb{P}(A\mid B\cap C)\mathbb{P}(B\cap C)
 =\mathbb{P}(A\mid B\cap C)\mathbb{P}(B\mid C)\mathbb{P}(C)
$$

when the conditioning events have positive probability.

Choose the denominator by reading the phrase after “given.” For a sequence of events, the multiplication rule reverses the normalization at each stage, turning a chance within the surviving group into its contribution to the full population.

## Connect this to

- [[SC2500 notes/Probability spaces and events|Probability spaces and events]]
- [[Total probability and independence]]
- [[SC2500 notes/Bayes' rule for events|Bayes' rule for events]]
- [[Conditional distributions and independence]]

**Previous:** [[SC2500 notes/Probability spaces and events|Probability spaces and events]] · **Next:** [[Total probability and independence]]

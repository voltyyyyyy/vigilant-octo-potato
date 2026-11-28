# Random variables

[[SC2500 notes/START HERE|START HERE]] · [[02 Random variables and distributions|Lesson 2]]

> [!question] Guiding question
> What changes when you record a number instead of the full outcome?

> [!tip] Key idea
> The random variable is the rule; its distribution records how much probability lands on each number or range.

Two dice produce an ordered pair. If your game pays only for the total, the pairs (2,5) and (3,4) are different physical outcomes with the same payoff. A random variable records the payoff rule, and its distribution pools the original outcomes that earn each amount.

## Explanation and derivation

A random variable $X:\Omega\to\mathbb{R}$ assigns a real number to each outcome, with measurable preimages of Borel sets. The same pair of die rolls $(i,j)$ can give a sum $i+j$, a maximum $\max(i,j)$, or an indicator $\mathbf{1}_{\{i=j\}}$ for a double. A coin's head indicator takes value 1 on heads and 0 on tails. Waiting for a first head gives a countably infinite set of values, while voltage and temperature are natural candidates for real-valued density models.

A question about values of $X$ leads back to an event on $\Omega$.

$$
\{X\in A\}=X^{-1}(A)=\{\omega:X(\omega)\in A\},\qquad
P_X(A)=\mathbb{P}(X^{-1}(A)).
$$

For independent fair dice, the inverse image of $\{2\}$ under the sum is $\{(1,1)\}$, while that of $\{3\}$ is $\{(1,2),(2,1)\}$. Each ordered pair has probability $1/36$. Thus $\mathbb{P}(X=2)=1/36$ and $\mathbb{P}(X=3)=2/36=1/18$.

![Figure: mapping](assets/fig-mapping.svg)

The law of $X$ assigns to $A\subseteq\mathbb{R}$ the mass of its preimage.

The induced law is nonnegative by nonnegativity of $\mathbb{P}$. Also $P_X(\mathbb{R})=\mathbb{P}(X^{-1}(\mathbb{R}))=\mathbb{P}(\Omega)=1$. For disjoint measurable $A_i$, membership in $X^{-1}(\bigcup_iA_i)$ means $X(\omega)\in A_i$ for some $i$. The preimages are disjoint, so

$$
P_X\Bigl(\bigcup_iA_i\Bigr)=\mathbb{P}\Bigl(\bigcup_i X^{-1}(A_i)\Bigr)
 =\sum_i\mathbb{P}(X^{-1}(A_i))=\sum_iP_X(A_i).
$$

Start by asking what you will record on each trial. Once you choose that rule, count the outcomes that land in the requested range. You can change the quantity you record while keeping the same underlying experiment.

## Connect this to

- [[SC2500 notes/Probability spaces and events|Probability spaces and events]]
- [[CDFs, mass functions, and densities]]
- [[Joint and marginal distributions]]
- [[Expectation]]

**Previous:** [[SC2500 notes/Bayes' rule for events|Bayes' rule for events]] · **Next:** [[CDFs, mass functions, and densities]]

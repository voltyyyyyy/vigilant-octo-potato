---
aliases: ["Conditional density"]
---

# Conditional distributions and independence

[[SC2500 notes/START HERE|START HERE]] · [[02 Random variables and distributions|Lesson 2]]

> [!question] Guiding question
> How do we read the distribution of X when we know Y?

> [!tip] Key idea
> The joint describes both variables at once. Conditioning divides a slice through that joint by the relevant marginal, where that marginal is positive.

A joint table lets you ask two different questions about a row. Adding entries gives the chance of reaching that row. Dividing each entry by the row total shows how the outcomes are distributed among the observations that reach it. That normalization is the same filtering operation as conditioning on an event.

## Explanation and derivation

For $p_Y(y)>0$, conditional probability of the preimages gives

$$
p_{X\mid Y}(x\mid y)=\frac{\mathbb{P}(X=x,Y=y)}{\mathbb{P}(Y=y)}
 =\frac{p_{X,Y}(x,y)}{p_Y(y)}.
$$

## Conditional densities

For $f_Y(y)>0$ define $f_{X\mid Y}(x\mid y)=f_{X,Y}(x,y)/f_Y(y)$. It integrates to $\int f_{X\mid Y}(x\mid y)\,\mathrm{d} x=\int f_{X,Y}(x,y)\,\mathrm{d} x/f_Y(y)=1$. Multiplying recovers the joint density. For a rectangle $C\times D$ this gives

$$
\mathbb{P}(X\in C,Y\in D)=\int_D\left[\int_C f_{X\mid Y}(x\mid y)\,\mathrm{d} x\right]f_Y(y)\,\mathrm{d} y .
$$

The identity makes the ratio a version of the conditional density even when $\mathbb{P}(Y=y)=0$. Values at $y$ where $f_Y=0$ do not affect the integral. In the discrete case multiplication similarly gives $p_{X,Y}=p_{X\mid Y}p_Y$.

The variables are independent when

$$
P_{X,Y}(A\times B)=P_X(A)P_Y(B)
 \quad\text{for all Borel }A,B.
$$

For discrete variables, taking $A=\{x\}, B=\{y\}$ gives $p_{X,Y}(x,y)=p_X(x)p_Y(y)$. Conversely, summing this product over $x\in A,y\in B$ yields $(\sum_{x\in A}p_X(x))(\sum_{y\in B}p_Y(y))$, the required product. For densities, integrating $f_X(x)f_Y(y)$ over a rectangle gives the product of marginal probabilities. If the variables are independent, the joint and product densities give the same probabilities on all rectangles, so uniqueness of the law makes the densities equal almost everywhere. Dividing the factored joint function by the positive marginal gives the unconditional function $p_X$ or $f_X$.

## Conditional independence given a class

Can two features help identify a class even if they are independent within each class? For discrete features $X_1,\ldots,X_d$ and a class label $Y$, mutual conditional independence means that, for every class $y$ with positive probability, the conditional joint mass equals the product of the conditional feature masses. The product rule first splits the conditional joint mass into the mass of $X_1$ and, for each $j>1$, the mass of $X_j$ given the preceding features and $Y=y$. Under the assumption, each factor depends only on its own feature value and $y$, giving

$$
\begin{aligned}
p(x_1,\ldots,x_d\mid y)
 &= p(x_1\mid y)\prod_{j=2}^{d}p(x_j\mid x_1,\ldots,x_{j-1},y)\\
 &= \prod_{j=1}^{d}p(x_j\mid y).
\end{aligned}
$$

Apply this derivation on prefixes with positive conditional mass. If a prefix has zero mass under the factorized law, the product and the joint mass of every extension are both zero.

For example, take two independent indicator features within each of two equally likely classes. Both indicators have success probability $0.9$ in class 1 and $0.1$ in class 0. Averaging over the classes gives $\mathbb P(X_j=1)=(0.9+0.1)/2=0.5$ for either feature. The chance that both equal one is $(0.9^2+0.1^2)/2=0.41$, whereas marginal independence would give $0.5^2=0.25$. With both features present, the class 1 posterior is $0.9^2/(0.9^2+0.1^2)=81/82$ by normalizing the two equally weighted class likelihoods.

Use this factorization in [[Bayes classification and naive Bayes]] and compare it with the event product rule in [[SC2500 notes/Conditional probability and the multiplication rule|Conditional probability and the multiplication rule]].

If the normalized rows all have the same shape, knowing the row supplies no information about the other variable. Conditional independence given a class applies this test within each class, and mixing classes can bring dependence back.

## Connect this to

- [[SC2500 notes/Conditional probability and the multiplication rule|Conditional probability and the multiplication rule]]
- [[Joint and marginal distributions]]
- [[SC2500 notes/Bayesian updating|Bayesian updating]]
- [[Bayes classification and naive Bayes]]

**Previous:** [[Joint and marginal distributions]] · **Next:** [[Expectation]]

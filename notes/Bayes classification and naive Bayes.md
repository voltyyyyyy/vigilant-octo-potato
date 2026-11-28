# Bayes classification and naive Bayes

[[SC2500 notes/START HERE|START HERE]] · [[08 Classification and prediction risk|Lesson 8]]

> [!question] Guiding question
> What is the best label under zero-one loss, and what extra assumption makes naive Bayes easy to fit?

> [!tip] Key idea
> The Bayes classifier chooses the most probable label given the observed features. Naive Bayes simplifies the likelihood by assuming conditional independence within a class.

A spam filter has to choose a label for one message whose words are already known. Under a loss that counts every mistake equally, choosing a label leaves the posterior probability of all other labels as the chance of a mistake. The harder part is estimating the likelihood of the observed combination of words.

## Explanation and derivation

A supervised dataset consists of pairs $(X,Y)$ drawn from a joint law $P_{\mathrm{data}}$. $X\in\mathcal X$, often represented as a feature vector in $\mathbb{R}^d$, can encode an image or email. $Y\in\mathcal Y$ is the target, such as a class label from a finite set. A hypothesis $h:\mathcal X\to\mathcal Y$ maps observations to predictions. In image recognition, training examples help a classifier learn patterns across images whose appearances vary.

![Figure: learning](assets/fig-learning.svg)

Observations become features and a learned hypothesis predicts a label. The illustrative scores rank cat above the other labels.

With equal costs for classification errors, use loss $\mathbf{1}_{\{Y\ne y\}}$ for predicting $y$. Its conditional mean at $x$ is

$$
\mathbb{E}[\mathbf{1}_{\{Y\ne y\}}\mid X=x]
 =\mathbb{P}(Y\ne y\mid X=x)=1-\mathbb{P}(Y=y\mid X=x).
$$

Minimizing this risk over labels is equivalent to maximizing the posterior, so predict

$$
\widehat y(x)=\operatorname*{arg\,max}_{y\in\mathcal Y}P(Y=y\mid X=x).
$$

Here an $\operatorname*{arg\,max}$ is a maximizing label, with any consistent tie rule. The corresponding maximum is the best conditional probability of being correct. For discrete $X$, apply Bayes' rule from [[SC2500 notes/Bayes' rule for events|Bayes' rule for events]] to $\{Y=y\}$ and $\{X=x\}$. This first expresses the posterior as the joint probability divided by $\mathbb{P}(X=x)>0$. Factor the joint using the class prior to obtain

$$
P(Y=y\mid X=x)=\frac{P(X=x\mid Y=y)P(Y=y)}{P(X=x)}.
$$

The denominator is shared across labels. Partitioning $\{X=x\}$ by class gives $\mathbb{P}(X=x)=\sum_y\mathbb{P}(Y=y)\mathbb{P}(X=x\mid Y=y)$. For continuous $X$, use the corresponding density ratio, replacing the numerator by $p(y)f_{X\mid Y}(x\mid y)$ and the denominator by its sum over $y$. In either case a shared positive denominator leaves the maximizing class unchanged.

Naive Bayes assumes the features are mutually independent given the label. For any class with positive prior, conditioning on $Y=y$ gives a probability law. Use [[Conditional distributions and independence#Conditional independence given a class|conditional independence within the class]] to the events $\{X_j=x_j\}$.

$$
\mathbb{P}(X=x\mid Y=y)=\prod_{j=1}^d\mathbb{P}(X_j=x_j\mid Y=y).
$$

Substitute the product into the class score to get

$$
\widehat y(x)=\operatorname*{arg\,max}_{y\in\mathcal Y}P(Y=y)\prod_{j=1}^d P(X_j=x_j\mid Y=y).
$$

A binary feature within class $y$ is a Bernoulli variable, so its class-conditional probability is estimated by the within-class sample fraction using the likelihood derivation in [[Maximum likelihood estimation#Worked example: Bernoulli maximum likelihood|Maximum likelihood estimation]]. Class priors are likewise estimated by the sample means of the class indicators. Features can be associated in the full population even under this conditional independence model.

## Worked example: Spam classification

Three binary features indicate whether three words occur in an email. For an email containing *free* and *offer* and lacking the third word, $x=(1,1,0)$. The class priors are $0.3$ and $0.7$, and the within-class probabilities for a feature to equal 1 are $(0.8,0.5,0.3)$ for spam and $(0.2,0.1,0.2)$ for nonspam. The absence of feature 3 contributes the complement of its presence probability, so the two scores are

$$
\begin{aligned}
s(\mathrm{spam})&=0.3(0.8)(0.5)(1-0.3)=0.084,\\
s(\mathrm{nonspam})&=0.7(0.2)(0.1)(1-0.2)=0.0112.
\end{aligned}
$$

The larger score predicts spam. The evidence is the sum of both scores. Dividing gives

$$
\mathbb{P}(\mathrm{spam}\mid x)
 =\frac{0.084}{0.084+0.0112}=\frac{0.084}{0.0952}
 =\frac{15}{17}\approx0.8824.
$$

The Bayes decision rule uses the true class probabilities under zero-one loss. Naive Bayes estimates them using a factorized feature model. Its condition concerns features within each class, so two words can still be associated across the full inbox.

## Connect this to

- [[SC2500 notes/Bayes' rule for events|Bayes' rule for events]]
- [[Conditional distributions and independence]]
- [[Maximum likelihood estimation]]
- [[Loss, risk, and generalization]]

**Previous:** [[Posterior predictive distributions]] · **Next:** [[Loss, risk, and generalization]]

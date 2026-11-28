# Estimation, likelihood, and efficiency

[[SC2500 notes/START HERE|START HERE]] · Lesson 6 of 8

Suppose someone hands you a sample and asks for an unknown model parameter. The estimate you report is one value of a rule that would give another answer on another sample. Likelihood compares candidates using the sample you have. Bias, squared error, and information describe what the rule does across possible samples.

## Reading order

1. [[SC2500 notes/Estimators, bias, and consistency|Estimators, bias, and consistency]]. How do we tell a rule computed from data apart from the parameter it is trying to estimate?
2. [[Sample variance]]. Why does one variance formula divide by n − 1 instead of n?
3. [[Maximum likelihood estimation]]. Which model parameter makes the observed data most plausible under the chosen model?
4. [[Gaussian maximum likelihood]]. How do the Gaussian log-likelihood and the fitted mean and covariance connect?
5. [[KL divergence and the population objective]]. What is maximum likelihood trying to fit if we could average over the entire data distribution?
6. [[Squared error and the Cramér–Rao bound]]. What limits the variance of an unbiased estimator in a regular model?
7. [[Bernoulli information and efficiency]]. Can a familiar estimator actually reach the variance lower bound?

Check the sampling target and the model assumptions before comparing two rules. A fitted likelihood, an unbiasedness calculation, and an efficiency claim answer different questions.

## Where to go next

- **Previous lesson:** [[05 Concentration and sample averages]]
- **Next lesson:** [[07 Bayesian inference and prediction]]

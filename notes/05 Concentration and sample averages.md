# Concentration and sample averages

[[SC2500 notes/START HERE|START HERE]] · Lesson 5 of 8

Run several batches of the same coin experiment. Each gives a slightly different fraction of heads. You might need a guaranteed ceiling on the chance of a large error today, a statement that errors within a fixed tolerance become usual as samples grow, or a numerical approximation for a particular tail. Those are three separate jobs for bounds, the weak law, and the central limit theorem.

## Reading order

1. [[SC2500 notes/Markov and Chebyshev inequalities|Markov and Chebyshev inequalities]]. How much can we say about a tail if we only know one or two moments?
2. [[Sample averages and the weak law]]. Why does an average stabilize as we collect more independent observations?
3. [[Hoeffding's inequality]]. How does knowing that observations are bounded sharpen our tail guarantee?
4. [[Central limit theorem and binomial tails]]. What does the error in a sample average look like after we rescale it?

For a binomial tail, start with the exact event and its integer cutoff. Compare an exact sum with a continuity-corrected normal approximation or with a bound whose assumptions you can check.

Use the [binomial-to-normal experiment](/sc2500/labs/#binomial-clt) to compare a small, skewed count with a larger, more balanced one.

## Where to go next

- **Previous lesson:** [[04 Transformations and Gaussian laws]]
- **Next lesson:** [[06 Estimation, likelihood, and efficiency]]

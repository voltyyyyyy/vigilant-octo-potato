# Classification and prediction risk

[[SC2500 notes/START HERE|START HERE]] · Lesson 8 of 8

A spam filter has two jobs to justify. For an individual message it must pick a label from uncertain evidence. Across messages it must show that its future error will resemble the error measured on evaluation data. The first problem uses class probabilities and a loss. The second uses concentration under the sampling assumptions.

## Reading order

1. [[Bayes classification and naive Bayes]]. What is the best label under zero-one loss, and what extra assumption makes naive Bayes easy to fit?
2. [[Loss, risk, and generalization]]. How far can a measured average loss be from the loss on new data?

Identify which data chose the classifier and which data evaluated it. The same measured error can support different guarantees depending on whether the evaluated rule was fixed before seeing the sample.

## Where to go next

- **Previous lesson:** [[07 Bayesian inference and prediction]]

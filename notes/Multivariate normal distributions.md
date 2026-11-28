# Multivariate normal distributions

[[SC2500 notes/START HERE|START HERE]] · [[04 Transformations and Gaussian laws|Lesson 4]]

> [!question] Guiding question
> How do independent standard normals become a vector whose coordinates may be correlated?

> [!tip] Key idea
> An affine map of independent normals has covariance determined by the linear map. A density on the full space requires nonsingular covariance.

Imagine starting with independent horizontal and vertical Gaussian coordinates, then stretching and rotating the cloud. Points still come from the same underlying draws, but now a large horizontal coordinate can tend to come with a large vertical coordinate. Covariance records that geometry in the new coordinates.

## Explanation and derivation

For independent standard normals $Z_1,Z_2$, the joint density is the product of the two one-dimensional densities, $(2\pi)^{-1}\exp[-(z_1^2+z_2^2)/2]$. In $d$ dimensions with independent standard components the analogous density is
$(2\pi)^{-d/2}\exp[-z^{\mathsf T}z/2]$. Let $X=\mu+AZ$ for an invertible $d\times d$ matrix $A$. Its mean vector is $\mu$ and its covariance is $\Sigma=AA^{\mathsf T}$, since

$$
\mathbb{E}[(X-\mu)(X-\mu)^{\mathsf T}]=A\mathbb{E}[ZZ^{\mathsf T}]A^{\mathsf T}
 =AI_dA^{\mathsf T}.
$$

The inverse map gives $z=A^{-1}(x-\mu)$. Since $(AA^{\mathsf T})^{-1}=A^{-\mathsf T}A^{-1}$ and $\det(AA^{\mathsf T})=(\det A)^2$, we obtain

$$
z^{\mathsf T}z=(x-\mu)^{\mathsf T}A^{-\mathsf T}A^{-1}(x-\mu)
   =(x-\mu)^{\mathsf T}\Sigma^{-1}(x-\mu),
 \qquad |\det A|=\sqrt{\det\Sigma}.
$$

Substitute these into $f_Z(A^{-1}(x-\mu))/|\det A|$ using [[Transformations of random variables]]. The density is

$$
f_X(x)=\frac{\exp[-\tfrac12(x-\mu)^{\mathsf T}\Sigma^{-1}(x-\mu)]}
 {(2\pi)^{d/2}\sqrt{\det\Sigma}},\qquad X\sim\mathcal{N}(\mu,\Sigma).
$$

The determinant measures the volume scaling that keeps unit mass. A positive definite $\Sigma$ admits such a factorization. With a singular covariance, the Gaussian probability is concentrated on a lower-dimensional affine set and the displayed full-dimensional density does not apply.

The covariance matrix describes spread in every linear direction. A singular covariance means some direction has no random variation, so the cloud lies in a lower-dimensional subset and has no density across the full space.

## Connect this to

- [[Joint and marginal distributions]]
- [[Variance, covariance, and correlation]]
- [[Transformations of random variables]]
- [[The normal distribution]]
- [[Gaussian maximum likelihood]]

**Previous:** [[The normal distribution]] · **Next:** [[SC2500 notes/Markov and Chebyshev inequalities|Markov and Chebyshev inequalities]]

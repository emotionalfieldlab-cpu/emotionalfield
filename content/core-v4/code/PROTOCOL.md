# EF A2 test on existing data: protocol (written before any fit)

Date: 2026-12-19. Data: Chinchilla runs reconstructed by Besiroglu et al. (Epoch AI, 2024),
repository epoch-research/analyzing-chinchilla. No new data are generated.

## Mapping to EF core
- Form: the text distribution (MassiveText) as seen by an observer.
- Observer: a trained model with N parameters and D training tokens.
- Total, observer-dependent (E in EF, here L): final cross-entropy loss.
- Invariant part (C in EF, here E0): irreducible loss, same for all observers.
- Relative part (M in EF, here R): R = A/N^alpha + B/D^beta.

## Models (5 free parameters each)
- Linear (Hoffmann et al.):  L = E0 + R
- Quadratic (EF A2):         L = sqrt(E0^2 + R^2)

## Fitting (as Besiroglu et al. / Hoffmann et al.)
Huber loss (delta = 1e-3) on log L, L-BFGS, grid of initializations; same procedure for both models.
Sanity check: the linear fit must reproduce the published estimate (E0 ~ 1.82, alpha ~ 0.35).

## Comparison criteria (decided in advance)
1. In-sample: Huber objective and RMSE of log L.
2. Out-of-sample: 10-fold cross-validation RMSE of log L (same folds for both models), repeated with 5 seeds.
3. Bootstrap (500 resamples) of the RMSE difference: the share of resamples where quadratic is better.
4. Stability of E0 across models.
Decision rule: a model "wins" only if CV RMSE is lower AND the bootstrap share is >= 0.95.
Otherwise: "data do not distinguish". Either outcome is reported as is.

## Known limitation
Both models have the same number of parameters, and near R << E0 the quadratic model behaves like
E0 + R^2/(2 E0), which is again a power law. The test can therefore only detect the difference in
curvature at large R. A null result is possible and is not evidence against A2.

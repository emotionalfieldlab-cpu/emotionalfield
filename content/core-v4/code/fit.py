"""EF A2 test: linear vs quadratic composition of invariant and observer-dependent loss.
Usage: python3 -I fit.py <svg_extracted_data.csv> <out.json>
"""
import sys, json, itertools
import autograd.numpy as np
from autograd import grad
from autograd.scipy.special import logsumexp
from scipy.optimize import minimize
import pandas as pd

DELTA = 1e-3

def load(path):
    df = pd.read_csv(path)
    df["Training Tokens"] = df["Training FLOP"] / (6.0 * df["Model Size"])
    df = df[["Model Size", "Training Tokens", "loss"]].dropna()
    L = df["loss"].values
    cut = sorted(L)[-5]                      # same exclusion as Besiroglu et al.: drop 5 highest losses
    keep = L < cut
    return (np.log(df["Model Size"].values[keep]), np.log(df["Training Tokens"].values[keep]), L[keep])

def pred_log(p, lN, lD, model):
    a, b, e, al, be = p
    t1 = a - al * lN
    t2 = b - be * lD
    if model == "linear":
        return logsumexp(np.stack([t1, t2, e * np.ones_like(t1)]), axis=0)
    lR = logsumexp(np.stack([t1, t2]), axis=0)
    return 0.5 * logsumexp(np.stack([2 * e * np.ones_like(t1), 2 * lR]), axis=0)

def huber(r):
    a = np.abs(r)
    return np.where(a <= DELTA, 0.5 * r ** 2, DELTA * (a - 0.5 * DELTA))

def objective(p, lN, lD, L, model):
    return np.sum(huber(pred_log(p, lN, lD, model) - np.log(L)))

def fit(lN, lD, L, model, inits):
    f = lambda p: objective(p, lN, lD, L, model)
    g = grad(f)
    best = None
    for x0 in inits:
        try:
            r = minimize(f, np.array(x0, float), jac=g, method="L-BFGS-B")
        except Exception:
            continue
        if np.isfinite(r.fun) and (best is None or r.fun < best.fun):
            best = r
    return best

GRID = list(itertools.product([0, 5, 10, 15, 20, 25], [0, 5, 10, 15, 20, 25],
                              [-1, -0.5, 0, 0.5, 1], [0, 0.5, 1, 1.5, 2], [0, 0.5, 1, 1.5, 2]))

def local_inits(p, n=30, seed=0):
    rng = np.random.RandomState(seed)
    return [p] + [p + rng.normal(0, [1, 1, 0.1, 0.05, 0.05]) for _ in range(n)]

def rmse(p, lN, lD, L, model):
    return float(np.sqrt(np.mean((pred_log(p, lN, lD, model) - np.log(L)) ** 2)))

def summarize(p):
    a, b, e, al, be = p
    return {"A": float(np.exp(a)), "B": float(np.exp(b)), "E0": float(np.exp(e)), "alpha": float(al), "beta": float(be)}

def main(path, out):
    lN, lD, L = load(path)
    res = {"n_points": int(len(L))}
    full = {}
    for m in ["linear", "quadratic"]:
        r = fit(lN, lD, L, m, GRID)
        full[m] = r.x
        res[m] = {"params": summarize(r.x), "huber": float(r.fun), "rmse_log": rmse(r.x, lN, lD, L, m)}
    # share of points where relative part is smaller than invariant part (quadratic fit)
    a, b, e, al, be = full["quadratic"]
    R = np.exp(a - al * lN) + np.exp(b - be * lD)
    res["quadratic"]["share_R_below_E0"] = float(np.mean(R < np.exp(e)))
    res["quadratic"]["R_over_E0_range"] = [float(np.min(R / np.exp(e))), float(np.max(R / np.exp(e)))]
    # 10-fold CV, 5 seeds, identical folds for both models
    n = len(L)
    sq = {"linear": [], "quadratic": []}
    for seed in range(5):
        perm = np.random.RandomState(100 + seed).permutation(n)
        folds = np.array_split(perm, 10)
        pred = {"linear": np.zeros(n), "quadratic": np.zeros(n)}
        for k, te in enumerate(folds):
            tr = np.setdiff1d(perm, te)
            for m in pred:
                r = fit(lN[tr], lD[tr], L[tr], m, local_inits(full[m], seed=seed * 10 + k))
                pred[m][te] = pred_log(r.x, lN[te], lD[te], m)
        for m in pred:
            sq[m].append((pred[m] - np.log(L)) ** 2)
    sq = {m: np.array(v) for m, v in sq.items()}          # shape (5, n)
    res["cv_rmse"] = {m: float(np.sqrt(sq[m].mean())) for m in sq}
    res["cv_rmse_per_seed"] = {m: [float(np.sqrt(s.mean())) for s in sq[m]] for m in sq}
    # paired bootstrap over points of the CV squared-error difference
    d = (sq["quadratic"] - sq["linear"]).mean(axis=0)     # per-point, averaged over seeds
    rng = np.random.RandomState(7)
    boots = np.array([d[rng.randint(0, n, n)].mean() for _ in range(500)])
    res["bootstrap_share_quadratic_better"] = float(np.mean(boots < 0))
    res["bootstrap_mean_diff_mse"] = float(boots.mean())
    json.dump(res, open(out, "w"), indent=2)
    print(json.dumps(res, indent=2))

if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2])

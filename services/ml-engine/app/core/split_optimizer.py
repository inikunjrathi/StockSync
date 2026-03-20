"""
PuLP-based lot-splitting optimiser.
For MVP the Node.js greedy engine handles this.
This module provides the LP-optimal solution for Phase 2.
"""
from pulp import LpProblem, LpVariable, LpMaximize, lpSum, LpStatus, value


def optimise_split(
    total_units: int,
    buyers: list[dict]   # [{"id": str, "max_qty": int, "score": float}]
) -> list[dict]:
    """
    Maximise total weighted score across buyer allocations.
    Constraints: sum of allocations <= total_units; each allocation <= buyer.max_qty.

    Returns list of {"buyer_id": str, "allocated_qty": int}
    """
    prob = LpProblem("split_transfer", LpMaximize)

    alloc = {b["id"]: LpVariable(f"alloc_{b['id']}", 0, b["max_qty"], cat="Integer")
             for b in buyers}

    # Objective: maximise sum(score_i * alloc_i)
    prob += lpSum(b["score"] * alloc[b["id"]] for b in buyers)

    # Constraint: total allocation <= available units
    prob += lpSum(alloc[b["id"]] for b in buyers) <= total_units

    prob.solve()

    if LpStatus[prob.status] != "Optimal":
        return []

    return [
        {"buyer_id": b["id"], "allocated_qty": int(value(alloc[b["id"]]) or 0)}
        for b in buyers
        if value(alloc[b["id"]]) and value(alloc[b["id"]]) > 0
    ]

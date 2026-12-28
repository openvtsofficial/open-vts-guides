"""Reproduce the published D01 synthetic checks. Standard library, Python 3.9+."""
from csv import DictReader
from datetime import datetime, timedelta
from pathlib import Path

HERE = Path(__file__).resolve().parent


def read(name):
    with (HERE / name).open(encoding="utf-8-sig", newline="") as source:
        return list(DictReader(source))


def time(value):
    return datetime.fromisoformat(value.replace("Z", "+00:00"))


def run():
    arrivals = read("arrivals.csv")
    expected = read("expected-history.csv")
    checks = read("buyer-test.csv")
    assert [row["Check"] for row in checks] == ["G1", "G2", "G3", "G4", "G5", "G6", "G7", "P1", "P2", "P3"]
    assert all(row["Result"] == "Not tested" for row in checks)
    assert [row["fix_id"] for row in arrivals] == ["A", "C", "B", "B"]
    history = {}
    positions = []
    previous = None
    for delivery, row in enumerate(arrivals, 1):
        received = time(row["received_utc"])
        assert delivery == int(row["delivery"]) and row["asset"] == "VAN-01"
        assert received >= time(row["fix_utc"]) and (previous is None or received > previous)
        previous = received
        key = (row["asset"], row["fix_id"])  # Stable event IDs in this fixture only.
        record = {field: row[field] for field in expected[0]}
        if key in history:
            assert history[key] == record
        history[key] = record
        ordered = sorted(history.values(), key=lambda fix: time(fix["fix_utc"]))
        positions.append(ordered[-1]["fix_id"])
        print(delivery, "marker", positions[-1], "history", ",".join(fix["fix_id"] for fix in ordered))
    assert positions == ["A", "C", "C", "C"] and ordered == expected
    b = arrivals[2]
    assert time(b["received_utc"]) - time(b["fix_utc"]) == timedelta(seconds=38)
    assert time(b["received_utc"]) - time(arrivals[1]["fix_utc"]) == timedelta(seconds=8)
    assert time(b["fix_utc"]) == time("2026-12-28T14:30:30+05:30")
    assert float(b["speed_kmh"]) / 3.6 == 5
    altered = [record.copy() for record in ordered]
    altered[1]["fix_utc"] = b["received_utc"]
    assert len(altered) == len(expected) and altered != expected
    assert [r["fix_id"] for r in sorted(altered, key=lambda r: time(r["fix_utc"]))] == ["A", "C", "B"]
    print("PASS: three unique fixes. The wrong timestamp changes the order to A,C,B.")


if __name__ == "__main__":
    if not __debug__:
        raise SystemExit("Run without -O so the checks are active.")
    run()

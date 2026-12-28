# Open VTS Guides

Practical exercises for fleet teams, from the makers of Open VTS. This GitHub Pages project covers fleet operations, ownership and evaluation.

## D01

[How to Evaluate GPS Tracking Software: A Reproducible Buyer Test](https://openvtsofficial.github.io/open-vts-guides/how-to-evaluate-gps-tracking-software-a-reproducible-buyer-test/)

Use the [offline worksheet](https://openvtsofficial.github.io/open-vts-guides/how-to-evaluate-gps-tracking-software-a-reproducible-buyer-test/d01-worksheet.html) or [blank CSV](./how-to-evaluate-gps-tracking-software-a-reproducible-buyer-test/buyer-test.csv). Use one copy per candidate configuration and label hardware and simulation runs separately. Keep completed records private. Choose Pass, Fail or Not tested. A failed required check blocks a configuration. All seven requirements need a documented pass and complete run details to advance. Compare the three preferences only after all are documented. The worksheet works without a server. Export or print before closing the tab.

### Product screenshots

[Open VTS product screenshots](https://openvts.io/resources/content-library/product-screenshots) supplied the Replay, Vehicle Details, Logs, Distance report, Team permissions and mobile History views. These are demo captures from pack 2.0 (September 3, 2026). The example trip is a separate synthetic test. The screenshots do not establish measured behavior. See [brand guidance](https://openvts.io/resources/content-library/brand-guidelines) for permitted use.

### Reproduce the example

From the project root, using Python 3.9 or newer with no third-party packages, run

```sh
cd how-to-evaluate-gps-tracking-software-a-reproducible-buyer-test
python verify.py
```

The script reads `arrivals.csv` and compares the result with `expected-history.csv`. All records are fictional. The synthetic event key is the pair of vehicle alias and fix ID. Receipt time can change on retry. The input columns describe a scenario and cannot be sent directly to a device port.

```text
1 marker A history A
2 marker C history A,C
3 marker C history A,B,C
4 marker C history A,B,C
PASS: three unique fixes. The wrong timestamp changes the order to A,C,B.
```

The negative check substitutes receipt time for B's fix time in memory. The count remains three but the sequence changes. This verifies the example only. Measure actual products in an authorized trial.

The [live site](https://openvtsofficial.github.io/open-vts-guides/) uses static HTML, local Inter type under the [SIL Open Font License](feature/OFL.txt), and Open VTS brand assets.

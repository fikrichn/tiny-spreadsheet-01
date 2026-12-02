# Tiny Spreadsheet
[![make.fun · tiny-spreadsheet-01-run-20261201](https://make.fun/badge/tiny-spreadsheet-01-run-20261201.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![rank](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/fikrichn/tiny-spreadsheet-01/rank.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)
[![reward](https://make.fun/badge/tiny-spreadsheet-01-run-20261201/fikrichn/tiny-spreadsheet-01/reward.svg)](https://make.fun/bounty/tiny-spreadsheet-01-run-20261201?utm_source=github&utm_medium=readme&utm_campaign=tiny-spreadsheet-01-run-20261201)

A spreadsheet formula evaluator in main.ts (Node 22, no dependencies) for the make.fun bounty 'Build a tiny spreadsheet'.

Implements the formula subset: references and ranges, arithmetic, comparisons, IF, SUM, AVERAGE, MIN, MAX, COUNT, VLOOKUP, INDEX, MATCH, CONCAT, LEFT, RIGHT, LEN, DATE/YEAR/MONTH/DAY with Excel date serials, the stated coercions and error codes, and #CIRC! for circular references.

Reads /input/<id>/workbook.txt and writes /output/<id>/values.txt per formula cell. MIT licensed.

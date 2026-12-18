# Research Validation Record

Audit dates: December 16–18, 2026. Original research edition: December 2026.

## Completed checks

- Recovered four saved ArcGIS map configuration exports.
- Compared the 144 historical province-year observations across Maps 1, 2 and 3, and against the extracted DFFE historical table in the prior audit. Direct visual recheck of that table remains pending.
- Reconciled national totals of 420 in 2024 and 352 in 2025. Provincial subtotals are 332 and 177; separately reported SANParks losses are 88 and 175.
- Checked absolute change, percentage change, national share denominators and undefined percentage changes at a zero baseline.
- Verified nine provincial official unemployment estimates and nine LU3 estimates against the Q4 2025 Statistics South Africa presentation, and nine lower-bound poverty rates against Table 3.3 of the poverty report.
- Verified the nine provincial white individual agricultural land ownership percentages against Land Audit Report Table 4.
- Compared the 36 individually identified country seizure profiles with CITES Table 11 in the prior audit. The global annual average count calculation is (1 − (150/3)/(600/7)) × 100 = 41.7% decline. The historical Other category is included in global totals, not allocated to individual countries.

## Technical readiness

| ID | Requirement | Result / evidence |
|---|---|---|
| TV-001 | StoryMap item checker | Passed; researcher screenshot, December 17: zero items with issues |
| TV-002 | Four web-map sharing settings | Public; researcher confirmed each item |
| TV-003 | Dependent layer permissions | Partial; Esri provincial boundary item confirmed Subscriber by screenshot; other layers pending |
| TV-004 | Population and protected-area metadata | Partial; 2025 boundary reference year, provider Michael Bauer Research GmbH and Esri ownership confirmed; population attributes, area units, estimation methodology and SAPAD vintage pending |
| TV-005 | Presentation consistency | Partial; saved guide recovered, live heading/content comparison pending |
| TV-006 | Anonymous desktop StoryMap access | Passed; researcher reported StoryMap and four embedded maps loaded correctly without login |
| TV-007 | Mobile access | Deferred; not tested |
| TV-008 | Documentation approval | Approved for implementation on a separate review branch, December 17; merge not authorized |

A successful item checker and publicly shared map items do not independently establish standalone map or layer accessibility. Anonymous desktop results are researcher-reported; they were not independently reproduced by the documentation audit. The December 14 item update shown on the Esri boundary item postdates the original research publication; it does not establish the original dataset snapshot.

## Outstanding checks

- Confirm remaining agricultural land ownership popup categories.
- Confirm source population estimate vintage, methodology, attributes and area units.
- Establish original protected-area dataset vintage and other geographic layer permissions.
- Verify treaty dates, remaining investigative references and remaining direct source links.
- Reconcile the saved presentation guide and all four saved configurations with current live content.
- Test standalone web maps and mobile rendering.
- Review the branch changes before merging. Test the published landing page and documentation links after any authorized merge.

## Version control

Preserve the original December 2026 research edition. Documentation revisions are separate from revisions to research data. No new observations, boundary datasets or modeled values have been introduced. The research remains a descriptive analysis.

See [source inventory](source-inventory.md) and [change log](CHANGELOG.md).

## December 18 follow-up

- Recovered the direct Statistics South Africa poverty report link; see the source inventory.
- The public portfolio landing page returned HTTP 200 with no uncaught page errors at desktop and mobile viewport sizes in [production browser audit 50395267109](https://github.com/Roo100/Roo100.github.io/actions/runs/50395267109). This test did not independently open the StoryMap or its standalone ArcGIS maps. TV-003, TV-004 and TV-007 remain open for those dependencies.
- No ArcGIS permissions, saved configurations, geographic datasets or research values changed.

# Validation

## Independent source reconciliation — December 18, 2026

All eight annual DOCCS Under Custody Reports (2014–2021) were retrieved directly from the official source inventory. The seven female count fields in each annual CSV row (six parental-status categories and the total) were compared against Table 7: 56 of 56 matched. All 24 age and sentence averages were compared against the female average in Table 2 and the total-under-custody female average in the minimum and maximum sentence tables: 24 of 24 matched. No research values were changed.

| Year | Female total | One or more living children | Average age | Average minimum sentence (months) | Average maximum sentence (months) | Printed pages: children / age / min / max |
|---|---:|---:|---:|---:|---:|---|
| 2014 | 2413 | 1683 | 37.7 | 74.7 | 99.1 | 9 / 4 / 13 / 15 |
| 2015 | 2389 | 1711 | 37.6 | 73.2 | 97.4 | 9 / 4 / 13 / 15 |
| 2016 | 2443 | 1737 | 37.3 | 70.8 | 94.5 | 9 / 4 / 13 / 15 |
| 2017 | 2354 | 1699 | 37.7 | 73.4 | 97.2 | 9 / 4 / 13 / 15 |
| 2018 | 2354 | 1710 | 37.9 | 74.5 | 97.4 | 9 / 4 / 13 / 15 |
| 2019 | 2189 | 1548 | 38.0 | 77.6 | 99.4 | 11 / 4 / 17 / 19 |
| 2020 | 1989 | 1394 | 38.0 | 81.1 | 102.6 | 11 / 4 / 17 / 19 |
| 2021 | 1315 | 920 | 38.9 | 102.9 | 125.0 | 11 / 4 / 17 / 19 |

See [source inventory](source-inventory.md) for direct annual report links. Counts refer to January 1 custody snapshots and living children reported at admission. Age and sentence averages refer to the entire female under-custody population, not a separately identified mother-only subgroup. The reports include incarcerated parolees/releasees in the total under custody. Count identities and both percentage calculations were checked in the prior audit.

## Technical validation

- [Browser acceptance run 50109091284](https://github.com/Roo100/Roo100.github.io/actions/runs/50109091284) succeeded for review head `667b7c7af03fb3e92933c830c8d46c9b586d46a6`. The test exercises two viewport sizes, trend selector, 2014 and 2021 counts, CSV download, documentation HTTP responses and the featured homepage link on a local HTTP server.
- [PR #7](https://github.com/Roo100/Roo100.github.io/pull/7) merged December 18, 2026. [Pages run 50314475122](https://github.com/Roo100/Roo100.github.io/actions/runs/50314475122) succeeded for merge commit `8192bfd4d1d0249600d3618774308af3accca75c`.
- Independent anonymous production-browser audit [run 50395267109](https://github.com/Roo100/Roo100.github.io/actions/runs/50395267109) passed on December 18, 2026. Chromium loaded the deployed homepage and 15 project endpoints at desktop (1440 × 900) and mobile (390 × 844) viewports: 32 HTTP 200 page checks, zero uncaught page errors and zero test failures. The featured homepage link, eight trend points, 2021 mother count of 920 and CSV download were confirmed at both sizes. This is a page-load smoke test for the other projects, not exhaustive interaction or dependent ArcGIS layer validation.

## Remaining geography and scope checks

2021 facility classifications from prior audit: Albion medium, Bedford Hills maximum, Taconic medium. Census geometry extraction and validation remain pending; facility geographic record links remain to be consolidated. Long-format ArcGIS item identifier not recorded; both CSV items were previously recorded as private, and no sharing settings were changed. Post-2021 reports require separate methodology review. No new observations or geographic data were introduced.

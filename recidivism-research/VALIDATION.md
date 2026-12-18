# NYS DOCCS Recidivism Dashboard — internal validation

Audit date: December 18, 2026. Source: existing embedded DATA object in nys-doccs-recidivism-dashboard.html on main (8192bfd4d1d0249600d3618774308af3accca75c).

## Results

5,080 internal arithmetic and aggregation checks performed; 5,005 passed. The 75 differences are five county subtotal fields for each of 14 release cohorts and the combined cohort. All tested stored rates agree with their embedded numerators and denominators to two decimal places; annual, age, gender and return-status aggregation checks pass.

Combined statewide counts: 299,079 release records; 111,945 returned; 187,134 not returned; 86,533 parole violation returns; 25,412 new felony returns; 37.43% returned. County tables contain 61 named counties in each cohort. St. Lawrence County is absent. Combined county subtotal: 297,541 release records; 111,392 returned; 186,149 not returned; 86,138 parole returns; 25,254 felony returns. Differences: 1,538; 553; 985; 395; 158 respectively.

| Cohort | Release records difference | Returns difference |
|---|---:|---:|
| 2008 | 87 | 30 |
| 2009 | 87 | 37 |
| 2010 | 87 | 36 |
| 2011 | 92 | 36 |
| 2012 | 92 | 39 |
| 2013 | 118 | 35 |
| 2014 | 113 | 47 |
| 2015 | 113 | 38 |
| 2016 | 130 | 60 |
| 2017 | 137 | 46 |
| 2018 | 146 | 50 |
| 2019 | 119 | 36 |
| 2020 | 127 | 41 |
| 2021 | 90 | 22 |
| All | 1538 | 553 |

## Outstanding source reconciliation

Compare against [NYS DOCCS Recidivism: Beginning 2008](https://data.ny.gov/d/y7pw-wrny), preserving the original cohort cutoff and recording extraction date. Determine whether the county gap arises from St. Lawrence County, unknown/noncounty categories, filtering, geographic joins or other processing. Do not allocate the residual to any county without source evidence. Internal arithmetic agreement does not establish independent source accuracy. County of indictment is not facility of incarceration. Release records are not necessarily unique individuals.

No original research values, geographic data, or permissions were modified.

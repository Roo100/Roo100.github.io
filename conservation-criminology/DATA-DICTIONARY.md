# Research Data Dictionary

December 2026 research edition

The following analytical variables document the measures used in the research. They are standardized documentation names, including variables calculated through Arcade expressions.

| Variable | Definition | Unit |
|---|---|---|
| province_id | Provincial geographic identifier | Text |
| province_name | Province name | Text |
| reference_year | Year represented by an observation | Integer |
| poaching_count | Reported number of rhinos poached within a reporting category | Rhinos |
| national_poaching_count | National reported losses, including SANParks | Rhinos |
| absolute_change | Later count minus earlier count | Rhinos |
| percentage_change | Absolute change divided by earlier count, multiplied by 100 | Percent |
| national_share | Provincial reported count divided by national total, multiplied by 100 | Percent |
| unemployment_lu1 | Unemployed persons as a share of the labour force, Q4 2025 | Percent |
| unemployment_lu3 | Unemployed persons and potential labour force as a share of the extended labour force, Q4 2025 | Percent |
| poverty_lbpl | Population living below the lower-bound poverty line, 2023 | Percent |
| population_estimate | Population estimate supplied by the boundary dataset | Persons |
| area_km2 | Geographic area, subject to source-unit verification | Square kilometres |
| population_density | Population estimate divided by geographic area | Persons per square kilometre |
| agricultural_ownership_share | Share of individually owned farms and agricultural holdings by area, 2015 | Percent |
| country_name | Standardized country name | Text |
| country_role | Documented role within the selected international market analysis | Category |
| seizures_in | Recorded seizures within the country, as classified in CITES Table 11 | Seizures |
| equivalent_horns | Estimated equivalent number of whole horns | Horn equivalents |
| seizure_weight_kg | Reported or estimated seized weight | Kilograms |
| annual_average_seizures | Recorded seizures divided by years in the reporting period (7 or 3) | Seizures per year |

## Missing observations

A reported zero is retained as zero. An unavailable or unidentified observation remains missing.

Percentage change is undefined when the earlier count is zero. Missing population estimates and invalid area values do not produce population density estimates.

Country-level observations grouped under the source's historical Other category are not allocated to individual countries.

## Source attributes

The saved provincial ArcGIS configurations reference the fields ID, NAME, TOTPOP_CY and AREA. The international configuration references COUNTRY.

Analytical variable names in this dictionary do not imply that these variables already exist as physical fields in the underlying hosted feature layers.

See the [methodology](DATA-METHODS.md) and [source inventory](source-inventory.md) for reporting categories and reference periods.

# Jua Afya Yangu: conditions dataset (210)

Files
- diseases.json: all 210 conditions (this is the data)
- categories.json: category keys with Swahili and English labels
- build.mjs: merges part1-5.json, applies defaults, validates. Run `node build.mjs`.
- schema.additions.prisma, seed-conditions.ts, conditions.route.ts: DRAFTS, not tested (see below)

Age tags: NB newborn (0-28 days), U5 under 5, SCH 5-12, TEEN 13-17, AD 18-59, EL 60+, ALL.
Zones: ALL, LAKE, COAST, URBAN, ASAL, HIGHLAND, WESTERN_HIGHLAND, RIFT.

Read before using
1. Source coverage. Entries 1-146 carry the PDF's transmission, prone-areas-and-why and clinical notes,
   rewritten in lay Kenyan Swahili. For #147-192 the PDF text I received had no prone-areas column, so
   whereSw is null. For #193-210 (pregnant women) the PDF text listed the heading but none of the 18
   conditions. I added 18 standard conditions, marked provenance=ADDED_NOT_IN_PDF_TEXT. Replace them
   with the PDF's own list if you have it.
2. Age tags, sex focus, zones and the 'urgent' flag are my own classification from the PDF text,
   not stated in the PDF. Treat as drafts.
3. Every row has needsClinicianReview=true. A Kenyan clinician must review all Swahili before launch.
   No drug doses are included on purpose.
4. The Prisma schema, seed and route are written without seeing your existing backend, and nothing
   here has been run against Postgres.

# Academic Contribution Registry - MongoDB

CS3200 Project 2 - Neel Vinay, Krishna Raheja

## Overview

This is our Project 2 for CS3200, where we took our relational database from Project 1 (SQLite) and converted it into a document-based database using MongoDB. The idea is the same - an Academic Contribution Registry that tracks researchers, their publications, and the roles they played in each one - but the data model is restructured to take advantage of MongoDB's embedded document approach.

The full business requirements and UML conceptual model are reused from Project 1 and can be found in `docs/`.


## Demo video of application

See [youtube-video.md](youtube-video.md) for the demo video link.



## How We Designed the Collections

We went with 3 collections. The main one is `publications`, which acts as the root document. Since contributions, topics, and audit records all "belong to" a publication (they can't exist without one), we embedded them directly as arrays inside each publication document. This way we don't need junction tables like we did in SQL.

Researchers and roles are kept as their own collections because they exist independently - a researcher has a profile regardless of whether they've contributed to anything yet, and roles are shared across all publications.

| Collection | Count | What it holds |
|------------|-------|---------------|
| `publications` | 20 | Publications with embedded topics, contributions, and audits |
| `researchers` | 15 | Researcher profiles (name, email, institution, etc.) |
| `roles` | 8 | Contribution roles like Lead Author, Data Curator, etc. |

We denormalized some fields (like putting the researcher's name directly in the contribution subdocument) so that we wouldn't need to do lookups for common queries. The tradeoff is that if a researcher changes their name, we'd have to update it in multiple places - but for this use case that's rare enough that it's fine.

More detail on the schema and our design reasoning is in `docs/collection_definitions.json`.

## Diagrams

- UML Class Diagram: `docs/UML_class.png` (from Project 1)
- MongoDB ERD: `docs/ERD_MongoDB.png`
- LucidChart link: `docs/lucidchart_link.md`

## How to Set Up the Database

You'll need MongoDB installed and running. We used MongoDB 7+ with `mongosh` and `mongoimport`.

Clone and import:

```bash
git clone https://github.com/NeelVinay/cs3200project2.git
cd cs3200project2

mongoimport --db academic_registry --collection roles --file data/roles.json --jsonArray
mongoimport --db academic_registry --collection researchers --file data/researchers.json --jsonArray
mongoimport --db academic_registry --collection publications --file data/publications.json --jsonArray
```

To verify the import worked:

```bash
mongosh academic_registry --eval "
  print('Roles:', db.roles.countDocuments());
  print('Researchers:', db.researchers.countDocuments());
  print('Publications:', db.publications.countDocuments());
"
```

Should show 8 roles, 15 researchers, 20 publications.

If you need to start over, drop the database and reimport:

```bash
mongosh academic_registry --eval "db.dropDatabase()"
```

## Queries

We wrote 5 queries that demonstrate different MongoDB features in `queries/`.

| Query | What it does | MongoDB feature used |
|-------|-------------|---------------------|
| q1.js | Shows how many publications each researcher contributed to | Aggregation ($unwind, $group, $sort) |
| q2.js | Finds published journals OR under-review papers from 2025+ | Complex search ($or with $and) |
| q3.js | Counts publications for a specific researcher (Avery Chen) | countDocuments |
| q4.js | Flips a contribution status from Pending to Verified | updateOne with positional $ operator |
| q5.js | Ranks topics by how often they show up across publications | Aggregation ($unwind, $group, $slice) |

## Tools Used

- MongoDB - Document-based NoSQL database management system
- MongoDB Query Language (MQL) - Data definition and query language
- Lucidchart - Conceptual and logical data modeling (diagrams referenced in documentation)
- AI Disclosure: Claude Sonnet 4.6 - Used for populating collections with realistic test data

## Files

```
data/           Seed data JSON files for mongoimport
queries/        The 5 MongoDB query scripts
docs/           Requirements PDF, UML diagram, ERD, collection definitions
```

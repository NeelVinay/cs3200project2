// Q1 - How many publications has each researcher contributed to?
// Uses the aggregation pipeline to unwind contributions and group by researcher

db.publications.aggregate([
  { $unwind: "$contributions" },
  { $group: {
      _id: "$contributions.researcher_id",
      researcher_name: { $first: "$contributions.researcher_name" },
      total_contributions: { $sum: 1 },
      publications: { $addToSet: "$title" }
  }},
  { $project: { _id: 0, researcher_name: 1, total_contributions: 1, publications: 1 }},
  { $sort: { total_contributions: -1 } }
]);

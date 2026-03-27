// Q5 - Which topics show up the most across all publications?
// Unwinds topics, groups by name, counts how many pubs each topic appears in

db.publications.aggregate([
  { $unwind: "$topics" },
  { $group: {
      _id: "$topics.topic_name",
      category: { $first: "$topics.topic_category" },
      publication_count: { $sum: 1 },
      sample_titles: { $push: "$title" }
  }},
  { $sort: { publication_count: -1 } },
  { $project: {
      _id: 0,
      topic_name: "$_id",
      category: 1,
      publication_count: 1,
      sample_titles: { $slice: ["$sample_titles", 3] }
  }}
]);

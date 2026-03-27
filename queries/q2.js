// Q2 - Find published journals OR papers under review from 2025 onward
// Uses $or with nested $and for a complex search

db.publications.find(
  {
    $or: [
      { $and: [{ publication_type: "Journal" }, { status: "Published" }] },
      { $and: [{ status: "Under Review" }, { publication_year: { $gte: 2025 } }] }
    ]
  },
  { title: 1, publication_year: 1, publication_type: 1, status: 1 }
).sort({ publication_year: -1 });

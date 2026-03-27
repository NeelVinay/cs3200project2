// Q3 - Count how many publications Avery Chen contributed to
// Uses countDocuments with dot notation to search inside the embedded array

var count = db.publications.countDocuments({
  "contributions.researcher_name": "Avery Chen"
});

print("Avery Chen has contributed to " + count + " publication(s).");

// also show which ones
print("\nPublications:");
db.publications.find(
  { "contributions.researcher_name": "Avery Chen" },
  { title: 1, _id: 0 }
).forEach(function(doc) {
  print("  - " + doc.title);
});

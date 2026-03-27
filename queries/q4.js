// Q4 - Flip a contribution's verification status from Pending to Verified
// Uses updateOne with the positional $ operator to target a specific array element

// before
print("=== BEFORE ===");
var before = db.publications.findOne(
  { "digital_object_identifier": "10.1000/eaih.2026.002" },
  { title: 1, "contributions.researcher_name": 1, "contributions.verification_status": 1 }
);
printjson(before);

// do the update
var result = db.publications.updateOne(
  {
    "digital_object_identifier": "10.1000/eaih.2026.002",
    "contributions.researcher_name": "Riley Patel",
    "contributions.verification_status": "Pending"
  },
  { $set: { "contributions.$.verification_status": "Verified" } }
);

print("\nMatched: " + result.matchedCount + ", Modified: " + result.modifiedCount);

// after
print("\n=== AFTER ===");
var after = db.publications.findOne(
  { "digital_object_identifier": "10.1000/eaih.2026.002" },
  { title: 1, "contributions.researcher_name": 1, "contributions.verification_status": 1 }
);
printjson(after);

use("studentDB");
db.createCollection("students");
db.students.insertMany([
  { name: "Arun", rollNo: 101, department: "CSE", marks: 85 },
  { name: "Selva", rollNo: 102, department: "IT", marks: 90 },
  { name: "Naveen", rollNo: 103, department: "CSE", marks: 70 },
  { name: "Thiru", rollNo: 104, department: "ECE", marks: 88 },
  { name: "Saifullah", rollNo: 105, department: "IT", marks: 95 }
]);
db.students.find().pretty();
db.students.updateOne(
  { rollNo: 103 },
  { $set: { marks: 75 } }
);
db.students.deleteOne({ rollNo: 104 });
db.students.find().pretty();
db.students.aggregate([
  { $group: { _id: "$department", avgMarks: { $avg: "$marks" } } }
]);
db.students.aggregate([
  { $group: { _id: "$department", totalStudents: { $sum: 1 } } }
]);
db.students.aggregate([
  { $group: { _id: "$department", maxMarks: { $max: "$marks" } } }
]);

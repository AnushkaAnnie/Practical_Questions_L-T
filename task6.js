// Task 6: Iterate Over Records
let patients = [
  { name: "John Doe",   age: 45, disease: "Diabetes",  room: 101 },
  { name: "Alice Smith",age: 30, disease: "Fracture",  room: 102 },
  { name: "Ravi Kumar", age: 60, disease: "Hypertension", room: 103 },
  { name: "Meena Iyer", age: 25, disease: "Migraine",  room: 104 },
];
 
for (let i = 0; i < patients.length; i++) {
  console.log(`Patient ${i + 1}:`, patients[i]);
}

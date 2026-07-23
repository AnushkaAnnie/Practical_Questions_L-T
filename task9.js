// Task 9: Remove & Sort
let patients = [
  { name: "John Doe",   age: 45 },
  { name: "Alice Smith",age: 30 },
  { name: "Ravi Kumar", age: 60 },
  { name: "Meena Iyer", age: 25 },
];
 
// Remove the first patient using shift()
let removedPatient = patients.shift();
console.log("Removed Patient:", removedPatient);
 
// Sort remaining patients by age (ascending)
patients.sort((a, b) => a.age - b.age);
console.log("Patients sorted by age:", patients);

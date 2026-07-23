// Task 8: Add & Find
let patients = [
  { name: "John Doe",   age: 45 },
  { name: "Alice Smith",age: 30 },
  { name: "Ravi Kumar", age: 60 },
  { name: "Meena Iyer", age: 25 },
];
 
// Add a new patient using push()
patients.push({ name: "Suresh Rao", age: 70 });
 
// Find the patient with the highest age
let oldestPatient = patients[0];
for (let i = 1; i < patients.length; i++) {
  if (patients[i].age > oldestPatient.age) {
    oldestPatient = patients[i];
  }
}
 
console.log("Updated Patients List:", patients);
console.log("Oldest Patient:", oldestPatient);

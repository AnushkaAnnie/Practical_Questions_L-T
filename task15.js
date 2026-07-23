// Task 15: Apply a Math Method
let ages = [45, 30, 60, 25, 70];
 
// Find the highest age using Math.max()
let highestAge = Math.max(...ages);
console.log("Highest Age among patients:", highestAge);
 
// Find the average age and round it using Math.round()
let averageAge = ages.reduce((sum, age) => sum + age, 0) / ages.length;
console.log("Average Age (rounded):", Math.round(averageAge));

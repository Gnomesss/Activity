const sectionA = ["Anna", "Brian", "Charlie"];
const sectionB = ["Diana", "Ethan"];

const allStudent = [...sectionA, ...sectionB, "Faith"]
console.log("All Students: ",allStudent);

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2020,
  owner: {
    name: "Alex",
    age: 30,
  },
}
const {brand, model, year, } = car;
const {name, age} = car.owner
console.log("Car: ", brand, model, `(${year})`);
console.log("Owner: ", `${name},`, "Age: ", age )

const grades = [75, 80, 90];
const updatedGrades = grades.map(grade => grade + 5);

console.log("Updated Grades: ", updatedGrades)
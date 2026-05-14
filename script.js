// STEP 2: Array Destructuring

const fruits = ["Apple", "Banana", "Mango", "Orange"];

const [firstFruit, secondFruit] = fruits;

console.log(firstFruit);
console.log(secondFruit);

const [,, thirdFruit] = fruits;

console.log(thirdFruit);


// STEP 3: Object Destructuring

const student = {
  name: "John",
  age: 22,
  course: "Computer Science"
};

const { name, age, course } = student;

console.log(name);
console.log(age);
console.log(course);


// STEP 4: Advanced Destructuring

const employee = {
  empName: "Sarah",
  department: {
    deptName: "IT",
    location: "New York"
  }
};

const {
  empName,
  department: { deptName, location: officeLocation }
} = employee;

console.log(empName);
console.log(deptName);
console.log(officeLocation);

// Default values
const settings = {
  theme: "dark"
};

const { theme, language = "English" } = settings;

console.log(theme);
console.log(language);

// Variable renaming
const user = {
  username: "alex123"
};

const { username: userName } = user;

console.log(userName);
// STEP 5: Destructuring in Functions

function displayUser({ name, age }) {
  console.log(`Name: ${name}`);
  console.log(`Age: ${age}`);
}

const person = {
  name: "Emma",
  age: 25
};

displayUser(person);

function printCoordinates([x, y]) {
  console.log(`X Coordinate: ${x}`);
  console.log(`Y Coordinate: ${y}`);
}

printCoordinates([10, 20]);
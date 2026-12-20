// =====================================
// WEEK 3 - JAVASCRIPT ESSENTIALS
// =====================================


// Exercise 1: Arrow Functions

console.log("EXERCISE 1: ARROW FUNCTIONS");

const add = (a, b) => a + b;
const multiply = (a, b) => a * b;

console.log("Addition:", add(10, 20));
console.log("Multiplication:", multiply(5, 4));


// Exercise 2: Template Literals

console.log("EXERCISE 2: TEMPLATE LITERALS");

const name = "Bhavadharani";
const age = 20;

console.log(`My name is ${name}`);
console.log(`My age is ${age}`);


// Exercise 3: Destructuring

console.log("EXERCISE 3: DESTRUCTURING");

const student = {
    name: "Bhavadharani",
    department: "AI & DS",
    year: 3
};

const { name: studentName, department, year } = student;

console.log(studentName);
console.log(department);
console.log(year);


// Exercise 4: Spread and Rest Operators

console.log("EXERCISE 4: SPREAD AND REST");

const numbers1 = [10, 20, 30];
const numbers2 = [...numbers1, 40, 50];

console.log("Spread:", numbers2);

const calculateSum = (...nums) => {
    return nums.reduce((total, num) => total + num, 0);
};

console.log("Rest Sum:", calculateSum(10, 20, 30, 40));


// Exercise 5: Array map()

console.log("EXERCISE 5: MAP METHOD");

const numbers = [1, 2, 3, 4, 5];

const squares = numbers.map(num => num * num);

console.log("Squares:", squares);


// Exercise 6: Array filter()

console.log("EXERCISE 6: FILTER METHOD");

const values = [10, 15, 20, 25, 30, 35];

const evenNumbers = values.filter(num => num % 2 === 0);

console.log("Even Numbers:", evenNumbers);


// Exercise 7: Array reduce()

console.log("EXERCISE 7: REDUCE METHOD");

const prices = [100, 200, 300, 400];

const total = prices.reduce((sum, price) => sum + price, 0);

console.log("Total Price:", total);


// Exercise 8: Array find()

console.log("EXERCISE 8: FIND METHOD");

const marks = [35, 45, 60, 75, 90];

const firstHighMark = marks.find(mark => mark > 70);

console.log("First mark above 70:", firstHighMark);


// Exercise 9: Array sort()

console.log("EXERCISE 9: SORT METHOD");

const scores = [45, 12, 89, 34, 67];

const sortedScores = [...scores].sort((a, b) => a - b);

console.log("Sorted Scores:", sortedScores);


// Exercise 10: forEach()

console.log("EXERCISE 10: FOREACH METHOD");

const fruits = ["Apple", "Banana", "Mango", "Orange"];

fruits.forEach(fruit => {
    console.log(fruit);
});


// Exercise 11: Closures

console.log("EXERCISE 11: CLOSURES");

function outerFunction() {

    let message = "Hello JavaScript";

    function innerFunction() {
        console.log(message);
    }

    return innerFunction;
}

const displayMessage = outerFunction();

displayMessage();


// Exercise 12: Counter Using Closures

console.log("EXERCISE 12: COUNTER USING CLOSURES");

function createCounter() {

    let count = 0;

    return function() {
        count++;
        console.log("Counter:", count);
    };

}

const counter = createCounter();

counter();
counter();
counter();


// =====================================
// END OF WEEK 3 TASK
// =====================================

console.log("ALL 12 EXERCISES COMPLETED!");
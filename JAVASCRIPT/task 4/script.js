console.log("========== STUDENT INFORMATION MANAGEMENT ==========");


// 1. JAVASCRIPT INTRODUCTION & TOKENS

console.log("\n1. JAVASCRIPT TOKENS");

// Identifiers
let studentName = "Uday Sai Kumar";
let studentAge = 21;

// Keywords: let, const, var, function
// Literals: "Uday Sai Kumar", 21, true
// Operators: +, -, *, /, =, ===
// Separators: ; , . ( ) { } [ ]

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);
console.log("Age next year:", studentAge + 1);


// 2. VARIABLES: VAR, LET AND CONST

console.log("\n2. VARIABLES");

// VAR: Can be redeclared and reassigned
var department = "Information Technology";
var department = "Computer Science";

department = "Information Technology";

console.log("VAR Department:", department);

// LET: Can be reassigned but cannot be redeclared
let semester = 7;
semester = 8;

console.log("LET Semester:", semester);

// CONST: Cannot be reassigned or redeclared
const studentId = "STU2026-001";

console.log("CONST Student ID:", studentId);

// Const object properties can be modified
const student = {
    name: "Uday Sai Kumar",
    course: "B.Tech"
};

student.course = "B.Tech IT";

console.log("Updated Student Object:", student);


// 3. HOISTING

console.log("\n3. HOISTING");

// VAR HOISTING
console.log("Before declaration:", hoistedVar);

var hoistedVar = "JavaScript";

console.log("After declaration:", hoistedVar);


// LET HOISTING
// let is hoisted but cannot be accessed before initialization.
// Uncomment the next line to see ReferenceError.

// console.log(hoistedLet);

let hoistedLet = "LET Initialized";

console.log("LET after declaration:", hoistedLet);


// CONST HOISTING
// const is also in the Temporal Dead Zone before initialization.
// Uncomment the next line to see ReferenceError.

// console.log(hoistedConst);

const hoistedConst = "CONST Initialized";

console.log("CONST after declaration:", hoistedConst);


// 4. DATA TYPES

console.log("\n4. JAVASCRIPT DATA TYPES");

let numberValue = 100;
let stringValue = "Student Information";
let booleanValue = true;
let undefinedValue;
let nullValue = null;
let bigIntValue = 12345678901234567890n;
let symbolValue = Symbol("Student");
let objectValue = {
    name: "Uday",
    age: 21
};

console.log("Number:", numberValue, typeof numberValue);
console.log("String:", stringValue, typeof stringValue);
console.log("Boolean:", booleanValue, typeof booleanValue);
console.log("Undefined:", undefinedValue, typeof undefinedValue);
console.log("Null:", nullValue, typeof nullValue);
console.log("BigInt:", bigIntValue, typeof bigIntValue);
console.log("Symbol:", symbolValue, typeof symbolValue);
console.log("Object:", objectValue, typeof objectValue);

// Special case
console.log("typeof null:", typeof null);


// 5. ARRAYS

console.log("\n5. ARRAY BUILT-IN FUNCTIONS");

let students = [
    "Uday",
    "Rahul",
    "Priya",
    "Anjali",
    "Kiran",
    "Sneha",
    "Arjun",
    "Divya",
    "Ravi",
    "Meena"
];

console.log("Original Array:", students);


// 1. PUSH()
let pushArray = [...students];
pushArray.push("Karthik");

console.log("1. PUSH:", pushArray);


// 2. POP()
let popArray = [...students];
popArray.pop();

console.log("2. POP:", popArray);


// 3. SHIFT()
let shiftArray = [...students];
shiftArray.shift();

console.log("3. SHIFT:", shiftArray);


// 4. UNSHIFT()
let unshiftArray = [...students];
unshiftArray.unshift("Suresh");

console.log("4. UNSHIFT:", unshiftArray);


// 5. SLICE()
let sliceArray = students.slice(2, 6);

console.log("5. SLICE:", sliceArray);


// 6. SPLICE()
let spliceArray = [...students];
spliceArray.splice(2, 2, "Naveen", "Pooja");

console.log("6. SPLICE:", spliceArray);


// 7. INDEXOF()
console.log("7. INDEXOF:", students.indexOf("Priya"));


// 8. INCLUDES()
console.log("8. INCLUDES:", students.includes("Rahul"));


// 9. JOIN()
console.log("9. JOIN:", students.join(" | "));


// 10. CONCAT()
let newStudents = ["Tarun", "Harika"];
let combinedArray = students.concat(newStudents);

console.log("10. CONCAT:", combinedArray);


// 11. REVERSE()
let reverseArray = [...students];
reverseArray.reverse();

console.log("11. REVERSE:", reverseArray);


// 12. SORT()
let sortArray = [...students];
sortArray.sort();

console.log("12. SORT:", sortArray);


// 13. FOREACH()
console.log("13. FOREACH:");

students.forEach(function(name, index) {
    console.log(index + 1, name);
});


// 14. MAP()
let mapArray = students.map(function(name) {
    return name.toUpperCase();
});

console.log("14. MAP:", mapArray);


// 15. FILTER()
let filterArray = students.filter(function(name) {
    return name.length > 4;
});

console.log("15. FILTER:", filterArray);


// 16. FIND()
let findStudent = students.find(function(name) {
    return name.startsWith("A");
});

console.log("16. FIND:", findStudent);


// 17. Demonstrating array length
console.log("17. ARRAY LENGTH:", students.length);


// 18. Demonstrating Array.isArray()
console.log("18. IS ARRAY:", Array.isArray(students));


// 6. DISPLAY STUDENT INFORMATION IN HTML

console.log("\n6. STUDENT INFORMATION");

const studentDetails = document.getElementById("studentDetails");

if (studentDetails) {
    studentDetails.innerHTML = `
        <div class="student-card">
            <strong>Name</strong>
            <span>${studentName}</span>
        </div>

        <div class="student-card">
            <strong>Student ID</strong>
            <span>${studentId}</span>
        </div>

        <div class="student-card">
            <strong>Department</strong>
            <span>${department}</span>
        </div>

        <div class="student-card">
            <strong>Semester</strong>
            <span>${semester}</span>
        </div>

        <div class="student-card">
            <strong>Age</strong>
            <span>${studentAge}</span>
        </div>
    `;
}

console.log("Student Information Displayed Successfully!");
console.log("========== PROGRAM COMPLETED ==========");

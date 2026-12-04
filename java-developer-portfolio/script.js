// Personal information
let firstName = "Armand Boy";
let lastName = "Crispo";
let jobTitle = "Java Backend Developer";
let experienceLevel = "Entry-Level";
let education = "Bachelor's Degree in Mechanical Engineering";

// Display information
console.log("Name: " + firstName + " " + lastName);
console.log("Target Role: " + jobTitle);
console.log("Experience: " + experienceLevel);
console.log("Education: " + education);

function greet() {
    console.log("Hello, " + firstName + "!");
    console.log("Welcome to your portfolio!");
}

greet();

function greetVisitor(name) {
    console.log("Hello, " + name + "!");
}

greetVisitor("Armand");
greetVisitor("Alex");

function calculateArea(length, width) {
    return length * width;
}

let area = calculateArea(10, 5);

console.log("Area: " + area);
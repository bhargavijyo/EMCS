// TASK 1 : EMPLOYEE REGISTRATION

let empName = "Bhargavi";
const empId = "EMP101";
let department = "Development";
let salary = 50000;
let isPermanent = true;

console.log("Employee Details");
console.log(`Name       : ${empName}`);
console.log(`ID         : ${empId}`);
console.log(`Department : ${department}`);
console.log(`Salary     : ${salary}`);
console.log(`Permanent  : ${isPermanent}`);


// TASK 2 : EMPLOYEE SKILLS

let skills = ["HTML", "CSS", "JavaScript", "React", "Git", "Node.js"];

console.log("\nEmployee Skills");
console.log("First Skill :", skills[0]);
console.log("Third Skill :", skills[2]);
console.log("Last Skill  :", skills[skills.length - 1]);
console.log("Total Skills:", skills.length);


// TASK 3 : COMPANY OBJECT

let company = {
    companyName: "Stackly IT",
    location: "Coimbatore",
    employees: 250,
    technologies: ["HTML", "CSS", "JavaScript", "React", "Node.js"]
};

console.log("\nCompany Details");
console.log("Company Name      :", company.companyName);
console.log("Location          :", company.location);
console.log("Second Technology :", company.technologies);
console.log("Total Technologies:", company.technologies.length);


// TASK 4 : SALARY CALCULATOR

let basicSalary = 30000;
let bonus = 5000;
let totalSalary = basicSalary + bonus;
let tax = totalSalary * 0.10;
let finalSalary = totalSalary - tax;

console.log("\nSalary Calculator");
console.log("Basic Salary :", basicSalary);
console.log("Bonus        :", bonus);
console.log("Total Salary :", totalSalary);
console.log("Tax (10%)    :", tax);
console.log("Final Salary :", finalSalary);


// TASK 5 : ATTENDANCE CHECKER

let attendance = 92;
let examStatus = attendance >= 75 ? "Eligible for Exam" : "Not Eligible";

console.log("\nAttendance Status");
console.log(examStatus);


// TASK 6 : LOGIN VERIFICATION

let username = "admin";
let password = "12345";

if (username === "admin" && password === "12345") {
    console.log("\nLogin Successful");
} else {
    console.log("\nInvalid Credentials");
}


// TASK 7 : PRODUCT BILLING

let productName = "Laptop";
let productPrice = 45000;
let quantity = 2;
let totalBill = productPrice * quantity;

console.log("\nProduct Billing");
console.log("Product  :", productName);
console.log("Price    :", productPrice);
console.log("Quantity :", quantity);
console.log("Total    :", totalBill);


// TASK 8 : INCREMENT & DECREMENT

let visitors = 100;

console.log("\nIncrement & Decrement");
console.log("Original Value :", visitors);
console.log("Pre Increment :", ++visitors);// First increments then prints
console.log("Post Increment :", visitors++);// Prints then increments
console.log("Current Value :", visitors);
console.log("Pre Decrement :", --visitors);// First decrements then prints
console.log("Post Decrement :", visitors--);// Prints then decrements
console.log("Final Value :", visitors);


// TASK 9 : COMPARISON CHECKER

console.log("\nComparison Checker");
console.log(10 == "10"); // true
console.log(10 === "10");// false
console.log(20 != "20");// false
console.log(20 !== "20");// true
console.log(5 < 10);// true
console.log(15 >= 20);// false
console.log(100 <= 100);// true


// TASK 10 : USER INTERACTION

let userName = prompt("Enter Employee Name");
let userAge = prompt("Enter Employee Age");
let joinCompany = confirm("Do you want to join our company?");
if (joinCompany) {

    alert(`Welcome ${userName}`);

} else {

    alert("Thank You");

}


// MINI EMPLOYEE PORTAL

let employee = {
    name: "Bhargavi",
    id: "EMP101",
    department: "Development",
    experience: 3
};

let empSkills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Git",
    "Node.js"
];

let attendancePercentage = 92;
let attendanceResult = attendancePercentage >= 75 ? "Eligible" : "Not Eligible";

let loginResult =(username === "admin" && password === "12345") ? "Success" : "Failed";

console.log("==============================");
console.log("    EMPLOYEE PORTAL    ");
console.log("==============================");

console.log(`Employee Name : ${employee.name}`);
console.log(`Employee ID   : ${employee.id}`);
console.log(`Department    : ${employee.department}`);
console.log(`Experience    : ${employee.experience} Years`);

console.log("Basic Salary :", basicSalary);
console.log("Bonus        :", bonus);
console.log("Final Salary :", finalSalary);

console.log(`Skills        : ${empSkills.join(", ")}`);
console.log(`Attendance    : ${attendancePercentage}%`);
console.log(`Exam Status   : ${attendanceResult}`);

console.log(`Login Status  : ${loginResult}`);

console.log(`Company       : ${company.companyName}`);
console.log(`Location      : ${company.location}`);

console.log("==============================");
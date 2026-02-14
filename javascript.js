let sub1= Number(prompt("Enter your Tamil mark :"));
let sub2= Number(prompt("Enter your English mark :"));
let sub3= Number(prompt("Enter your Maths mark :"));
let sub4= Number(prompt("Enter your Science mark :"));
let sub5= Number(prompt("Enter your Social mark :"));

let total = sub1+sub2+sub3+sub4+sub5;
let average = (total/500)*100;

let grade;

if (average >= 90) {
    grade = "A+";
} 
else if (average >= 80) {
    grade = "A";
} 
else if (average >= 70) {
    grade = "B";
} 
else if (average >= 60) {
    grade = "C";
} 
else if (average >= 50) {
    grade = "D";
} 
else {
    grade = "F";
}

alert("Your Grade is: " + grade);

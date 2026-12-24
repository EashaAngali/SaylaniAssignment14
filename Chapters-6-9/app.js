//Q1
var a = 10;
document.write("<h2>Q1 - Result</h2>");
document.write("The value of a is: " + a + "<br><br>");
document.write("The value of ++a is: " + (++a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a++ is: " + (a++) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of --a is: " + (--a) + "<br>");
document.write("Now the value of a is: " + a + "<br><br>");
document.write("The value of a-- is: " + (a--) + "<br>");
document.write("Now the value of a is: " + a);
//Q2
var a = 2, b = 1;
var result = --a - --b + ++b + b--;
document.write("<h2>Q2 - Expression Result</h2>");
document.write("--a = 1<br>");
document.write("--a - --b = 1 - 0 = 1<br>");
document.write("--a - --b + ++b = 1 + 1 = 2<br>");
document.write("--a - --b + ++b + b-- = 2 + 1 = 3<br><br>");
document.write("a is " + a + "<br>");
document.write("b is " + b + "<br>");
document.write("result is " + result);
//Q3
var userName = prompt("Enter your name:");
alert("Hello, " + userName + "!");
//Q5
var tableNumber = prompt("Enter a number for the multiplication table:", "5");
if (tableNumber === "") {
    tableNumber = "5";
}
if (tableNumber === null) {
    tableNumber = "5";
}
tableNumber = tableNumber * 1;

document.write("<h2>Q5 - Table of " + tableNumber + "</h2>");
document.write(tableNumber + " x 1 = " + (tableNumber * 1) + "<br>");
document.write(tableNumber + " x 2 = " + (tableNumber * 2) + "<br>");
document.write(tableNumber + " x 3 = " + (tableNumber * 3) + "<br>");
document.write(tableNumber + " x 4 = " + (tableNumber * 4) + "<br>");
document.write(tableNumber + " x 5 = " + (tableNumber * 5) + "<br>");
document.write(tableNumber + " x 6 = " + (tableNumber * 6) + "<br>");
document.write(tableNumber + " x 7 = " + (tableNumber * 7) + "<br>");
document.write(tableNumber + " x 8 = " + (tableNumber * 8) + "<br>");
document.write(tableNumber + " x 9 = " + (tableNumber * 9) + "<br>");
document.write(tableNumber + " x 10 = " + (tableNumber * 10) + "<br>");

var subject1 = prompt("Enter first subject:", "English");
var subject2 = prompt("Enter second subject:", "Math");
var subject3 = prompt("Enter third subject:", "Urdu");
var totalMarksPerSubject = 100;
var marks1 = prompt("Enter marks for " + subject1) * 1;
var marks2 = prompt("Enter marks for " + subject2) * 1;
var marks3 = prompt("Enter marks for " + subject3) * 1;
var totalMarks = totalMarksPerSubject * 3;
var totalObtained = marks1 + marks2 + marks3;
var percentage1 = (marks1 / totalMarksPerSubject) * 100;
var percentage2 = (marks2 / totalMarksPerSubject) * 100;
var percentage3 = (marks3 / totalMarksPerSubject) * 100;
var totalPercentage = (totalObtained / totalMarks) * 100;
//Q6
document.write("<h2>Q6 - Marks Sheet</h2>");
document.write("<table border='1' cellpadding='8'>");
document.write("<tr><th>Subject</th><th>Total Marks</th><th>Obtained Marks</th><th>Percentage</th></tr>");
document.write("<tr><td>" + subject1 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks1 + "</td><td>" + percentage1 + "%</td></tr>");
document.write("<tr><td>" + subject2 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks2 + "</td><td>" + percentage2 + "%</td></tr>");
document.write("<tr><td>" + subject3 + "</td><td>" + totalMarksPerSubject + "</td><td>" + marks3 + "</td><td>" + percentage3 + "%</td></tr>");
document.write("<tr><th>Total</th><th>" + totalMarks + "</th><th>" + totalObtained + "</th><th>" + totalPercentage + "%</th></tr>");
document.write("</table>");

var studentName = prompt("Enter student name:");
var studentClass = prompt("Enter class:");
var rollNumber = prompt("Enter roll number:");
var totalSubjects = prompt("Enter number of subjects (1-5):") * 1;
var maximumMarks = prompt("Enter maximum total marks:") * 1;

var obtainedMarks = 0;
var subjectDetails = "";

if (totalSubjects >= 1) {
    var subject1 = prompt("Enter first subject name:");
    var marks1 = prompt("Enter marks of " + subject1) * 1;

    obtainedMarks = obtainedMarks + marks1;
    subjectDetails = subjectDetails + subject1 + ": " + marks1 + "<br>";
}

if (totalSubjects >= 2) {
    var subject2 = prompt("Enter second subject name:");
    var marks2 = prompt("Enter marks of " + subject2) * 1;

    obtainedMarks = obtainedMarks + marks2;
    subjectDetails = subjectDetails + subject2 + ": " + marks2 + "<br>";
}

if (totalSubjects >= 3) {
    var subject3 = prompt("Enter third subject name:");
    var marks3 = prompt("Enter marks of " + subject3) * 1;

    obtainedMarks = obtainedMarks + marks3;
    subjectDetails = subjectDetails + subject3 + ": " + marks3 + "<br>";
}

if (totalSubjects >= 4) {
    var subject4 = prompt("Enter fourth subject name:");
    var marks4 = prompt("Enter marks of " + subject4) * 1;

    obtainedMarks = obtainedMarks + marks4;
    subjectDetails = subjectDetails + subject4 + ": " + marks4 + "<br>";
}

if (totalSubjects >= 5) {
    var subject5 = prompt("Enter fifth subject name:");
    var marks5 = prompt("Enter marks of " + subject5) * 1;

    obtainedMarks = obtainedMarks + marks5;
    subjectDetails = subjectDetails + subject5 + ": " + marks5 + "<br>";
}

var percentage = (obtainedMarks / maximumMarks) * 100;

var result = "Fail";

if (percentage >= 50) {
    result = "Pass";
}

document.write("<h1>Student Report Card</h1>");
document.write("<hr>");

document.write("Student Name: " + studentName + "<br>");
document.write("Class: " + studentClass + "<br>");
document.write("Roll Number: " + rollNumber + "<br>");
document.write("Total Number of Subjects: " + totalSubjects + "<br>");

document.write("<h2>Subject Marks</h2>");
document.write(subjectDetails);

document.write("<hr>");
document.write("Total Marks Obtained: " + obtainedMarks + "<br>");
document.write("Maximum Total Marks: " + maximumMarks + "<br>");
document.write("Percentage: " + percentage + "%<br>");
document.write("Examination Result: " + result);
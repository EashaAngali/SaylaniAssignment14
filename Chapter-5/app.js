//Q1
var num1 = 3;
var num2 = 5;
var sum = num1 + num2;
document.write("<h2>Q1 - Addition</h2>");
document.write("Sum of " + num1 + " and " + num2 + " is " + sum);
//Q2
var subtraction = num1 - num2;
var multiplication = num1 * num2;
var division = num1 / num2;
var modulus = num1 % num2;
document.write("<h2>Q2 - Arithmetic Operations</h2>");
document.write("Subtraction: " + subtraction + "<br>");
document.write("Multiplication: " + multiplication + "<br>");
document.write("Division: " + division + "<br>");
document.write("Modulus: " + modulus);
//Q3
var value;
document.write("<h2>Q3 - Mathematical Expressions</h2>");
document.write("Value after variable declaration is: " + value + "<br>");
value = 5;
document.write("Initial value: " + value + "<br>");
value++;
document.write("Value after increment is: " + value + "<br>");
value = value + 7;
document.write("Value after addition is: " + value + "<br>");
value--;
document.write("Value after decrement is: " + value + "<br>");
document.write("The remainder is: " + (value % 3));
//Q4
var ticketPrice = 600;
var tickets = 5;
var ticketTotal = ticketPrice * tickets;
document.write("<h2>Q4 - Movie Tickets</h2>");
document.write("Total cost to buy " + tickets + " tickets to a movie is " + ticketTotal + " PKR");
//Q5
var tableNumber = 4;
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
//Q6
var celsius = 25;
var convertedFahrenheit = (celsius * 9 / 5) + 32;
var fahrenheit = 70;
var convertedCelsius = (fahrenheit - 32) * 5 / 9;
document.write("<h2>Q6 - Temperature Converter</h2>");
document.write(celsius + " °C is " + convertedFahrenheit + " °F<br>");
document.write(fahrenheit + " °F is " + convertedCelsius + " °C");
//Q7
var price1 = 650;
var price2 = 100;
var quantity1 = 3;
var quantity2 = 7;
var shippingCharges = 100;
var totalCost = (price1 * quantity1) + (price2 * quantity2) + shippingCharges;
document.write("<h2>Q7 - Shopping Cart</h2>");
document.write("Price of item 1 is " + price1 + "<br>");
document.write("Quantity of item 1 is " + quantity1 + "<br>");
document.write("Price of item 2 is " + price2 + "<br>");
document.write("Quantity of item 2 is " + quantity2 + "<br>");
document.write("Shipping charges: " + shippingCharges + "<br><br>");
document.write("Total cost of your order is " + totalCost);
//Q8
var totalMarks = 980;
var obtainedMarks = 804;
var percentage = (obtainedMarks / totalMarks) * 100;
document.write("<h2>Q8 - Marks Sheet</h2>");
document.write("Total marks: " + totalMarks + "<br>");
document.write("Marks obtained: " + obtainedMarks + "<br>");
document.write("Percentage: " + percentage + "%");
//Q9
var dollars = 10;
var riyals = 25;
var totalPKR = (dollars * 104.80) + (riyals * 28);
document.write("<h2>Q9 - Currency in PKR</h2>");
document.write("Total Currency in PKR: " + totalPKR);
//Q10
var number = 10;
var result = (number + 5) * 10 / 2;
document.write("<h2>Q10 - Arithmetic</h2>");
document.write("Result: " + result);
//Q11
var currentYear = 2026;
var birthYear = 2005;
var age = currentYear - birthYear;
document.write("<h2>Q11 - Age Calculator</h2>");
document.write("Current year: " + currentYear + "<br>");
document.write("Birth year: " + birthYear + "<br>");
document.write("They are either " + (age - 1) + " or " + age + " years old.");
//Q12
var radius = 20;
var pi = 3.142;
var circumference = 2 * pi * radius;
var area = pi * radius * radius;
document.write("<h2>Q12 - The Geometrizer</h2>");
document.write("Radius of a circle: " + radius + "<br>");
document.write("The circumference is: " + circumference + "<br>");
document.write("The area is: " + area);
//Q13
var favouriteSnack = "chocolate chips";
var currentAge = 15;
var maximumAge = 65;
var snacksPerDay = 3;
var lifetimeSupply = (maximumAge - currentAge) * 365 * snacksPerDay;
document.write("<h2>Q13 - The Lifetime Supply Calculator</h2>");
document.write("Favourite snack: " + favouriteSnack + "<br>");
document.write("Current age: " + currentAge + "<br>");
document.write("Estimated maximum age: " + maximumAge + "<br>");
document.write("Amount of snacks per day: " + snacksPerDay + "<br>");
document.write("You will need " + lifetimeSupply + " " + favouriteSnack + " to last you until the ripe old age of " + maximumAge + ".");

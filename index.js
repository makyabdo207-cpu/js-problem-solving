//1-Personalized Greeting
// var name = window.prompt("What is your name ?");
// var age = +window.prompt("How old are you ?");
// var x = 2026-age;
// console.log(`Hallo ${name}! you are ${age} years old and you were born around ${x}`);


//2-Currency Converter
// var money = +window.prompt("please enter the amount in egp to convert");
// console.log(`${money} egp = ${money/54} USB, ${money/58} EUR, ${money/69}`)

 
//3-Even or Odd Checker
// var x = +window.prompt("enter the number");
// if(x%2===0){
// console.log(`${x} is an even number`)
// }else{
// console.log(`${x} is an odd number`)
// }


//4-Time of Day Greeting
// var x = +window.prompt("please enter the hour");
// if(11>=x && x>=0){
// console.log(`Good morning!`);
// }else if(17>=x && x>=12){
// console.log(`Good afternoon!`);
// }else if(23>=x && x>=18){
// console.log(`Good evening!`);
// }


//5-Average Score Calculator
// var x = +window.prompt("please enter the first score");
// var y = +window.prompt("please enter the second score");
// var z = +window.prompt("please enter the third score");
// var Average = (x+y+z)/3;
// if(Average>=50){
// console.log(`Average: ${Average}, Statue: pass`);
// }else{
//  console.log(`Average: ${Average}, Statue: fail`);
// }


//6-Simple Calculator
// var x = +window.prompt("please enter the first number");
// var y = +window.prompt("please enter the second number");
// var z = window.prompt("please enter the operator");
// switch (z) {
//     case "+":
//      console.log(`${x} + ${y} = ${x+y}`);
//         break;
//     case "-":
//      console.log(`${x} - ${y} = ${x-y}`);
//         break;
//             case "*":
//      console.log(`${x} * ${y} = ${x*y}`);
//         break;
//             case "/":
//      console.log(`${x} / ${y} = ${x/y}`);
//         break;
//     default:
//         console.log("wrong choice")
//         break;
// }


//7-Multiplication Table
// var x = +window.prompt("please enter number");
// for(var i=1 ; i<=12 ; i++){
//     console.log(`${i}x${x}= ${x*i}`);
// }


//8-Even Numbers Printer
// for(var i=2; i<=10; i++){
//     if(i%2===0){
//     console.log(i);
//     }
// }


//9-Factorial Calculator
// var x = +window.prompt("please enter number");
// var f=1;
// for(var i=1 ; i<=x ; i++){
//     f=f*i;
// }
//  console.log(f);


//10-Smallest Integer Finder
// var n = 1;
// while (n*n<=50) {
//     n++;
// }
//     console.log(n);


//11-Value Swapper
// var num1 = +window.prompt("please enter first number");
// var num2 = +window.prompt("please enter second number");
// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;
// console.log(`After swapping: num1= ${num1}, num2= ${num2}`);


//12-Movie Access Checker
// var age = +window.prompt("enter your age");
// if(age>=18){
//     console.log(`Access granted: true`);
// }else{
//         console.log(`Access granted: false`);
// }


//13-Largest Number Finder
// var x = +window.prompt("enter your first number");
// var y = +window.prompt("enter your second number");
// var z = +window.prompt("enter your third number");
// if(x>y){
//     if(x>z){
//         largest=x;
//     }else{
//         largest=z;
//     }
// }else{
//     if(y>z){
//         largest=y;
//     }else{
//         largest=z
//     }
// }
// console.log(`Largest number is: ${largest}`)


//14-Salary Calculator
// var hour = +window.prompt("enter the number of hours worked");
// var rate = +window.prompt("enter the number of hours rate");
//  var reg=hour*rate;
// if(hour>40){
//    var reg=40*rate;
//    var hourpouns= hour-40;
//    var overTime = 1.5*rate;
//    var anathorMoney = hourpouns*overTime;
//    var total = reg+anathorMoney;
//    console.log(`Regular: ${reg}$, Overtime: ${anathorMoney}$, Total: ${total}$`);
// }else{
//    console.log(`Regular: ${reg}$, Overtime: ${0}$, Total: ${reg}$`);
// }


//15-BMI Calculator
// var weight = +window.prompt("please enter your weight");
// var height = +window.prompt("please enter your height");
// var bmi = weight/(height*height);
// if(bmi<=18.5){
//     console.log(`BMI: ${bmi} - underwieght`);
// }else if(24.9>=bmi && bmi>=18.5){
//     console.log(`BMI: ${bmi} - normal wieght`);
// }else if(29.9>=bmi && bmi>=25){
//     console.log(`BMI: ${bmi} - overwieght`);
// }else{
//     console.log(`BMI: ${bmi} - obese`);
// }


//16-Shopping Cart Total
// var amount = +window.prompt("please enter price");
// var tax = amount*.1;
// var pricetax = amount+tax;
// var discount = 0;
// if(amount>=100){
//  discount = amount*.05;
// var final = pricetax-discount;
// console.log(`Subtotal: ${amount}$, Tax: ${tax}$, Discount: ${discount}$, Final: ${final}$`)
// }else{
// var final = pricetax-discount;
// console.log(`Subtotal: ${amount}$, Tax: ${tax}$, Discount: ${discount}$, Final: ${final}$`)  
// }


//17-ATM Simulator
// var operation = +window.prompt("please choose an operation:\n1:Balance\n2: Withdraw\n3: Deposited");
// var currentbalance =500;
// switch(operation){
//     case 1 :
//         console.log(`Your balance is : ${currentbalance}$`);
//     break;
//     case 2:
//         var withdraw = +window.prompt("please enter the amount you want to withdraw");
//         var total1 = currentbalance-withdraw;
//         console.log(`Withdraw: ${withdraw}. Newbalance:${total1}$`);
//         break;
//         case 3:
//             var deposited = +window.prompt("please enter the amount you want to deposited");
//             var total2 = currentbalance+deposited;
//             console.log(`Deposited: ${deposited}. Newbalance:${total2}$`);
//             break;
//             default:
//             console.log(`wrong choice`);
// }


//18-FizzBuzz
// for(var i=1; i<=100 ;i++){
//     if(i%3===0 && i%5===0){
//         console.log(`${i}==> fizzbuzz`);
//     }else if(i%3===0){
//         console.log(`${i}==> fizz`);
//     }else if(i%5===0){
//          console.log(`${i}==> buzz`);
//     }else{
//         console.log(i);
//     }
// }


//19-Star Pattern Printer
// var x = +window.prompt("How many rows are you want?");
// for(var i=1; i<=x ; i++){
//     var y = "";
//     for(var j=1 ; j<=i ;j++){
//         y+="*"
//     }
//     console.log(y);
// }

 
//20-Sum of Digits
// var x = window.prompt("please enter number");
// var sum = 0;
// for(var i=0; i<x.length;i++){
//     sum+=Number(x[i]);
// }
// console.log(`Sum of digits: ${sum}`);




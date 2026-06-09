// Q1. 
//const name = "Geeta University";

//console.log(name);

// Q2.  
//let a = 1
// //a = 4
// a = 6
// a = 9

// Q3.

//{
 //   let b = 4;
//}
//console.log(b);

// Q4.



 //Q5.
// const cube = num =>{
 //   return num*num*num;
 //}
 //console.log(cube(2));

 // Q6.
//  const check = (num) =>{
//     if(num%2==0){
//         return "even";
//     }
//     else{
//         return "odd";
//     }
//  }
// console.log(check(2))
 
// Q7
// const max = (a,b,c)=>{
//     if(a>b && a>c){
//         return 4;
//     }
//     else if(b>c && b>a){
//         return 7;
//     }
//     else{
//           return 9;
//     }
// }
// console.log(max(4,7,9))

// Q8
// const arr =[10,20,30,40,50];
// const [a,b,...rem] = arr;
// console.log(a)
// console.log(b)
// console.log(rem)

// // Q9
// const greet = (name,age) =>{
//     return `Hello ${name}, You are  ${age} Years old`;
// }
// console.log(greet("Ram",25))

// Q10
// const url = (port) =>{
//     console.log(`/api/users/${port}`);
// }
// url(101)

// Q11
// const student = { 
// name: "Ram", 
// age: 25, 
// course: "MERN" 
// };
// const{name,age,course}=student;
// console.log(name,age,course);

//  Q12
// const { course: technology } = student;

// Q13
// function createUser(name, role = "Student") {
//   return { name, role };
// }
// console.log(createUser("Lovely")); 
// console.log(createUser("Rohan", "Admin")); 

// Q14
// function calculator(a, b, operation = "add") {
//     if (operation === "add") return a + b;
//     if (operation === "subtract") return a - b;
//     if (operation === "multiply") return a * b;
//     if (operation === "divide") return a / b;
// }
// console.log(calculator(10, 5)); 
// console.log(calculator(10, 5, "multiply")); 

// Q15
// const sumNumbers = (...numbers) => {
//     return numbers.reduce((sum, num) => sum + num, 0);
// };

// console.log(sumNumbers(10, 20, 30, 40)); 

// Q16
// const largestNumber = (...numbers) => {
//     return Math.max(...numbers);
// };

// console.log(largestNumber(10, 50, 20, 80, 40)); 

// Q17
// const frontend = ["HTML", "CSS"];
// const backend = ["Node", "Express"];

// const fullStack = [...frontend, ...backend];

// console.log(fullStack);

// Q18
// const colors = ["Red", "Blue"];

// const newColors = [...colors, "Green"];

// console.log(newColors);

// Q19
// const user = {
//     name: "Ram",
//     email: "ram@gmail.com"
// };

// const updatedUser = {
//     ...user,
//     email: "ram123@gmail.com"
// };

// console.log(updatedUser);

// Q20
// const product = {
//     name: "Laptop",
//     price: 50000
// };

// const discountedProduct = {
//     ...product,
//     discount: "10%"
// };

// console.log(discountedProduct);

// Q21
// const users = [
//     { name: "Ram", age: 25 },
//     { name: "Mohan", age: 30 },
//     { name: "Amit", age: 22 }
// ];

// const names = users.map(user => user.name);

// console.log(names);

// // Q22
// const filteredUsers = users.filter(user => user.age > 24);

// console.log(filteredUsers);

// Q23
// const totalAge = users.reduce((total, user) => total + user.age, 0);

// console.log(totalAge); 

// // Q24
// function createInvoice(customerName, amount) {
//     return `Invoice for ${customerName}: Amount = ₹${amount}`;
// }

// console.log(createInvoice("Ram", 5000));

// Q25
// const student = {
//     name: "Ram",
//     marks: [80, 90, 70, 85]
// };

// const { name, marks } = student;

// const total = marks.reduce((sum, mark) => sum + mark, 0);
// const average = total / marks.length;

// console.log(`Student: ${name}`);
// console.log(`Total: ${total}`);
// console.log(`Average: ${average}`);

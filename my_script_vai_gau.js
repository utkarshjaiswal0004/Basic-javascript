// console.log("Hello World");

// let sum = 0;
// const total = 0;

// sum = 5 + 10;
// console.log("Sum is:", sum);

// total = 5 + 10;
// console.log("Total is:", total);

// document.getElementsByClassName("test").innerHTML = "This is my first  ";

// let age = 18;

// if (age >= 18) {
//   console.log("You can vote");
// } else {
//   console.log("You cannot vote");
// }

// function sumOfAge() {
//   //declare
//   console.log("Calling from sumOfAge function");
//   let vaishnavi_age = 18;
//   let gau_age = 18;
//   let total_age = vaishnavi_age + gau_age;
//   return total_age;
//   // define
// }

// let value = sumOfAge(); //call
// console.log("I am returning the function value as :");
// console.log(value);

// function takeTwoNumber(num1, num2) {
//   let sum = num1 + num2;
//   console.log("Sum of two numbers is:", sum);
// }

// takeTwoNumber(5, 10);

// let htmlElement = document.getElementById("header-title");
// console.log(htmlElement);

// let items = document.getElementsByClassName("item");

// console.log(items[0]);

// document.getElementById("header-title").innerText = "Welcome!";

// document.getElementById("header-title").innerHTML =
//   "<span style='color:red'>Hi, I am Utkarsh Jaiswal</span>";

// // button click
function changeTitle() {
  let element = document.getElementById("header-title");
  element.innerText = "Text Changed!";
  element.style.color = "blue";
  element.style.fontSize = "30px";
}

// document.getElementById("my-button-vaishnavi").onclick = changeTitle;
// // grab the button and assign the function to its onclick event

function getName() {
  changeTitle();

  let valueInInputBox = document.getElementById("username").value;
  document.getElementById("result").innerText = "Hello " + valueInInputBox;
}

document.getElementById("my-button-vaishnavi").onclick = getName;

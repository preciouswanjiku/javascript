//Javascript functions
//A function is a block of codes that perform a certain action/task
//Simple structure of a function is given below
//Function keyward, name of the function, paranthesis of the body of the function inside of caulybraces
function sayHello(){
    console.log("Hello there? Hope your having a good day")
}

//Call/ invoke the function by use of the name of the function
sayHello()

//Example2
function sayGoodbye(){
    console.log("Goodbye , Have a nice day and a weekend ahead")
}

//call the function
sayGoodbye()

//Research on arrow functions, functions with parameters and annonymous functions in javascript
//Arrow functions
const greet =() =>{
    console.log("Hello!");
}
greet();

//With parameters
function multiply(a, b){
    return a * b;
}
console.log(multiply(4,5))

//Anonymous functions
let name = function(){
    console.log("precious");
}

name()

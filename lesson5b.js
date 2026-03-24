//Arrow functions with parameters

const greet = (name) =>{
    console.log("Hello", name + "How have you been? I trust that you are good")
}

greet("Travor");
greet("Peter");

//Example2
console.log("==================")
//Below is a function to find the area of a circle
const CircleArea =(radius) =>{
    let pi = 22/7
    let area = pi *radius *radius
    console.log("The area of the circle is:", area.toPrecision(4) + "cm/u00B2")
}
CircleArea(7);
CircleArea(28);
console.log("==================")

//Come up with your own example of arrow function that utilizes three performance
const greeting =(firstname, lastname, age) =>{
    console.log("Hello", firstname, lastname + "You are", age +"Years old")
}
greeting("Mercy", "Nyambura", 21);

const users =[
    ["Precious", "Wanjiku", 25]
    ["Brandon", "Keya", 30]
    ["Joseph"," Mutheu", 35]
    ["Alma", "Suka", 29]
]
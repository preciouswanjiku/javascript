//string datatype
//A string is a series/sequence of characters that are enclosed inside quotation marks.
let name = "Precious Wanjiku"
console.log("The name is:", name)
console.log(typeof(name))

//Floating points: These are numbers with decimals
let quantity = 35.5
console.log("The quantity of the sugar bought is:",quantity)
console.log(typeof(quantity))

//Boolean: It returns true or false
let isAdult = true
let isRegistered = false
console.log("Is James an adult?", isAdult)
console.log("Is he registered as a voter?", isRegistered)

console.log(typeof(isAdult))

//undefined : This is the data type that is declared but there is no value that has been assigned to it.
let county;
console.log("The county is:", county)

//Null datatype : This is the datatype that contains null values:
let username =null
console.log("What is the username:",username)

//Object and array data type

//A) Object datatype: Store data in key value pairs 
let students = {
    name:"Precious",
    age:"18",
    course:"Software engineering",
    isGraduated: false
};

//How to access the values in an object
//1) Do notation
console.log(student.name); //precious
console.log(student.age); //18

//2) Bracket notation 
console.log(student["Course"]); //Software engineering
console.log(student["isGraduated"]); //False

//B) Array datatype: An array stores multiple values in a single variable. it uses index numbers starting from 0
let fruits = ["Mango", "Banana", "Oranges", "Apples"];

//How to accuse the values in an array
//1) Using index numbers
console.log(fruits[0]); //Mango
console.log(fruits[2]); //Oranges

//Object inside array
let user =[
    {name: "Precious", age: 18},
    {name: "Mitchell", age: 19}
];

//How to access the values in an object inside an array
console.log(users[0].name); //precious
console.log(users[1].age); // 18

//Array inside an object
let school = {
    name:"Nairobi school",
    students: ["Brian", "Ann", "Kevin"]

};

//How to access the values in an array inside an object
console.log(school.students[0]);  // precious 

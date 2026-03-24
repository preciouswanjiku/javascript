//Object datatype :
//An object in javascript is datatype that stores data in the form of key value pairs.

let person = {
    name:"Precious Wnjiku",
    age: 18,
    isregistered: true
}

console.log("The details of the person is", person)

//First method is by use of square brackets
console.log(person["age"])

//Second method is by the use of a dot(.) notation
console.log(person.name)

//Check the data type
console.log(typeof(person))


// Array datatype 
//This refers to the collection of the items that are on indexes

let fruits =["Mango", "Pineapple", "Apple", "Banana", "Melon", "Lemon", "Grapes"]

console.log("The entire array of fruit is:", fruits)

//To access the items of an array we use an index
console.log(fruits[3])


//You can slice items of an array
console.log(fruits.slice(2,5))
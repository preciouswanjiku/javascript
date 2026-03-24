//Javascript for loop
//Loops are used to iterate through something(Repeating something a number of times)
//Structure of the for loop
//1. For key word followed by parantesis
//2. Initialization set the condition ; increment/decrement
//3. Body of the for loop

for(let i =0; i <=10; i++){
    console.log("The value of i is:", i)
}

console.log("================")

for(let i =0; i <=10; i++)
if(i ==6){
    console.log("This is number six:", i)
}
else{
    console.log("The new value of is:", i)
}

//Create a for loop that is able to print out all the leap years from 2000 to 2026

for(let i =2000;  i <= 2026;){
    console.log(i);
    i+4;
}

console.log("================")

//Check page 28
for(let i= 1; i <=19; i +=2){
    console.log(i);
}

console.log("========================")

//Question three
let numbers =(10, 20, 4, 45, 99, 1);
 let largest = numbers[0];

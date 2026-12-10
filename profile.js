// profile.js - my profile card
const firstName = "Grachik(Nika)";
let age = 25;
const dateOfBirth = 2001;
const city = "Tbilisi";
let isStudent = true;
let sessionsDone = 1;
sessionsDone += 1; // Increment sessionsDone by 1, so now sessionsDone is 2, 
// sessionsDone = sessionsDone + 1; // Increment sessionsDone by 1, so now sessionsDone is 3
const startCollage = 2026;
// Display the types of the variables,to get the type of a variable, we use the typeof operator
console.log(typeof firstName); // string
console.log(typeof age); // number
console.log(typeof city); // string
console.log(typeof isStudent); // boolean
console.log(typeof sessionsDone); // number
console.log(typeof startCollage); // number

// Display the values of the variables,to display the values of the variables, we can use console.log() function
console.log(`Hi, I am ${firstName}.`);
console.log(`I am ${age} years old and live in ${city}.`);
console.log(`I was born in ${dateOfBirth}.`);
console.log(`I have completed ${sessionsDone} sessions.`);
console.log(`I will start college in ${startCollage}.`);
console.log(`Is it true that I am a student? ${isStudent}.`);

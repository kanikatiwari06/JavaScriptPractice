// let balance= 120;
// let anotherBalance= new Number(120);

// console.log(typeof balance);
// console.log(typeof anotherBalance);


// // null and undefined

// let firstName;
// console.log(firstName); //undefined

//string

// let myString="hello";
// let myStringOne='hola';

let username='kanika';

let greetMessage= `Hello ${username}`
let add=`value is ${2*2}`;
console.log(greetMessage);
console.log(add);

let sym1= Symbol("kanika")
let sym2= Symbol("kanika")
console.log(sym1==sym2); //


let sym3= Symbol.for("kanika")
let sym4= Symbol.for("kanika")  
console.log(sym1==sym2);  // shared symbols- true


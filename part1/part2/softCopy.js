//primitive value

/*let original=["mango","papaya","litchi"];
let copy=[...original]; //let fruits2=original.slice();

copy[0]="guava";
console.log("original");
console.log("copy");*/

//non-primitive value

let original=[{city:paris}];
let copy=[...original];
copy[0].city="rome";
console.log(original);
console.log(copy); //because they point to the same object
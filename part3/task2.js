let diary={
    owner:"kanika",
    totalPages:200
};
let sub1=Symbol("13 june");
let sub2=Symbol("14 june");

diary[sub1]="react"
diary[sub2]="javascript"

console.log(diary);

let secrets=Object.getOwnPropertySymbols(diary);
console.log(diary[secrets[0]]);
console.log(diary[secrets[1]]);
/*let secretKeys = Object.getOwnPropertySymbols(diary);
copy[secretKeys[0]] = "new secret";
to modify secret key
*/

let copy={...diary};
copy.owner="tiwari";
console.log(diary);
console.log(copy);

let hardCopy=JSON.parse(JSON.stringify(diary));
hardCopy[0].diary="khushi";
console.log(diary);
console.log(hardCopy);
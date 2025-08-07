/*let userProfile={
    name:"kanika",
    email:"kanikatiwari2005@gmail.com"
};
let passwordKey=Symbol("password");
let notesKey=Symbol("notes");

userProfile[passwordKey]="supersecret123"
userProfile[notesKey]="Here are my notes";

console.log(userProfile);
console.log(userProfile[passwordKey]);
console.log(userProfile[notesKey]);

let secrets=Object.getOwnPropertySymbols(userProfile);
console.log(secrets);
console.log(userProfile[secrets[0]]);*/


/*let instaProfile={
    username:"kanika",
    followers:104
};
let privateNotes=Symbol("private_notes");

instaProfile[privateNotes]="keeping archive";

console.log(instaProfile);
console.log(instaProfile[privateNotes]);

let secrets=Object.getOwnPropertySymbols(instaProfile)
console.log(instaProfile[secrets[0]]); */

/*let locker={
    lockerNumber:142,
    theme:"pink"
}

let passcode=Symbol("pass");
locker[passcode]="0412kanika";
let confession=Symbol("confess");
locker[confession]="over him";

console.log(locker);
console.log(locker[confession]);

let secrets=Object.getOwnPropertySymbols(locker);
console.log(locker[secrets[0]]);
console.log(locker[secrets[1]]);

for(let key in locker){
    console.log(key);
}*/


let diary={
    owner:"kanika",
    totalPages:200
}

let date=Symbol("12 june");
diary[date]="java";
let date1=Symbol("13 june");
diary[date1]="react";
let date2=Symbol("14 june");
diary[date2]="javascript";

console.log(diary);
console.log(diary[date]);
console.log(diary[date1]);
console.log(diary[date2]);

let secrets=Object.getOwnPropertySymbols(diary);
console.log(diary[secrets[0]]);
console.log(diary[secrets[1]]);
console.log(diary[secrets[2]]);

for(let key in diary){
    console.log(key);
}



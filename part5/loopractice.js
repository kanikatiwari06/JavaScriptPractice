/*let countdown=[];
let i=5;
while(i>=5){
    countdown.push(i);   i--;
}
console.log(countdown);*/


/*let teaCollection=[];
let tea;
do {
    tea=prompt(`enter your fav tea(type"stop" to finish)`);
    if(tea.toLowerCase()!=="stop"){
        teaCollection.push(tea);
    }
} while (tea.toLowerCase()!=="stop");
console.log(teaCollection);*/

/*let numbers=[2,3,4];
let multipliedNumbers=[];
for(let i=0;i<numbers.length;i++){
    multipliedNumbers.push(numbers[i]*2);
}
console.log(multipliedNumbers);*/

/*let city=["nyc","paris","france","london"];
let newCity=[];
for(let i=0;i<city.length;i++){
    if(city[i]==="london"){
        break;
    }
    newCity.push(city[i]);
}
console.log(newCity);*/


/*let num=[1,2,3,4,5];
let smallNumbers=[];
for(let number of num){          //used in arrays, loops over indexes
    if(number===4){       
        break;
    }
    smallNumbers.push(number);
}
console.log(smallNumbers);*/

// let allPopulations={
//     paris:20,
//     tokyo:50,
//     berlin:90,
//     nyc:100
// };
// let cityPopulations={};
// for(let city in allPopulations){   //used in objects, loops over keys and gives values
//     if(city==="berlin"){
//         break;
//     }
// }


// let city=["mumbai","delhi","hyd","pune"];
// let newCity=[];
// city.forEach(function (cities) {
//     if(cities==="hyd"){
//         return;
//     }
//     newCity.push(cities);
// });
// console.log(newCity);
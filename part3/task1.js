let travelList=["paris","norway","finland","tokyo"];
let isTokyoPresent=travelList.includes("tokyo");
console.log(isTokyoPresent);
let removedCity=travelList.shift();
let totalCitiesLeft=travelList.length;
console.log(removedCity);
console.log(totalCitiesLeft);
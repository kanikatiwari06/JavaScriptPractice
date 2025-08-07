// let computer={cpu:12}
// let lenovo={
//     screen:"HD",
//     __proto__:computer,
// }
// let tomHardware={};
// console.log(`lenovo`,lenovo.__proto__);
// console.log(lenovo.cpu);
// console.log(lenovo.computer);
// console.log(lenovo.screen);

/*let genericCar={tyres:4};
let tesla={
    driver:"AI",
};
Object.setPrototypeOf(tesla,genericCar);
console.log(`tesla`,Object.getPrototypeOf(tesla));*/


let gadget={
    type:"electronic",
    power:"battery"
};
let phone={
    brand:"OnePlus",
    price:3000
};

Object.setPrototypeOf(phone, gadget);
function showDetails(obj){
    for(let key in obj){
        if(obj.hasOwnProperty(key)){
            console.log(`{key}:{obj[key]} (own)`);
        }else{
            console.log(`{key}:${obj[key]} (inherited)`);
        }
    }
}
showDetails(phone);
//Prototype Chain Resolution.


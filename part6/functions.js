// function greet(name){ //placeholder
//     console.log(`hello, $(name)`);
// }

// greet("kanika") //paramter

/*function makeTea(typeOfTea){
    return `making ${typeOfTea}`

}
let teaOrder=makeTea("lemon tea");
console.log(teaOrder); */

/*function orderTea(teaType){
    function confirmOrder(){
        return `order confirmed for $(teaType)`
    }
    return confirmOrder;
}
let result=orderTea("chai");
console.log(result);*/

// function greet (){} regular func
//const greet = () => {}  arrow func

/*const calculateTotal = (price, quantity) => price*quantity

let totalCost= calculateTotal(499*100)*/
/*function makeTea(typeOfTea){
    return `makeTea: ${typeOfTea}`;
}
function processTeaOrder(teaFunction){
     return teaFunction("earl grey")
}
let order=processTeaOrder(makeTea)
console.log(order) */

/*function makeFood(foodItem){
    return `makeFood: ${foodItem}`;
}
function processFoodOrder(food){
    return food("burger")
}
let order=processFoodOrder(makeFood);
console.log(order);*/

/*function createTeaMaker(){
    return function(teaType){
        return `making ${teaType}`;
    };
}
let teaMaker= createTeaMaker();
let result=teaMaker("green tea"); 

console.log(result);*/

/*function createMultiplier(x){
    return function multi(y){
        return x*y;
    };
}
const timesFive=createMultiplier(5);
const result=timesFive(10);
console.log(result);*/

function createMeeting(greetingPrefix){
    let marks=100;
    return function (name){
        return `${greetingPrefix}, ${name} ${marks}`;
    };
}
const sayHello=createMeeting("hello");
const takeName=sayHello("kanika");
console.log(takeName); 
/*let car={
    make:"toyota",
    model:"camry",
    year:2020,
    start: function(){
        return `${this.make} car started in ${this.year}`;
    }
}
// console.log(car.start());

function Animal(type){
    this.type=type;
}
Animal.prototype.speak=function(){
    return `${this.type} makes a sound`;
};
Array.prototype.kanika=function(){
    return `custom method ${this}`;
};
let myArray=[1,2,3]; 
console.log(myArray.kanika());
let mynewArray=[1,2,3,4,5,6];
console.log(mynewArray.kanika());*/

// function Fruit(name){
//     this.name=name;
// }
// Fruit.prototype.describe=function(){
//     return`${this.name} is sweet and juicy`
// };
// const apple=new Fruit("apple");
// const mango=new Fruit("Mango");

// console.log(apple.describe());
// console.log(mango.describe());

class Vehicle{
    constructor(make,model){
        this.make=make;
        this.model=model;
    }
    start(){
        return `${this.model} is a car from ${this.make}`
    }
}

class Car extends Vehicle{
    drive(){
        return `${this.make}`
    }
}
let myCar= new Car("toyota","corolla");
console.log(myCar.make);
console.log(myCar.start());
console.log(myCar.drive());
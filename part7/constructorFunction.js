/*function Person(name,age){
    this.name=name;
    this.age=age;
}

function Car(make,model){
    this.make=make;
    this.model=model;
}

let myCar=new Car("toyota","camry");
// console.log(myCar);

let myNewCar=new Car("tata","swift");
// console.log(myCar);

function Tea(type){
    this.type=type
    this.describe=function(){
        return `this is a cup of ${this.type}`
    }
}
let lemonTea=new Tea("lemon tea");
// console.log(lemonTea.describe());

function Animal(species){
    this.species=species
}
Animal.prototype.sound=function(){
    return `${this.species}makes a sound`;
};
let dog=new Animal("dog");
// console.log(dog.sound());*/

function Laptop(brand,price){
    this.brand=brand;
    this.price=price;
    this.showDetails=function(){
        return `${this.brand} costs ${this.price}`;
    };
}
let myLaptop=new Laptop("dell",6000);
let getDetails=myLaptop.showDetails;
console.log(myLaptop.showDetails());
console.log(getDetails());

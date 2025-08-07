function coffeeOrder(type,size,price){
    this.type=type;
    this.size=size;
    this.price=price;
    this.getDetails=function(){
        return `${this.size} ${this.type} costs ${this.price}`;
    };
}
let order1=new coffeeOrder("latte","medium","150");
let order2=new coffeeOrder("espresso","small",100);
let order3=new coffeeOrder("cappuccino","large",200);
console.log(order1.getDetails());
console.log(order2.getDetails());
console.log(order3.getDetails());
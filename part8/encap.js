class BankAccount{
    #balance=0;
    deposit(amount){
        this.#balance += amount
        return this.#balance;
    }
    getBalance(){
        return `${this.#balance}`;
    }
}
let account= new BankAccount()
// console.log(account.#balance);
account.deposit(1000);
// console.log(account.getBalance());

class Box{
    #content=10;
    reveal(){
        return this.#content;
    }
}
const b1=new Box();
// console.log(b1.reveal());
// console.log(b1.#content);

class Locker{
    #code;
    constructor(code){
        this.#code=code;
    }
    match(input){
        return this.#code === input? "unlocked":"wrong code";
    }
}
const myLocker= new Locker("1234");
// console.log(myLocker.match("0000"));
// console.log(myLocker.match("1234"));

class Secret{
    #info="top secret";
    leak(other){
        return other.#info;
    }
}
const s1= new Secret();
const s2=new Secret();
// console.log(s1.leak(s2));

// class Counter{
//     static #count=0;
//     increment(){
//         Counter.#count++
//     }
//     getCount(){
//         return Counter.#count;
//     }
// }
// const c1=new Counter();
// const c2=new Counter();
// c1.increment();
// //console.log(c2.getCount());

class Counter{
    #count=0;
    increment(){
        this.#count++
    }
    getCount(){
        return this.#count;
    }
}
const c1=new Counter();
const c2=new Counter();
c1.increment();
// console.log(c2.getCount());






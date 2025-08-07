/*class Car{
    #engineStarted=false;
    start(){
        this.#engineStarted=true;
        console.log("engine started");
    }
    drive(){
        if (this.#engineStarted){
            console.log("driving");
        }else{
            console.log("start engine first")
        }
    }
}
const myCar= new Car();
myCar.drive();
myCar.start();
myCar.drive();*/


class Phone{
    #battery=50;
    charge(amount){
        this.#battery+=amount;
        if(this.#battery>100) this.#battery=100;
    }
    use(amount){
        this.#battery-=amount;
        if(this.#battery<0) this.#battery=0;
    }
    getBattery(){
        return this.#battery;
    }
}
const p=new Phone();
p.use(30);
p.charge(20);
console.log(p.getBattery());

class Car {
  constructor(brand, speed) {
   
    this.brand = brand;
    this.speed = speed;
  }

  run() {
    console.log(`${this.brand} is running at ${this.speed} km/h`);
  }
}

let car1 = new Car("BMW", 120);
let car2 = new Car("Audi", 150);

car1.run();  
car2.run();  

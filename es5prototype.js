function Bike(price, max_speed) {
  this.price = price;
  this.max_speed = max_speed;
  this.miles = 0;

  Bike.prototype.displayInfo = function () {
    console.log(
      "Price: " +
        this.price +
        ", Max Speed: " +
        this.max_speed +
        ", Miles: " +
        this.miles
    );
    return this;
  };

  Bike.prototype.drive = function () {
    console.log("Driving");
    this.miles += 10;
    return this;
  };

  Bike.prototype.reverse = function () {
    console.log("Reversing");
    if (this.miles >= 5) {
      this.miles -= 5;
    }
    return this;
  };
}

var bike1 = new Bike(200, "25mph");
var bike2 = new Bike(300, "30mph");
var bike3 = new Bike(400, "35mph");

bike1.drive().drive().drive().reverse().displayInfo();
bike2.drive().drive().reverse().reverse().displayInfo();
bike3.reverse().reverse().reverse().displayInfo();
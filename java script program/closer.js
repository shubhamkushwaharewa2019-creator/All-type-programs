function outer() {
  let name = "Subham";
  function inner() {
    console.log("Hello " + name);
  }
  return inner;
}

let greet = outer(); 
greet(); 

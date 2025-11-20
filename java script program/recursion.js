function f1(n) {
  if (n === 0) {
    console.log("Done!");
    return;
  }
  console.log(n);
  f1(n - 1); 
}
f1(10);

let x, y, z, a1, a2;
let a = 20;
let c = null;

console.log("a =", a);
console.log("c =", c);

c = a++;
console.log("a =", a);
console.log("c =", c);

x = ++a + c-- * 4;
console.log("a =", a);
console.log("c =", c);
console.log("x =", x);

y = ++c * 2 - --x + ++a + 2;
console.log("a =", a);
console.log("c =", c);
console.log("x =", x);0
console.log("y =", y);

z = y++ * c + ++x + c % 4 * 5;
console.log("y =", y);
console.log("x =", x);
console.log("z =", z);

a1 = x & a + ++y + c | a++;
console.log("the final value of a1 =", a1);

a2 = ++a + a++ + ++c + c++ + ++c + ++a;
console.log("the final value of a2 =", a2);


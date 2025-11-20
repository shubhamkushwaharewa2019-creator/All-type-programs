function add(a){   //function currying
    return function(b){
        return function(c){
            return a+b+c;
        };
    };
}
console.log(add(2)(3)(4));

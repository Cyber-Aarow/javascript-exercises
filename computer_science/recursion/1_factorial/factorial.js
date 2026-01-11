const factorial = function(n) {
    if(Number.isInteger(n) && n >= 0){ //Check if it's a positive number
        if(n === 1 || n === 0) return 1;
        else{
            return n * factorial(n - 1);
        }
    }
    else{
        return undefined;
    }
};

// Do not edit below this line
module.exports = factorial;
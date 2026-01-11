const pascal = function(n) {
    if(n === 1) return [1]; //Make it go all the way down to 1
    else{
        let arr = pascal(n-1); 
        //The invisible 0s will be visible BTS
        arr.push(0);
        arr.unshift(0);
        for(let j = 0; j < arr.length; j++){
            arr[j] = arr[j + 1] + arr[j];
        }
        arr.pop(); //Remove the invisible 0 at the end
        return arr;
    }
};
  
// Do not edit below this line
module.exports = pascal;

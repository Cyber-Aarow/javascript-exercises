const totalIntegers = function(container) {
    if(container !== null && (Array.isArray(container) || typeof container === 'object')){
        const values = Array.isArray(container)
            ? container : Object.values(container); //Check if array or obj; if array, pass it in, but if obj, make array
        
        let count = 0;
        for(const value of values){
            if(Number.isInteger(value)) count++;
            else if(value !== null && (Array.isArray(value) || typeof value === 'object'))
                count += totalIntegers(value);
        }
        return count;
    }
    else return undefined;
};
  
// Do not edit below this line
module.exports = totalIntegers;

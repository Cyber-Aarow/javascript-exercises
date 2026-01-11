const contains = function(obj, n) {
    if(obj !== null && typeof obj === 'object'){
        for(const [, value] of Object.entries(obj)){
            if(value === n ||
            (Number.isNaN(value) && Number.isNaN(n))){
                return true;
            }
            else if(typeof value === 'object' && value !== null){
                if(contains(value, n)) return true;
            } 
        }
        return false;
    }
};
  
// Do not edit below this line
module.exports = contains;

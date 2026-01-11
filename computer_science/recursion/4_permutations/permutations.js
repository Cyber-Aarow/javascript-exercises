const permutations = function(array) {
    if(array.length === 0 || array.length === 1) return [array];
    
    const result = [];

    for(let i = 0; i < array.length; i++){
        const head = array[i];
        const body = array.slice(0, i).concat(array.slice(i + 1));

        for(const perm of permutations(body)){
            result.push([head, ...perm]);
        }
    }

    return result;
};
  
// Do not edit below this line
module.exports = permutations;

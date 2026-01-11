const permutations = function(array) {
    if(array.length === 0 || array.length === 1) return [array];
    
    const result = [];

    for(let i = 0; i < array.length; i++){
        //Grab the head, and put the rest into a body
        const head = array[i];
        const body = array.slice(0, i).concat(array.slice(i + 1));

        //Put the body into another permutation function
        for(const perm of permutations(body)){
            result.push([head, ...perm]);
        }
    }
    //This result will get put into another for loop above
    // and attached to another head again and again until completion
    return result;
};
  
// Do not edit below this line
module.exports = permutations;

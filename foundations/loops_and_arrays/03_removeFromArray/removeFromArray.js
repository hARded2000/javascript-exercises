const removeFromArray = function(arr, ...args) {
    return arr.filter(num => !args.includes(num, 0));
};

// Do not edit below this line
module.exports = removeFromArray;

const repeatString = function(string, num) {
    if (num >= 0) {
        let newstr = "";
        for (let i = 0; i < num; i++) {
            newstr = newstr.concat(string);
        }
        return newstr;
    }
    else {
        return "ERROR";
    }
};

// Do not edit below this line
module.exports = repeatString;

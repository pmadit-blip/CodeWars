function validateCode (code){
    return /^[1-3]/.test(code);
}

console.log(validateCode(123));  //true
console.log(validateCode(945)); //false
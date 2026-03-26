function isPasswordStrong(password){
    const hasMinLength = password.length >= 8;
    const hasUpper = /[A-Z]/.test(password);
    const hasDigit = /\d/.test(password);
    return hasMinLength && hasUpper && hasDigit;
}


console.log("Strong:", isPasswordStrong("Hello1234"));
console.log("Weak:", isPasswordStrong("hello"));

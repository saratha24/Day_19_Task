const DIGIT_REGEX = /^\d+$/;

console.log("12345:", DIGIT_REGEX.test("12345"));
console.log("123a45:", DIGIT_REGEX.test("123a45"));

function checkMinLength(value, min){
    return value.length >= min;
}
console.log("Length:", checkMinLength("hello", 5));

const form = document.getElementById("myForm");
form.addEventListener("submit", function(e){
    e.preventDefault();
    const input = document.getElementById("data-input").value;
    if(input === ""){
        alert("Field Required");
    }
    const USERNAME_REGEX = /^[a-z0-9]+$/;

    if(!USERNAME_REGEX.test(input)){
        alert("Only lowercae letters and numbers allowed");
    }else{
        alert("Valid Username");
    }
});
const zip_regex = /^\d{5}$/;
console.log("90210:", zip_regex.test("90210"));
console.log("9021:", zip_regex.test("9021"));
const PHONE_REGEX = /^(\(\d{3}\)|\d{3})[-.\s]?\d{3}[-.\s]?\d{4}$/;
function validatePhone(number){
    return PHONE_REGEX.test(number);
}

function checkPhone(){
    const phone = document.getElementById("phone").value;
    if(validatePhone(phone)){
        alert("Valid Phone Number");
    }else{
        alert(alert("Invalid Phone Number"));
    }
        
}
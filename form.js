// Get elements from the HTML
const form= document.getElementById("form")
const firstName= document.getElementById("first name")
const MiddleName= document.getElementById("Middle name")
const lastName= document.getElementById("last name")
// const email= document.getElementById("email")
const phoneNumber= document.getElementById("phone number")
const NuucaXanuunka= document.getElementById("Nuuca Xanuunka")
const DescribeCondition= document.getElementById("Describe Condition")
const submit= document.getElementById("submit")

//form validation
form.addEventListener("submit", (event) => {
  event.preventDefault();
});

// firstName validation

firstName.addEventListener("input", (event) => {
    name1 = event.target.value;
    if (name1.length >= 3 && name1.length <= 15) {
        firstName.style.border = "5px solid green";
    }
    else{
        firstName.style.border = "5px solid red";
    }
})



// MiddleNaME validation


MiddleName.addEventListener("input", (event) => {
    name2 = event.target.value;
    if (name2.length >= 3 && name2.length <= 15) {
        MiddleName.style.border = "5px solid green";
    }
    else{
        MiddleName.style.border = "5px solid red";
    }
})

// LastName validation

lastName.addEventListener("input", (event) => {
    name3 = event.target.value;
    if (name3.length >= 3 && name3.length <= 15) {
        lastName.style.border = "5px solid green";
    }
    else{
        lastName.style.border = "5px solid red";
    }
})



// phone validition

phoneNumber.addEventListener("input", (event) => {
  phone = event.target.value;

if (phone >= 610000000 && phone <= 619999999) {
    phoneNumber.style.border = "5px solid green";
  } else {
    phoneNumber.style.border = "5px solid red";
  }
});

// NuucaXanuunka validation
NuucaXanuunka.addEventListener("input", (event) => {
    xanun = event.target.value;
    if (xanun.length >= 3 && xanun.length <= 20) {
        NuucaXanuunka.style.border = "5px solid green";
    }
    else{
        NuucaXanuunka.style.border = "5px solid red";
    }
})





// DescribeCondition validation
DescribeCondition.addEventListener("input", (event) => {
    xaalad = event.target.value;
    if (xaalad.length >= 3 && xaalad.length <= 30) {
        DescribeCondition.style.border = "5px solid green";
    }
    else{
        DescribeCondition.style.border = "5px solid red";
    }
})



// submit  validation

submit.addEventListener("click", ()=>{
  if(name1 && name2 && name3 && phone && xanun && xaalad ){
    alert("successfully registred")
  }else{
    alert("something wrong")
  }
  
})

// Refresh

window.onload = function(){
    firstName.value = localStorage.getItem("firstName")
    MiddleName.value = localStorage.getItem("MiddleName")
    lastName.value = localStorage.getItem("lastName")
    phoneNumber.value = localStorage.getItem("phoneNumber")
    NuucaXanuunka.value = localStorage.getItem("NuucaXanuunka")
    DescribeCondition.value = localStorage.getItem("DescribeCondition")
};

firstName.addEventListener("input", () =>{
    localStorage.setItem("firstName", firstName.value);
});

MiddleName.addEventListener("input", () =>{
    localStorage.setItem("MiddleName", MiddleName.value);
});

lastName.addEventListener("input", () =>{
    localStorage.setItem("lastName", lastName.value);
});

phoneNumber.addEventListener("input", () =>{
    localStorage.setItem("phoneNumber", phoneNumber.value);
});

NuucaXanuunka.addEventListener("input", () =>{
    localStorage.setItem("NuucaXanuunka", NuucaXanuunka.value);
});

DescribeCondition.addEventListener("input", () =>{
    localStorage.setItem("DescribeCondition", DescribeCondition.value);
});

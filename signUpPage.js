
let userName = document.querySelector("#userName")
let fName = document.querySelector("#fName")
let lName = document.querySelector("#lName")
let email = document.querySelector("#email")
let password = document.querySelector("#password")
let cPassword = document.querySelector("#cPassword")

// MAIN PASSWORD
const pass = document.getElementById("password");
const icon1 = document.querySelector(".togglePass");

icon1.addEventListener("click", function () {
    if (pass.type === "password") {
        pass.type = "text";
        icon1.classList.remove("fa-eye");
        icon1.classList.add("fa-eye-slash");
    } else {
        pass.type = "password";
        icon1.classList.add("fa-eye");
        icon1.classList.remove("fa-eye-slash");
    }
});


// CONFIRM PASSWORD
const cpass = document.getElementById("cPassword");
const icon2 = document.querySelector(".toggleCPass");

icon2.addEventListener("click", function () {
    if (cpass.type === "password") {
        cpass.type = "text";
        icon2.classList.remove("fa-eye");
        icon2.classList.add("fa-eye-slash");
    } else {
        cpass.type = "password";
        icon2.classList.add("fa-eye");
        icon2.classList.remove("fa-eye-slash");
    }
});

document.querySelector("#signUpBtn").addEventListener("click", function () {


    let usersInformation = JSON.parse(localStorage.getItem('usersInformation')) || []
    if (!userName.value || !fName.value || !lName.value || !email.value || !password.value || !cPassword.value) {
        alert("All Fields Are Required")
        return
    }
    if (!email.value.includes("@")) {
        alert("Email Must Contain @")
        return
    }


    // checking users Details
    let userNameExist = usersInformation.find(function(userElem){
        return userElem.userName  === userName.value
    })
    let userEmailExist = usersInformation.find(function(userElem){
        return userElem.email  === email.value
    })
    // If User Exist

    if(userEmailExist){
        alert("Email Already Registered ,Try To Login")
        return
    }
    if(userNameExist){
        alert("User Name Already Taken")
        return
    }
    if (password.value !== cPassword.value) {
        alert("Password Does't Match")
        return
    }

    if (password.value.length < 8) {
        alert("Password Must Contain 8 Characters")
        return
    }
    console.log("working")

    let userDetails = {
        userName:userName.value,
        fName:fName.value,
        lName:lName.value,
        email:email.value,
        password:password.value,
    }
    console.log(userDetails)
    
    usersInformation.push(userDetails)
    localStorage.setItem('usersInformation',JSON.stringify(usersInformation))
    
    window.location = "loginPage.html"
})
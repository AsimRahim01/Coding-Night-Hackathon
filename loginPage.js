let loginEmail = document.querySelector("#email")
let loginPassword = document.querySelector("#password")

document.querySelector("#loginBtn").addEventListener("click",function(){
    if(!loginEmail.value || !loginPassword.value){
        alert("All Fields Are Required")
        return
    }

    let usersInformation = JSON.parse(localStorage.getItem("usersInformation")) || []

    let ifUserExist = usersInformation.find(function(userElem){
         return userElem.email === loginEmail.value
    })

    if(!ifUserExist){
        alert("Email Not Registered ! Please Create Your Account")
        return
    }

    if(ifUserExist && ifUserExist.password === loginPassword.value ){
        alert("successfull Login")
    }
    else{
        alert("Incorrect Password")
        return
    }
    console.log("doing my work")
    localStorage.setItem("loginUser",JSON.stringify(ifUserExist))
    window.location = 'userInterfere.html'
})
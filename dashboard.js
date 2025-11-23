let heading = document.querySelector("h1")

let loginUserDetails = JSON.parse(localStorage.getItem("loginUser"))
let usersInformation = JSON.parse(localStorage.getItem("userInformation"))

if (!loginUserDetails) {
    window.location = 'loginPage.html'
}

document.querySelector(".card-title").innerHTML = `${loginUserDetails.userName}`
document.querySelector(".card-text").innerHTML = loginUserDetails.description || "No Description Added"
document.querySelector("#fCardName").innerHTML = `${loginUserDetails.fName}`
document.querySelector("#lCardName").innerHTML = `${loginUserDetails.lName}`
document.querySelector("#cardEmail").innerHTML = `${loginUserDetails.email}`
document.querySelector("#cardNumber").innerHTML = loginUserDetails.number || "No Number Added"
document.querySelector(".modal-title").innerHTML = `${loginUserDetails.userName}`

let profileImage = document.querySelector("#img")
profileImage.src = "./Assets/dummy.jpg"
img.style.height = "200px";
img.style.width = "200px";

function logoutHandler() {
    console.log("work")
    localStorage.removeItem("loginUser")
    window.location = "loginPage.html"
}

function editHandler() {


    let inputUserName = document.querySelector("#inputUserName")
    let inputfNam = document.querySelector("#inputfName")
    let inputlName = document.querySelector("#inputlName")
    let inputEmail = document.querySelector("#inputEmail")
    let inputNumber = document.querySelector("#inputNumber")
    let txtArea = document.querySelector("#textArea")

    inputUserName.value = loginUserDetails.userName || ""
    inputfNam.value = loginUserDetails.fName || ""
    inputlName.value = loginUserDetails.lName || ""
    inputEmail.value = loginUserDetails.email || ""
    inputNumber.value = loginUserDetails.number || ""
    txtArea.value = loginUserDetails.description || ""
}

function updateHandler() {
    console.log("working")

    let inputUserName = document.querySelector("#inputUserName")
    let inputfNam = document.querySelector("#inputfName")
    let inputlName = document.querySelector("#inputlName")
    let inputEmail = document.querySelector("#inputEmail")
    let inputNumber = document.querySelector("#inputNumber")
    let txtArea = document.querySelector("#textArea")

    loginUserDetails.userName = inputUserName.value
    loginUserDetails.fName = inputfNam.value
    loginUserDetails.lName = inputlName.value
    loginUserDetails.email = inputEmail.value
    loginUserDetails.number = inputNumber.value
    loginUserDetails.description = txtArea.value

    localStorage.setItem("loginUser", JSON.stringify(loginUserDetails))
    window.location.reload()

}

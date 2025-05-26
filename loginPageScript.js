let loginButton = document.getElementById("login-btn");        
let createButton = document.getElementById("create-account-btn");
let identity = document.getElementById("userIdentity");
let password = document.getElementById("userPw");
let emailError = document.getElementById("identityRequired");
let pwError = document.getElementById("pwCriteria");
let users = JSON.parse(localStorage.getItem("users"));

loginButton.addEventListener("click", function(event) {
    event.preventDefault();
    if (identity.value == "" || password.value == "") {
        if  (identity.value == "") {
        emailError.style.display = 'block';
    }
        if (password.value == "") {
        pwError.style.display = "block";
    }
    alert("Please enter your Email Address and Password.")

    } else {
        let userFound = 0;

        if (users) {
            for (let i = 0; i < users.length; i++) {
                if ((users[i].studentEmail === identity.value || users[i].studentName === identity.value) && users[i].studentPassword === password.value) {
                    userFound++;

                    let box = localStorage.getItem("userIndex");
                    if (box !== null) {
                        localStorage.removeItem("userIndex");
                    }
                    localStorage.setItem("userIndex",i);


                    alert("Log In Successful!\nPlease Enter 'OK' to continue.");
                    window.location.href = "attendancePage.html";
                    break;
                }
            }
        }
        if (userFound == 0) {
            alert("Invalid Email, Username or Password.");
            emailError.style.display = 'block';
            pwError.style.display = "block";
        }
    }
})

createButton.addEventListener("click", function (){
    window.location.href = "createAccountPage.html"; 
})
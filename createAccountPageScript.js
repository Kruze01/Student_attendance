let userName = document.getElementById("userName");
let email = document.getElementById("userEmail");
let password = document.getElementById("userPw");
let confirmPw = document.getElementById("confirmPw");
let registerButton = document.getElementById("create-account-btn");
let loginButton = document.getElementById("login-btn");

let userNameError = document.getElementById("nameRequired");
let emailError = document.getElementById("emailRequired");
let pwError = document.getElementById("pwCriteria");
let confirmPwError = document.getElementById("wrongConfirm");

let userNameStatus = false;
let emailStatus = false;
let pwStatus = false;
let confirmPwStatus = false;

let userList = JSON.parse(localStorage.getItem('users')) || []; //if userList is null, let it be an array      

//username and email will be used as identifiers of students
//these functions check if there's any existing student with the same username or email 
function checkDuplicateName() {
    return userList.some(function (user) {
        return user.studentName == userName.value;
    })
}  


function checkDuplicateEmail() {
    return userList.some(function (user) {
        return user.studentEmail == email.value;
    })
}


registerButton.addEventListener("click", function() {
    //event.preventDefault();     //prevents refreshing page from <form> -> <submit> button's default attribute
    
    if (userName.value === "" || checkDuplicateName()) {
        userNameError.style.display = 'block';
        userNameStatus = false;
    } else {
        userNameError.style.display = "none";
        userNameStatus = true;
    }

    if (email.value === "" || checkDuplicateEmail()) {
        emailError.style.display = 'block';
        emailStatus = false;
    } else {
        emailError.style.display = "none";
        emailStatus = true;
    }

    let pwCount = password.value.length
    if (pwCount <= 7) {
        pwError.style.display = 'block';
        pwStatus = false;
    } else {
        pwError.style.display = "none";
        pwStatus = true;
    }

    if (confirmPw.value === "" || confirmPw.value !== password.value) {
        confirmPwError.style.display = 'block';
        confirmPwStatus = false;
    } else {
        confirmPwError.style.display = "none";
        confirmPwStatus = true;
    }

    //checks if all user inputs' credentials are fulfiled and then creates a user object
    if (userNameStatus == true && emailStatus == true && pwStatus == true && confirmPwStatus == true) {
        // let user = {
        // username: userName.value,
        // userEmail: email.value,
        // userPassword: password.value
        let student = new Student(userName.value, email.value, password.value);


    // let users = [];                                         //creates a new empty array to hold user data
    // let jsonUserList = localStorage.getItem("users");       //retrieve the value/data(previous users) in local storage from "users" key     
    
    // if (jsonUserList != null) {                             //this code block works only if at least one previous user exits
    //     users = JSON.parse(jsonUserList);                   //converts data of local storage from JSON str type to JS object type and then, the users array becomes a container of that data
    //}
    // users.push(student);                                       //appends new user to users array
    
        userList.push(student);
        localStorage.setItem("users",JSON.stringify(userList));    //converts the updated users array(which contains JS objects) into JSON str type and stores it in local storage with a key of "users"
        
        // userName.value = '';                      //clean user input boxes
        // email.value = '';
        // password.value= '';
        // confirmPw.value= '';
        
        alert("Account Registeration Successful!\nPlease enter 'OK' to get back to Login Page.");
        window.location.href="loginPage.html";
        }
    
    })

loginButton.addEventListener("click", function() {
    window.location.href = "loginPage.html";
})







class Student {
    constructor(studentName, studentEmail, studentPassword) {
        this.studentName = studentName;
        this.studentEmail = studentEmail;
        this.studentPassword = studentPassword;
        this.studentAttendance = classDays();
        function classDays() {
            let classAttendance = {};
            for (let v = 1; v <= 10; v++) {
                classAttendance[`Day${v}`] = 'absent';
            }
            return classAttendance;
        }
    }
}

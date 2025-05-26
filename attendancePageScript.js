// getting Username to display at the top
    let studentName = document.getElementById('studentName');       //add DOM
    let userIndex = localStorage.getItem('userIndex');              //get index num
    let studentList = JSON.parse(localStorage.getItem('users'));          //change to object
    let currentStudent = studentList[userIndex];
    studentName.textContent = currentStudent.studentName;            //change textContent using DOM
    window.onload = function() {                                    //display welcome message after webpage resources fully loaded
        alert(`Welcome Student ${currentStudent.studentName}!`);
    }

    //user clicking Logout button
    let logoutButton = document.getElementById('logout-btn')
    logoutButton.addEventListener("click", function() {
      let askConfirm = confirm("Do you want to log out?");  
      //if true, account logged out
      if (askConfirm) {        
      alert("Your account has been logged out successfully.")
      window.location.href = 'loginPage.html';
      } 
    })


    //user clicking Attendance Submit button
    let ClassDayCount = 10;           //total num of class days set by user
    let presentDayCount = 0;            //to keep track of present days

    //retieval of attendanceDays
    for (let day = 1; day <= ClassDayCount; day++) {
      let dayToUpdate = document.getElementById(`statusDay${day}`);
      let btnToUpdate = document.getElementById(`btn${day}`);
      if (currentStudent.studentAttendance[`Day${day}`] == 'Present') {
        dayToUpdate.textContent = 'Present';
        dayToUpdate.textContent = 'Present';
        dayToUpdate.style.color = 'rgb(22, 225, 22)';
        dayToUpdate.style.fontWeight = 'bold';
        btnToUpdate.style.display = 'none';
        presentDayCount++;
        percentChange()
      }
    }

    //create 10 instances for 10 days of attendance
    for (let i = 1; i <= ClassDayCount; i++) {
        let statusId = `statusDay${i}`;
        let buttonId = `btn${i}`;
        let attendanceKey = `day${i}`;
        let submittedDay = i;


        let submitButton = document.getElementById(buttonId);
        submitButton.addEventListener('click', function() {
            let statusSpan = document.getElementById(statusId);
            if (statusSpan.textContent !== 'Absent') {                      //Checks if user entered key or not
                alert('You have already submitted the attendance key.');
                } else {
                let storedKey = localStorage.getItem(attendanceKey);        //retrieve attendance key from localstorage/server
                let userInput = prompt('Please enter attendance key.');

                if (userInput === storedKey) {
                    statusChange(statusSpan,submitButton,currentStudent,submittedDay)
                    presentDayCount++ ;
                    percentChange()                         //update attendance percentage in sidebar
                } else {
                    alert('Incorrect key!\nTry again.');
                }            
            }
        });
    }

    //function for attendance percent changes
    function percentChange() {
      let attendancePercent = presentDayCount / ClassDayCount * 100;
        let attendanceRate = document.getElementById('attendance-percentage');
        attendanceRate.textContent = `Attendance: ${attendancePercent}%`;
        if (attendancePercent == 100) {
          attendanceRate.style.color= 'rgb(45, 247, 45)';
        } else if (attendancePercent >= 50 && attendancePercent<=99) {
          attendanceRate.style.color= 'rgb(255, 255, 69)';
        }
    }


    //attendance keys for class days set by user
    localStorage.setItem('day1', 'ffff');
    localStorage.setItem('day2', 'ffff');
    localStorage.setItem('day3', 'ffff');
    localStorage.setItem('day4', 'ffff');
    localStorage.setItem('day5', 'ffff');
    localStorage.setItem('day6', 'ffff');
    localStorage.setItem('day7', 'ffff');
    localStorage.setItem('day8', 'ffff');
    localStorage.setItem('day9', 'ffff');
    localStorage.setItem('day10', 'ffff');

    // things to change when status change to "Present"
    function statusChange(statusSpan,submitButton,currentStudent,submittedDay){
      statusSpan.textContent = 'Present';
      statusSpan.style.color = 'rgb(22, 225, 22)';
      statusSpan.style.fontWeight = 'bold';
      submitButton.style.display = 'none';

      let effectedDay = `Day${submittedDay}`;
      currentStudent.studentAttendance[effectedDay] = 'Present';      
      localStorage.setItem('users', JSON.stringify(studentList)); //save the status in localStorage
    }

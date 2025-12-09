let hoursEl = document.getElementById("hoursInput");
let minutesEl = document.getElementById("minutesInput");
let convertBtnEl = document.getElementById("convertBtn");
let notificationEl = document.getElementById("notification-element");
let displayResult = document.getElementById("timeInSeconds");

function result(){
    let hoursValue = hoursEl.value;
    let hours = parseInt(hoursValue);
    

    let minutesValue = minutesEl.value;
    let minutes = parseInt(minutesValue);

    let timeSocnds = hours*3600+minutes*60;

    if(hoursValue===""){
        notificationEl.textContent="Please enter a valid number of Hours";
    }
    else if(minutesEl.value ===""){
        notificationEl.textContent="Please enter a valid number of Minutes";
    }else{
        displayResult.textContent=timeSocnds;
        displayResult.classList.add("display-style")
    }
}

convertBtnEl.addEventListener('click', result);
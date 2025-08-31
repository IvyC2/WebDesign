

function checkInput(){

    var userInput = document.getElementById("user-input").value;
    if(userInput == ""){
        alert("Please provide a phone number");
    }

    const numberCheck = /^(1\s?)?(\(\d{3}\)|\d{3})[-\s]?\d{3}[-\s]?\d{4}$/;
    const isNum = (msg) => (regex) => regex.test(msg);

    if (numberCheck.test(userInput)) {
       var checkResult = "Valid US number: " + userInput + "\n";
    } else {
       var checkResult = "Invalid US number: " + userInput + "\n";
    }
    document.getElementById("results-div").innerHTML = checkResult;
}


function cleanInput(){
    var userInput = document.getElementById("user-input");
    document.getElementById("results-div").innerHTML = "";
}
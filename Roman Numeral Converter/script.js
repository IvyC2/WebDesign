function convert(){
    var message = "";
    var num = document.getElementById("number").value;
    var outputValue = document.getElementById("output");
    const romanNumerals = [
        {symbol:"M", value:1000},
        {symbol:"CM", value:900},
        {symbol:"D", value:500},
        {symbol:"CD", value:400},
        {symbol:"C", value:100},
        {symbol:"XC", value:90},
        {symbol:"L", value:50},
        {symbol:"XL", value:40},
        {symbol:"X", value:10},
        {symbol:"IX", value:9},
        {symbol:"V", value:5},
        {symbol:"IV", value:4},
        {symbol:"I", value:1},
    ]
  
    if (num === ""){
        message = "Please enter a valid number";
        outputValue.style.color = "pink";
    }
    else if (num < 1){
        message = "Please enter a number greater than or equal to 1";
        outputValue.style.color = "pink";
    }
    else if (num > 3999){
        message = "Please enter a number less than or equal to 3999";
        outputValue.style.color = "pink";
    }
    else{
        for (let i = 0; i < romanNumerals.length; i ++){
            while (num >= romanNumerals[i].value){
                num -= romanNumerals[i].value;
                message += romanNumerals[i].symbol;
            }
        }

    }

    outputValue.innerHTML = message;

}
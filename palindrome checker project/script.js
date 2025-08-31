function checkWord(){
    // get content
    var textContent = document.getElementById("text-input").value;
    if (textContent == ""){
        alert("Please input a value");
    }
    
   
    const netContent1 = textContent.toLowerCase();
    
    const netContent2 = netContent1.replace(/[^a-zA-Z0-9]/g, '');
    
    console.log(netContent2);

    // check if is palindrome
    const contentLength = netContent2.length;
    console.log(contentLength);
    
    var contentBack = "";

    // for loop to check backward
    for (var i = contentLength - 1; i > -1 ; i = i - 1){
        contentBack += netContent2[i];
        console.log(contentBack);
    }
    console.log(contentBack);

    if (contentBack === netContent2){
        message = `${textContent} is a palindrome`;
    }
    else{
        message =  `${textContent} is not a palindrome`;
    }

    document.getElementById("resultDisplay").innerHTML = message;
}
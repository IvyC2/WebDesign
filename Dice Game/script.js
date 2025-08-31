const listOfAllDice = document.querySelectorAll(".die");
const scoreInputs = document.querySelectorAll("#score-options input");
const scoreSpans = document.querySelectorAll("#score-options span");
const roundElement = document.getElementById("current-round");
const rollsElement = document.getElementById("current-round-rolls");
const totalScoreElement = document.getElementById("total-score");
const scoreHistory = document.getElementById("score-history");
const rollDiceBtn = document.getElementById("roll-dice-btn");
const keepScoreBtn = document.getElementById("keep-score-btn");
const rulesContainer = document.querySelector(".rules-container");
const rulesBtn = document.getElementById("rules-btn");

let diceValuesArr = [];
let isModalShowing = false;
let score = 0;
let round = 1;
let rolls = 0;

const rollDice = () => {
  diceValuesArr = [];

  for (let i = 0; i < 5; i++) {
    const randomDice = Math.floor(Math.random() * 6) + 1;
    diceValuesArr.push(randomDice);
  };

  listOfAllDice.forEach((dice, index) => {
    dice.textContent = diceValuesArr[index];
  });
};

const updateStats = () => {
  rollsElement.textContent = rolls;
  roundElement.textContent = round;
};

const updateRadioOption = (index, score) => {
  scoreInputs[index].disabled = false;
  scoreInputs[index].value = score;
  scoreSpans[index].textContent = `, score = ${score}`;
};


const updateScore = (selectedValue, achieved) => {
    score += parseInt(selectedValue);
    totalScoreElement.textContent = score;
  
    scoreHistory.innerHTML += `<li>${achieved} : ${selectedValue}</li>`;
  };

const getHighestDuplicates = (diceValuesArr) =>{
    var threeKind = false;
    var fourKind = false;
    var allKind = false;
    const counterArray = [];
    
    for(var i = 0; i < diceValuesArr.length; i ++){
        var counter = 0;
        for(var j = 0; j < diceValuesArr.length; j ++){
            if(diceValuesArr[j] == diceValuesArr[i]){
                counter ++;
            }
        }
        counterArray.push(counter);
        console.log(counterArray);

    }

    var totalValue = 0;
    // calculate total score
    for(var i = 0; i < diceValuesArr.length; i ++){
        totalValue += diceValuesArr[i];
    }

    console.log(totalValue);


    // check all 4 conditions and update the radio
    for(var i = 0; i < counterArray.length; i ++){
    // three same
        if(counterArray[i] == 3){
            threeKind = true;
            updateRadioOption(0,totalValue);
        } else if(counterArray[i] == 4){
            fourKind = true;
            updateRadioOption(1,totalValue);
            threeKind = true;
            updateRadioOption(0,totalValue);            
        } else if(counterArray[i] == 5){
            allKind = true;
            updateRadioOption(2,totalValue);
            threeKind = true;
            updateRadioOption(0,totalValue);
            fourKind = true;
            updateRadioOption(1,totalValue);                        
        } else if (counterArray[i] <= 2){
            updateRadioOption(5,0);
        }
    }
    // detectFullHouse();

}

const detectFullHouse = (arr) => {
  var sameThree = false;
  var sameTwo = false;
  var counts = [];

  for(var i = 0; i < arr.length; i ++){
    var counter = 0;
    for(var j = 0; j < arr.length; j ++){
        if(arr[j] == arr[i]){
            counter ++;
        }
    }
    counts.push(counter);
    console.log(counts);

}



  for(var i = 0; i < counts.length; i ++){
    if(counts[i] == 3){
      sameThree = true;
    }else if (counts[i] == 2){
      sameTwo = true;
    }
  }

  if(sameThree && sameTwo){
    updateRadioOption(2,25);
  }
  updateRadioOption(5,0);
}


const resetRadioOptions = () => {
    scoreInputs.forEach((input) => {
        input.disabled = true;
        input.checked = false;
    });

    scoreSpans.forEach((span) => {
        span.textContent = "";
        
    })
}

const resetGame = () => {
  
  for(var i = 0; i < listOfAllDice.length; i ++){
    listOfAllDice[i].textContent = 0;
  }

  round = 1;
  rolls = 0;
  score = 0;
  totalScoreElement.textContent = score;
  rollsElement.textContent = 0;
  roundElement.textContent = 1;
  scoreHistory.textContent = "";
  resetRadioOptions();

}

const checkForStraights = (array) =>{
  // get the array value;
  console.log("the array value is " + array);

  // sort the array
  
  console.log(array.sort((a,b) => a - b));
  //
  let uniqueArray = [...new Set(array)].sort((a, b) => a - b);
  console.log(uniqueArray);

  // check if is straight

  var smallS = false;
  var largeS = false;
  var gapCounter = 0; 
  // check if every num gap 1
  for(var i = uniqueArray.length; i > 0; i --){
    if(uniqueArray[i] - uniqueArray[i - 1] == 1){
      gapCounter ++;
    }else if(uniqueArray[i] - uniqueArray[i - 1] != 1){
      gapCounter = 0;
    }
  }
  console.log(gapCounter);
  if(gapCounter >= 3){
    // small straight
    smallS = true;
    updateRadioOption(3,30);
  }else if(gapCounter >= 4){
    // large straight
    largeS = true;
    updateRadioOption(4,40);
  }

  updateRadioOption(5,0);  
}


rollDiceBtn.addEventListener("click", () => {
    resetRadioOptions();
  if (rolls === 3) {
    alert("You have made three rolls this round. Please select a score.");
  } else {
    rolls++;
    resetRadioOptions();
    rollDice();
    updateStats();
    getHighestDuplicates(diceValuesArr);
    detectFullHouse(diceValuesArr);
    checkForStraights(diceValuesArr);
    // updateScore(scoreInputs);

  }
});

rulesBtn.addEventListener("click", () => {
  isModalShowing = !isModalShowing;

  if (isModalShowing) {
    rulesBtn.textContent = "Hide rules";
    rulesContainer.style.display = "block";
  } else {
    rulesBtn.textContent = "Show rules";
    rulesContainer.style.display = "none";
  }
});




var currentTotal = 0;
keepScoreBtn.addEventListener("click", ()=>{
    
    var optionValue = document.querySelector('input[name="score-options"]:checked');
    if(optionValue == null){
        alert("You have made three rolls this round. Please select a score.");
    }else{
    //check if already round 6
    

      // get the selected score
      var selectedScore = optionValue.value;
      console.log(optionValue.value);

      // add this score to the total score
      currentTotal += Number(selectedScore);
      totalScoreElement.textContent = currentTotal;

      updateScore(selectedScore,optionValue.id);
      rolls = 0;
      round++;
      updateStats();
      resetRadioOptions();


    }

    if(round > 6){
      alert(`Total Score is ${currentTotal}`);
      resetGame();
      
  }

});


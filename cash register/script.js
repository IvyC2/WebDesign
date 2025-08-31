let price = 19.5;
let cid = [
  ['PENNY', 1.01],
  ['NICKEL', 2.05],
  ['DIME', 3.1],
  ['QUARTER', 4.25],
  ['ONE', 90],
  ['FIVE', 55],
  ['TEN', 20],
  ['TWENTY', 60],
  ['ONE HUNDRED', 100]
];

function showPrice(){
  var penny_display = document.getElementById("pennies");
  penny_display.innerHTML = cid[0][1];

  var nickel_display = document.getElementById("nickels");
  nickel_display.innerHTML = cid[1][1];

  var dime_display = document.getElementById("dimes");
  dime_display.innerHTML = cid[2][1];

  var quarter_display = document.getElementById("quarters");
  quarter_display.innerHTML = cid[3][1];

  var one_display = document.getElementById("ones");
  one_display.innerHTML = cid[4][1];

  var five_display = document.getElementById("fives");
  five_display.innerHTML = cid[5][1];

  var ten_display = document.getElementById("tens");
  ten_display.innerHTML = cid[6][1];

  var twenty_display = document.getElementById("twenties");
  twenty_display.innerHTML = cid[7][1];

  var hundred_display = document.getElementById("hundreds");
  hundred_display.innerHTML = cid[8][1];
}

function purchase(){
  var user_money = parseFloat(document.getElementById("cash").value);
  var changeDue = document.getElementById("change-due");
  var change = user_money - price;

  if(user_money < price){
    alert("Customer does not have enough money to purchase the item");
    return;
  }else if (user_money == price){
    changeDue.innerHTML = "No change due - customer paid with exact cash";
    return;
  } 
  
  let totalCid = cid.reduce((sum, coin) => sum + coin[1],0);
  totalCid = Math.round(totalCid * 100) / 100;

  console.log(totalCid);

  if (change === totalCid){
    let filteredChange = cid.filter(coin => coin[1] > 0).reverse();
    let changeString = filteredChange.map(coin => `${coin[0]}: $${coin[1].toFixed(2)}`).join(' ');
    changeDue.innerHTML = `Status: CLOSED ${changeString}`;
    return;
  }

  let changeArray = [];
  let currencyUnit = {
    "PENNY": 0.01,
    "NICKEL": 0.05,
    "DIME": 0.10,
    "QUARTER": 0.25,
    "ONE": 1.00,
    "FIVE": 5.00,
    "TEN": 10.00,
    "TWENTY": 20.00,
    "ONE HUNDRED": 100.00
  };

  for (let i = cid.length - 1; i >= 0; i--){
    let coinName = cid[i][0];
    let coinTotal = cid[i][1];
    let coinValue = currencyUnit[coinName];
    let coinToReturn = 0;

    while (change >= coinValue && coinTotal > 0){
      change -= coinValue;
      change = Math.round(change * 100) / 100;
      coinTotal -= coinValue;
      coinToReturn += coinValue;
    }

    if (coinToReturn > 0){
      changeArray.push(`${coinName}: $${coinToReturn.toFixed(2)}`);
    }
  }

    if (change > 0){
      changeDue.innerHTML = "Status: INSUFFICIENT_FUNDS";
    }else{
      changeDue.innerHTML = `Status: OPEN ${changeArray.join(' ')}`;
    }

}
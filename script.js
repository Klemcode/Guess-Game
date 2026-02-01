let maxTrial=4;
let count=0;
let positiveResponse="Congatulations!";
let negativeResponse="Oops!. Try again";
let empty="Sorry, field empty or contain non-number";

function checkOut() {

let newCount=count++;
let trialRmd= maxTrial-newCount;
let myRandom=Math.floor(Math.random()*10)+1;
let userGuess= parseFloat(document.getElementById("guessInput").value);
let inputValue=document.getElementById('guessInput').value;

if(userGuess===myRandom){
  alert(positiveResponse);
} else if(inputValue=='' || isNaN(inputValue)){
  newCount=count--
  alert(empty)
}

else 
  {alert(negativeResponse + ', Your guess remain '+trialRmd)};

  if (userGuess===myRandom || trialRmd===0) {
    btn.disabled = true;
  
  } else 
    {btn.disabled = false;
  }
 
};


(function(){
  let Userinput = document.getElementById("Inputdisplay");
  let form = document.getElementById("form");
  let submitbtn = document.getElementById("submitbtn");
  let startbtn = document.getElementById("startbtn");
  let span1 = document.getElementById("span1");
  let span2 = document.getElementById("span2");
  let span3 = document.getElementById("span3");

  let randomNumber = Math.floor(Math.random() * 100) + 1;
  let allguesses = [];
  let attempts = 3;

  form.addEventListener('submit', (e) => {
      e.preventDefault(); // Prevent page refresh
      let userInputValue = parseInt(Userinput.value);
      if(attempts > 0) {
          allguesses.push(userInputValue);
          attempts--; // decrement attempts
          if(userInputValue < randomNumber){
              span1.innerText = "Your Input is Low. Increase it.";
          }
          else if(userInputValue > randomNumber){
              span1.innerText = "Your Input is High. Decrease it.";
          }
          else{
              span1.innerText = "Congrats!! Your guess is correct";
              startbtn.disabled = false;
              submitbtn.disabled = true;
          }
          if(attempts === 0 && userInputValue !== randomNumber) {
              span1.innerText = `Game Over! The correct number was ${randomNumber}`;
              submitbtn.disabled = true;
              startbtn.disabled = false;
          }
          span1.style.fontSize = "22px";
          span1.style.color = "Blue";
          span2.style.fontSize="25px"
          span3.style.fontSize="25px"
          span2.innerText = "Your guesses: " + allguesses.join(", ")  ;
          span3.innerText="\nAttempts left: " + attempts;
        } 
      form.reset(); // Clear form input
  });

  startbtn.addEventListener('click', () => {
      span1.innerText = "";
      span2.innerText = "";
      span3.innerText = "";
      Userinput.value = "";
      startbtn.disabled = true;
      submitbtn.disabled = false;
      allguesses = [];
      attempts = 3;
      randomNumber = Math.floor(Math.random() * 100) + 1;
  });
})();

let yourScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const yourScorepara = document.querySelector("#user_score");
const compScorepara = document.querySelector("#comp_score");

const gencompchoice = () => {
      // rock paper scissors
      const options = ["rock", "paper", "scissors"];
      const randidx =  Math.floor(Math.random() * 3);
      return options[randidx];
}

const showWinner = (userwin) => {
    if(userwin){
         console.log("you win");
         msg.innerText = "you Win!";
         msg.style.backgroundColor = "green";
         yourScore++;
         yourScorepara.innerText = yourScore;
    }
    else {
        console.log("you lose");
        msg.innerText = "you Lose!";
        msg.style.backgroundColor = "red";
        compScore++;
        compScorepara.innerText = compScore;
}
}

const playgame = (userchoice) => {
      console.log("user choice = ", userchoice);
      // generate computer choice
      const compchoice = gencompchoice();
      console.log("comp choice = ", compchoice);
      if(userchoice === compchoice){
        console.log("game was draw");
        msg.innerText = "Game Was Draw, Play Again/";
        msg.style.backgroundColor = "#081b31";
      }  
      else {
        let userwin = true;
        if(userchoice === "rock"){
          userwin =   compchoice === "paper" ?  false : true;
        }

       else  if(userchoice === "paper"){
            userwin =   compchoice === "scissors" ?  false : true;
          }
      
      else {
        userwin =   compchoice === "rock" ?  false : true;
      }

      showWinner(userwin);

    }


}
choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });
});
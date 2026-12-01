let userScore = 0;
let compScore = 0;

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

let choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const drawGame = () =>{
    msg.innerText="Game was Draw. Play Again!";
    msg.style.backgroundColor = "#007DCC";
}
const genCompChoice =()=>{
    const options = ["rock","paper","scissor"];
    const randomIdx= Math.floor(Math.random() *3);
    return options[randomIdx];
}

const showWinner = (userWin, userChoice, compChoice) => {
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText=`You Win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor ="green";
    }else {
        compScore++;
        compScorePara.innerText = compScore;
        msg.innerText=(`you lose. ${compChoice} beats your ${userChoice}`);
        msg.style.backgroundColor ="red";
    }
};

const playGame = (userChoice) =>{
    const compChoice= genCompChoice();
    if(userChoice === compChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = compChoice === "paper" ? false : true;
        } else if(userChoice ==="paper"){
            userWin = compChoice === "scissor" ? false : true;
        } else {
            userWin = compChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, compChoice);
    }
};

choices.forEach((choice)=>{
    const userChoice = choice.getAttribute("id");
    choice.addEventListener("click", () =>{
        playGame (userChoice);

    })
})
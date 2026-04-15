let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector('#msg');

const userScorePara = document.querySelector("#user-score");
const compScorePara = document.querySelector("#comp-score");

const getCompChoice = () => {
    const options = ["rock","paper","scissors"];
    const randIdx = Math.floor(Math.random()*3); 
    return options[randIdx];
}

const drawGame = () =>{
    msg.innerText = "Game was draw.Play Again!";
    msg.style.backgroundColor = "#081b31";
}

const showWinner = (userwin,userchoice,compChoice) => {
    if(userwin){
        userscore++;
        userScorePara.innerText = userscore;
        msg.innerText = `You Win! Your ${userchoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
        compscore++;
        compScorePara.innerText = compscore;
        msg.innerText = `You Lost ! ${compChoice} beats  your ${userchoice}`;
        msg.style.backgroundColor = "red";
    }
}

const playGame = (userchoice) =>{
    const compChoice = getCompChoice();
    if(userchoice === compChoice){
        drawGame();
    }else{
        let userwin = true;
        if(userchoice ==="rock"){
            userwin = compChoice === "paper" ? false : true;
        }else if(userchoice === "paper"){
            userwin = compChoice === "scissors" ? false : true;
        }else {
            userwin =compChoice ==="rock" ? false : true;
        }
        showWinner(userwin,userchoice,compChoice);
    }
}
choices.forEach((choice) =>{
    choice.addEventListener("click", () =>{
        const userchoice = choice.getAttribute("id");
        playGame(userchoice)
    })
})

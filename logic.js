let choices = document.querySelectorAll(".choice");
let uScore = document.querySelector("#user-score");
let cScore = document.querySelector("#comp-score");
let msg = document.querySelector("#msg");
let userScore = 0;
let compScore = 0;
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});
const gameDraw = () => {
    msg.innerText = "Game is a Draw.Play again";
    msg.style.backgroundColor = "grey";
}
const showWinner = (userWin,compChoice) =>{
    if(compChoice === "image1"){
        compChoice = "Rock";
    }else if(compChoice === "image2"){
        compChoice = "Paper";
    }else{
        compChoice = "Scissor";
    }
    if(userWin===true){
        userScore++;
        uScore.innerText = userScore;
        msg.style.backgroundColor = "green";
        msg.innerText = `You win.Computer choice is ${compChoice}`;

    }else{
        compScore++;
        cScore.innerText = compScore;
        msg.style.backgroundColor = "red";
        msg.innerText = `You lost.Computer choice is ${compChoice}`;
    }
}
const playGame = (userChoice) => {
    // console.log("userChoice is ",userChoice);
    const compChoice = compGeneration();
    // console.log("compChoice is ",compChoice);

    if(compChoice === userChoice){
        gameDraw();
    }else{
        let userWin = true;
        if(userChoice === "image1"){
            userWin = compChoice === "image2" ? false : true;
        }else if(userChoice === "image2"){
            userWin = compChoice === "image3" ? false : true;
        }else{
            userWin = compChoice === "image1" ? false : true;
        }
        showWinner(userWin,compChoice);
    }
}
const compGeneration = () =>{
    const option = ["image1","image2","image3"];
    const rdnidx = Math.floor(Math.random()*3);
    return option[rdnidx];
}

    // script.js


function getComputerChoice() {     // function to get computer response
        
    let choice = Math.random() * 100;
        
    if(choice <= 33)
            return "rock";
    else if(choice>33 && choice <=66 )
            return "paper";
    else
            return "scissors";
    };
    


function getHumanChoice() {   // function to get human response 
    let input = prompt("Enter your choice(rock,paper or scissors):", "Player").toLowerCase();
        return input;
    };




function playRound(humanChoice,computerChoice) {     // function containing the main logic and respective scores
    if(humanChoice=="rock" && computerChoice=="rock") {
        console.log("Draw!"); }
    else if(humanChoice=="rock" && computerChoice=="paper") {
        console.log("Computer Won!, 1 Point to Computer");
        return computerScore++; }
    else if(humanChoice=="rock" && computerChoice=="scissors") {
        console.log("Player Won!, 1 Point to Player");
        return humanScore++; }
    else if(humanChoice=="paper" && computerChoice=="paper") {
        console.log("Draw!"); }
    else if(humanChoice=="paper" && computerChoice=="rock") {
        console.log("Player Won!, 1 Point to Player");
        return humanScore++; }
    else if(humanChoice=="paper" && computerChoice=="scissors") {
        console.log("Computer Won!, 1 Point to Computer");
        return computerScore++; }
    else if(humanChoice=="scissors" && computerChoice=="scissors") {
        console.log("Draw!"); }
    else if(humanChoice=="scissors" && computerChoice=="rock") {
        console.log("Computer Won!, 1 Point to Computer");
        return computerScore++; }
    else if(humanChoice=="scissors" && computerChoice=="paper") {
        console.log("Player Won!, 1 Point to Player");
        return humanScore++; }   

    
};


// main program

let humanScore = 0;
let computerScore = 0;
let j=0;

while(j<5)     // loop to play game for 5 rounds  
{
    let humanChoice = getHumanChoice();
    let computerChoice = getComputerChoice();
    console.log("Choice made by the Computer: " + computerChoice);
    console.log("Choice made by the Player: " + humanChoice); 
    playRound(humanChoice,computerChoice);
    j++;
}


// final winner declaration

if(humanScore > computerScore)
    console.log("Player Won the Game");
else if (humanScore < computerScore)
    console.log("Computer Won the Game");


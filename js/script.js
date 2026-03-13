"use strict";

window.addEventListener("load", initialize);

const TOTAL_CELLS = 30;
let gameBoard;
let wonMessage;
let startAgain;
let totalDingDingBottle = 0;
let foundDingDingBottle = 0;
let gameOver = false;
let newGame;
let aantalDindDindBottles;

function initialize() {
    gameBoard = document.querySelector("#game-board");
    wonMessage = document.querySelector("#won-field");
    startAgain = document.querySelector("#startAgain");
    aantalDindDindBottles = document.querySelector("#aantal");
    createBoard();
}

function createBoard() {
    totalDingDingBottle = 0;
    foundDingDingBottle = 0;
    gameOver = false;
    startAgain.textContent = "";
    gameBoard.textContent = "";

    for (let i = 0; i < TOTAL_CELLS; i++)
    {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        const randomNumber = Math.ceil(Math.random() * 101);

        cell.textContent = randomNumber;

        gameBoard.appendChild(cell);

        if (randomNumber % 2 == 0 && randomNumber % 3 == 0) totalDingDingBottle++;

        cell.addEventListener('click', () => doSomething(randomNumber, cell));
    }

    if (totalDingDingBottle === 0) createBoard();

    aantalDindDindBottles.classList.add("aantal");
    aantalDindDindBottles.textContent = `Aantal DingDingBottle: ${totalDingDingBottle}`;
}

function doSomething(randomNumber, cell) {
    if (gameOver) return;

    if (cell.classList.contains("clicked")) return;
    
    if (randomNumber % 2 == 0 && randomNumber % 3 == 0)
    {
        divisibleBy2AndBy3(cell);
    }
    else if (randomNumber % 2 == 0 && randomNumber % 3 != 0)
    {
        divisibleBy2NotBy3(cell);
    }
    else if (randomNumber % 2 != 0 && randomNumber % 3 == 0)
    {
        divisibleBy3NotBy2(cell);
    }
    else
    {
        allTheRest(cell);
    }

    cell.classList.add("clicked");
}

function divisibleBy2NotBy3(cell) {
    cell.classList.add("ding");
}

function divisibleBy2AndBy3(cell) {
    cell.classList.add("dingdingbottle");
    foundDingDingBottle++;

    if (foundDingDingBottle === totalDingDingBottle) 
    {
        wonMessage.textContent = "Proficiat! Je hebt alle DingDingBottle-getallen gevonden!";
        gameOver = true;

        newGame = document.createElement("button");
        newGame.classList.add("newGame");
        
        newGame.textContent = "Nieuw spel";
        startAgain.appendChild(newGame);
        
        newGame.addEventListener('click', playAgain);
    }
}

function divisibleBy3NotBy2(cell) {
    cell.classList.add("bottle");
}

function allTheRest(cell){
    cell.classList.add("nummer");
}

function playAgain() {
    gameBoard.textContent = "";
    wonMessage.textContent = "";
    startAgain.textContent = "";
    createBoard();
}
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
let progressMessage;
let aantalDingDingBottles;

function initialize() {
    gameBoard = document.querySelector("#game-board");
    wonMessage = document.querySelector("#won-field");
    startAgain = document.querySelector("#startAgain");
    aantalDingDingBottles = document.querySelector("#aantal");
    progressMessage = document.querySelector("#progress");
    createBoard();
}

function createBoard() {
    totalDingDingBottle = 0;
    foundDingDingBottle = 0;
    gameOver = false;
    startAgain.textContent = "";
    gameBoard.textContent = "";
    wonMessage.textContent = "";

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

    if (totalDingDingBottle === 0) return createBoard();

    aantalDingDingBottles.textContent = `Aantal DingDingBottle: ${totalDingDingBottle}`;

    progressMessage.textContent = `Gevonden: ${foundDingDingBottle} / ${totalDingDingBottle}`;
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
    progressMessage.textContent = `Gevonden: ${foundDingDingBottle} / ${totalDingDingBottle}`;

    if (foundDingDingBottle === totalDingDingBottle) 
    {
        finishGame();
    }
}

function divisibleBy3NotBy2(cell) {
    cell.classList.add("bottle");
}

function allTheRest(cell){
    cell.classList.add("nummer");
}

function finishGame() {
    wonMessage.textContent = "Proficiat! Je hebt alle DingDingBottle-getallen gevonden!";
    gameOver = true;

    newGame = document.createElement("button");
    newGame.classList.add("newGame");
    newGame.textContent = "Nieuw spel";

    startAgain.appendChild(newGame);
    
    newGame.addEventListener('click', playAgain);
}

function playAgain() {
    gameBoard.textContent = "";
    wonMessage.textContent = "";
    startAgain.textContent = "";
    createBoard();
}
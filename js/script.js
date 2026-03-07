"use strict";

window.addEventListener("load", initialize);

const TOTAL_CELLS = 30;
let gameBoard;

function initialize() {
    gameBoard = document.querySelector("#game-board");
    createBoard();
}

function createBoard() {
    for (let i = 0; i < TOTAL_CELLS; i++)
    {
        const cell = document.createElement("div");
        cell.classList.add("cell");

        const randomNumber = Math.ceil(Math.random() * 101);

        cell.textContent = randomNumber;

        gameBoard.appendChild(cell);

        cell.addEventListener('click', () => doSomething(randomNumber, cell));
    }
}

function doSomething(randomNumber, cell) {
    if (cell.classList.contains("clicked"))
    {
        return;
    }
    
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
}

function divisibleBy3NotBy2(cell) {
    cell.classList.add("bottle");
}

function allTheRest(cell){
    cell.classList.add("nummer");
}
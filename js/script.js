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
    if (randomNumber % 2 == 0 && randomNumber % 3 != 0)
    {
        divisibleBy2(cell);
    }
}

function divisibleBy2(cell) {
    cell.classList.add("yellow");
}
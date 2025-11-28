import { WebSocket } from "ws";
import { Chess } from 'chess.js'
import { isThisTypeNode } from "typescript";
import { GAME_OVER, MOVE } from "./messages.js";


export class Game {
    public player1 : WebSocket;
    public player2 : WebSocket;
    public board : Chess;
    public startTime : Date;
    public moves : String[];

    constructor(player1:WebSocket, player2:WebSocket){
        this.player1 = player1;
        this.player2 = player2;
        this.board = new Chess();
        this.moves = [];
        this.startTime = new Date();
    }

    startGame() {
    // Player 1 = white
        const player1Msg = JSON.stringify({
            type: "GAME_START",
            payload: {
                color: "white"
            }
        });

        // Player 2 = black
        const player2Msg = JSON.stringify({
            type: "GAME_START",
            payload: {
                color: "black"
            }
        });

        this.player1.send(player1Msg);  
        this.player2.send(player2Msg);
        console.log("game started")
    }


    makeMove(socket: WebSocket, move: { from: string; to: string }) {
        console.log(move)
        // Determine how many moves have been made
        const moveCount = this.board.history().length;

        // Validate player's turn
        const isPlayer1Turn = moveCount % 2 === 0;
        const isPlayer2Turn = moveCount % 2 === 1;

        if (isPlayer1Turn && socket !== this.player1) {
            return; // Not player 1's turn
        }

        if (isPlayer2Turn && socket !== this.player2) {
            return; // Not player 2's turn
        }

        // Attempt the move
        try{
            const result = this.board.move(move);
        if (!result) {
            console.log("illegal moveeeee")
            return; // Illegal move
        }
        
        // Prepare message
        const message = JSON.stringify({
            type: MOVE,
            payload: move
        });
        
        // Broadcast updated board state to both players
        console.log(message)
        this.player1.send(message);
        this.player2.send(message);
        
        // Optional: handle game over
        if (this.board.isGameOver()) {
            const winner = this.board.turn() === "w" ? "black" : "white";
            
            const gameOverMessage = JSON.stringify({
                type: GAME_OVER,
                payload: { winner }
            });
            
            this.player1.send(gameOverMessage);
            this.player2.send(gameOverMessage);
            console.log("game over")
        }
    }catch(e){
        // console.log(e)
        return;
        }
        
    }




}
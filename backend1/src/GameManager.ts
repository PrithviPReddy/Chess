import type { WebSocket } from "ws";
import { Game } from "./Game.js";
import { INIT_GAME, MOVE } from "./messages.js"

export class GameManager {
    private games: Game[];
    private pendingUser: WebSocket | null;
    private users: WebSocket[];
    constructor(){
        this.games = [];
        this.users = [];
        this.pendingUser = null;
    }


    addUser(socket:WebSocket){
        this.users.push(socket)
        this.addHandler(socket)
    }

    removeUser(socket:WebSocket){

    }


    private addHandler(socket : WebSocket){
        socket.on("message",(data)=>{
            const message = JSON.parse(data.toString());
            console.log(message)
            

            if (message.type === INIT_GAME){ 
                if (this.pendingUser){
                    //start a game
                    console.log("other player joined")
                    const game  = new Game(this.pendingUser,socket); 
                    this.games.push(game);
                    game.startGame();
                    this.pendingUser = null
                }else{
                    console.log("one player joined")
                    this.pendingUser = socket;
                }

            }

            if(message.type === MOVE){
                console.log("inside move")
                const game = this.games.find(game => game.player1 === socket ||  game.player2 === socket)
                if (game){
                    game.makeMove(socket,message.payload);
                }
            }

        })
    }

}
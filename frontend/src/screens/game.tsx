import { Button } from "../components/Button";
import { ChessBoard } from "../components/ChessBoard";
import { useSocket } from "../hooks/useSocket";
import { GAME_OVER, INIT_GAME, MOVE } from "../../../backend1/src/messages";
import { useEffect, useState } from "react";
import { Chess } from "chess.js";

export const Game = () => {
    const socket = useSocket();
    const [chess , setChess] = useState(new Chess())
    const [board, setBoard] = useState(chess.board());
    const [started , setStarted] = useState(false);

    useEffect(() =>{
        if(!socket){
            return;
        }
        socket.onmessage = (event) =>{
            const message = JSON.parse(event.data);
            console.log(message);

            switch (message.type){
                case  INIT_GAME:
                    setChess(new Chess())
                    setBoard(chess.board())
                    setStarted(true)
                    console.log("game initialized");
                    break;
                case MOVE:
                    const move = message.payload;
                    chess.move(move);
                    setBoard(chess.board());
                    console.log("Move made");
                    break;
                case GAME_OVER:
                    console.log("Game Over ");
                    break;

            }

        }
    },[socket])


    if (!socket){return <div>Contecting....</div>}

  return (
    <div className="justify-center flex">
      <div className="pt-8 max-w-screen-lg w-full">
        <div className="grid grid-cols-6 gap-4 w-full">
          <div className="col-span-4 bg-red-200 w-full">
            <ChessBoard board={board} socket={socket} />
          </div>
          <div className="col-span-2 bg-green-200 w-full flex justify-center h-200">
            <div className="pt-80">
                    {!started &&<Button onClick={() => {
                    socket.send(JSON.stringify({
                        type : INIT_GAME
                    }))
                }} > Play </Button>}
            </div>
            
          </div>
        </div>
      </div>
    </div>
  );
};

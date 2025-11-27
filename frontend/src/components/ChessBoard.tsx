import type { Color, PieceSymbol, Square } from "chess.js";
import { useState } from "react";
import { MOVE } from "../../../backend1/src/messages";



export const ChessBoard = ({
  board,socket
}: {
  board: ({
    square: Square;
    type: PieceSymbol;
    color: Color;
  } | null)[][];
  socket : WebSocket;
}) => {

    const [from,setFrom] = useState<null | Square>(null);
    const [to,setTo] = useState<null | Square>(null);





    const pieceToImage = (square: { type: string; color: string }) => {
        const colorPrefix = square.color === "b" ? "b" : "w";

        const typeMap: Record<string, string> = {
            p: "p",  // pawn
            n: "n",  // knight
            b: "b",  // bishop
            r: "r",  // rook
            q: "q",  // queen
            k: "k",  // king
        };

        return `${colorPrefix}${typeMap[square.type]}`;
        };

    


    return (
        <div className="text-white-200">
        {board.map((row, i) => {
            return (
            <div key={i} className="flex justify-center">
                {row.map((square, j) => {
                    const file = String.fromCharCode(97 + (j % 8)); // A-H
                    const rank = String(8 - i);                     // 1-8

                    const squareRep = `${file}${rank}` as Square;

                return (
                    <div
                    onClick={()=>{
                        if(!from){
                            setFrom(square?.square ?? null);
                        } else{
                            // setTo(square?.square ?? null);
                            socket.send(JSON.stringify({
                                type:MOVE,
                                payload:{
                                    from ,
                                    to : squareRep
                                }
                            }))
                            setFrom(null)

                            console.log(from ,squareRep )
                        }
                    }}
                    key={j}
                    className={`w-24 h-24 ${
                            (i + j) % 2 === 0 ? "bg-green-500" : "bg-green-200"
                            } flex justify-center items-center`}>
                        <div className="w-full justify-center flex h-full">
                            <div className="h-full justify-center flex flex-col">
                                {
                                square ? (
                                    <img
                                    className="w-14"
                                    src={`/${pieceToImage(square)}.png`}
                                    />
                                ) : null
                                }
                            </div>
                        </div>


                    </div>
                );
                })}
            </div>
            );
        })}
        </div>
    );
};

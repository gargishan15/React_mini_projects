import { useState } from "react"

export default function LudoBoard(){

    let [moves, setMoves] = useState({blue: 0, red: 0, green: 0, yellow: 0});
    let [count, setCount] = useState(0); 
    

   let blueUpdate = ()=>{
    
    console.log(moves);
    setMoves({...moves, blue: moves.blue+=1});
   }

      let yellowUpdate = ()=>{
    
    console.log(moves);
    setMoves({...moves, yellow: moves.yellow+=1});
   }
      let redUpdate = ()=>{
    
    console.log(moves);
    setMoves({...moves, red: moves.red+=1});
   }

      let greenUpdate = ()=>{
    
    console.log(moves);
    setMoves({...moves, green: moves.green+=1});
   }


    return (
        <div>
            <p>Game Begins!</p>
            <div className="board">
                <p>Blue Moves = {moves.blue} </p>
                <button style={{backgroundColor: "blue"}} onClick={blueUpdate}>+1</button>
                <p>Red Moves = {moves.red} </p>
                <button style={{backgroundColor: "red"}} onClick={redUpdate}>+1</button>
                <p>Yellow Moves = {moves.yellow}</p>
                <button style={{backgroundColor: "yellow", color: "black"}} onClick={yellowUpdate}>+1</button>
                <p>Green Moves = {moves.green}</p>
                <button style={{backgroundColor: "green"}} onClick={greenUpdate}>+1</button>
            </div>
        </div>
    )
}
import { useState } from "react";
import "./App.css";

function App() {

  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXTurn, setIsXTurn] = useState(true);
  const [winner, setWinner] = useState(null);
  const [winnerLine, setWinnerLine] = useState([]);
  const [score, setScore] = useState({ X: 0, O: 0 });
  const [lastWinner, setLastWinner] = useState("");

  const patterns = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
  ];

  const checkWinner = (squares) => {

    for (let pattern of patterns) {

      const [a,b,c] = pattern;

      if(
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ){
        return { player: squares[a], line: pattern };
      }
    }

    return null;
  };

  const handleClick = (index) => {

    if(board[index] || winner) return;

    const newBoard = [...board];

    newBoard[index] = isXTurn ? "X" : "O";

    setBoard(newBoard);

    const result = checkWinner(newBoard);

    if(result){

      setWinner(result.player);
      setWinnerLine(result.line);
      setLastWinner(result.player);

      setScore(prev => ({
        ...prev,
        [result.player]: prev[result.player] + 1
      }));

    } else {

      setIsXTurn(!isXTurn);
    }
  };

  const draw = !winner && board.every(cell => cell !== null);

  const resetBoard = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setWinnerLine([]);
    setIsXTurn(true);
  };

  const resetScore = () => {
    setScore({ X:0 , O:0 });
    setLastWinner("");
  };

  return (
    <div className="app">

      <div className="game-card">

        <h1 className="title">🎮 XO Tic Tac Toe</h1>

        <div className="scoreboard">
          <div>❌ X : {score.X}</div>
          <div>⭕ O : {score.O}</div>
        </div>

        <div className="status">

          {winner && `🏆 Winner : ${winner}`}
          {!winner && !draw && `Turn : ${isXTurn ? "X" : "O"}`}
          {draw && "🤝 Match Draw"}

        </div>

        <div className="board">

          {board.map((cell,index)=>{

            const highlight = winnerLine.includes(index);

            return(
              <div
                key={index}
                className={`cell ${highlight ? "winner-cell" : ""}`}
                onClick={()=>handleClick(index)}
              >
                {cell}
              </div>
            )

          })}

        </div>

        {lastWinner && (
          <div className="history">
            Last Winner : {lastWinner}
          </div>
        )}

        <div className="btn-group">

          <button className="btn" onClick={resetBoard}>
            Restart Game
          </button>

          <button className="btn reset-score" onClick={resetScore}>
            Reset Score
          </button>

        </div>

      </div>

    </div>
  );
}

export default App;
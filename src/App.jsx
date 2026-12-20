import { useState } from 'react'

function Square({ value, onSquareClick }) {
  return (
    <button className="square" onClick={onSquareClick}>
      {value}
    </button>
  );
}

function Board({ xIsNext, squares, onPlay }) {
  function handleClick(i) {
    // tidak di jalankan ketika isi kotak sudah 
    // ada atau berhenti jika ada yang menang
    if (squares[i] || calculateWinner(squares)) return;

    const nextSquares = squares.slice();
    nextSquares[i] = xIsNext ? 'X' : 'O';


    onPlay(nextSquares);
  }

  // keluar nama pemenang 
  const winner = calculateWinner(squares);
  let status = '';
  if (winner) {
    status = 'Winner: ' + winner;
  } else {
    status = 'Next Player: ' + (xIsNext ? 'X' : 'O');
  }

  return (
    <>
      <div className='status'>{status}</div>
      <div className="board">
        <Square value={squares[0]} onSquareClick={() => handleClick(0)} />
        <Square value={squares[1]} onSquareClick={() => handleClick(1)} />
        <Square value={squares[2]} onSquareClick={() => handleClick(2)} />
        <Square value={squares[3]} onSquareClick={() => handleClick(3)} />
        <Square value={squares[4]} onSquareClick={() => handleClick(4)} />
        <Square value={squares[5]} onSquareClick={() => handleClick(5)} />
        <Square value={squares[6]} onSquareClick={() => handleClick(6)} />
        <Square value={squares[7]} onSquareClick={() => handleClick(7)} />
        <Square value={squares[8]} onSquareClick={() => handleClick(8)} />
      </div>
    </>
  );
}

export default function game() {
  const [xIsNext, setXIsNext] = useState(true);
  const [history, setHistory] = useState([Array(9).fill(null)])
  // state untuk sekarang kita ada di move berapa agar ada penyimpnan nya 
  const [currentMove, setCurrentMove] = useState(0);
  const currentSquares = history[currentMove]

  // fungsi yang dimana kita mau lompat kemana  
  function jumpTo(nextMove) {
    setCurrentMove(nextMove);
    // tentukan giliran nya 
    setXIsNext(nextMove % 2 === 0);
  }

  // fungsi untuk menghandle setiap keadaan 
  function handlePlay(nextSquares) {
    // agar tidak numpuk
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
      ; setHistory(nextHistory);
    setCurrentMove(nextHistory.length - 1)
    //switch giliran pemain 
    setXIsNext(!xIsNext);
  }

  // tombol yang meyimpan rangkaian tombol, setiap keadaan nya 
  const moves = history.map((squares, move) => {
    let description = '';
    if (move > 0) {
      description = 'go to move #' + move;
    } else {
      description = 'go to game start';
    }

    // buat map setiap looping mengembalikkan sebuah komponen 
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    )
  })

  return (
    <div className='game'>
      <div className='game-board'>
        {/* props */}
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  );
}




// fungsi siapa yang akan menang
function calculateWinner(squares) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
  ];

  // logika nya 
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];

    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a]
    }
  }

  return false
}

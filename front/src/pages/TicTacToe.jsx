import { useState } from 'react';
import axios from 'axios';
import '../styles/Games.css';
import { useNavigate } from 'react-router-dom';

const TicTacToe = ({ onBack }) => {
  const [step, setStep] = useState('setup');
  const [form, setForm] = useState({ player1: '', player2: '', symbol: 'X' });
  const navigate = useNavigate();


  const [board, setBoard] = useState(Array(9).fill(null));
  const [gameId, setGameId] = useState(null);
  const [currentTurnSymbol, setCurrentTurnSymbol] = useState('X');
  const [winner, setWinner] = useState(null);
  const [player1Symbol, setPlayer1Symbol] = useState('X');
  const [player2Symbol, setPlayer2Symbol] = useState('O');
  const [player1, setPlayer1] = useState('');
  const [player2, setPlayer2] = useState('');

  const token = localStorage.getItem('token');

  const handleStartGame = async (customForm = null) => {
    try {
      const data = customForm || form;
      const res = await axios.post("http://localhost:5000/game/start", {
        player1: data.player1,
        player2: data.player2,
        player1Symbol: data.symbol
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const game = res.data.game;
      setGameId(game.id);
      setBoard(JSON.parse(game.board));
      setCurrentTurnSymbol(game.currentTurnSymbol);
      setPlayer1Symbol(game.player1Symbol);
      setPlayer2Symbol(game.player2Symbol);
      setPlayer1(game.player1);
      setPlayer2(game.player2);
      setStep('game');
    } catch (err) {
      console.error('Error starting game:', err);
    }
  };

  const handleClick = async (i) => {
    if (board[i] || winner) return;

    try {
      const res = await axios.post("http://localhost:5000/game/move", {
        gameId,
        index: i,
        symbol: currentTurnSymbol
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      const game = res.data.game;
      setBoard(JSON.parse(game.board));
      setCurrentTurnSymbol(game.currentTurnSymbol);
      setWinner(game.winner);
    } catch (err) {
      console.error('Error playing move:', err);
    }
  };

  const resetAll = () => {
    setStep('setup');
    setForm({ player1: '', player2: '', symbol: 'X' });
    setBoard(Array(9).fill(null));
    setGameId(null);
    setWinner(null);
    setCurrentTurnSymbol('X');
  };

  const playAgain = () => {
    setBoard(Array(9).fill(null));
    setWinner(null);
    setCurrentTurnSymbol(player1Symbol);
    handleStartGame({ player1, player2, symbol: player1Symbol });
  };

  const isDraw = board.every(square => square) && !winner;

  const getCurrentPlayer = () => {
    return currentTurnSymbol === player1Symbol ? player1 : player2;
  };

  if (step === 'setup') {
    return (
      <div className="tictactoe-container">
        <h2 className="game-title">Start Game</h2>
        <div className="form-group">
          <label>Player 1 Name:</label>
          <input
            type="text"
            value={form.player1}
            onChange={(e) => setForm({ ...form, player1: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Player 2 Name:</label>
          <input
            type="text"
            value={form.player2}
            onChange={(e) => setForm({ ...form, player2: e.target.value })}
          />
        </div>
        <div className="form-group">
          <label>Choose Player 1 Symbol:</label>
          <select
            value={form.symbol}
            onChange={(e) => setForm({ ...form, symbol: e.target.value })}
          >
            <option value="X">X</option>
            <option value="O">O</option>
          </select>
        </div>
        <button className="restart-btn" onClick={() => handleStartGame()}>
          Start Game
        </button>
        <button className="back-btn" onClick={onBack}>
          ← Back
        </button>
      </div>
    );
  }

  return (
    <div className="tictactoe-container">
      <div className="game-header">
        <h2 className="game-title">Tic Tac Toe</h2>
        <button className="back-btn" onClick={onBack}>← Games</button>
      </div>

      <div className="game-status">
        {winner ? (
          <p className="winner-message">Player {winner === player1Symbol ? player1 : player2} wins!</p>
        ) : isDraw ? (
          <p className="winner-message">It's a draw!</p>
        ) : (
          <p>Turn: <strong>{getCurrentPlayer()} ({currentTurnSymbol})</strong></p>
        )}
      </div>

      <div className="board">
        {board.map((square, i) => (
          <button
            key={i}
            className={`cell ${square?.toLowerCase()}`}
            onClick={() => handleClick(i)}
          >
            {square}
          </button>
        ))}
      </div>

      <div className="action-buttons">
        <button className="restart-btn" onClick={playAgain}>
          Play Again
        </button>
        <button className="restart-btn" onClick={resetAll}>
          New Game
        </button>
        <button className="back-btn" onClick={()=>navigate("/")}>
          Home
        </button>
      </div>
    </div>
  );
};

export default TicTacToe;

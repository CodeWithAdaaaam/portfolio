import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Chess } from "chess.js";
import ChessEngine from "../lib/ChessEngine";
import pieces from "../data/chessPieces";
import SEO from "../components/SEO";
import "../styles/Play.css";

// Faithful reconstruction of the recovered Play chunk: play White against the
// Stockfish engine (served as /redoxchess.js). The original also had an AI chat
// panel calling a /api/chat backend — removed here since that serverless
// function was not recoverable.
export default function Play() {
  const [game, setGame] = useState(() => new Chess());
  const [selectedSquare, setSelectedSquare] = useState(null);
  const [legalMoves, setLegalMoves] = useState([]);
  const [moveHistory, setMoveHistory] = useState([]);
  const [capturedWhite, setCapturedWhite] = useState([]); // white pieces black has taken
  const [capturedBlack, setCapturedBlack] = useState([]); // black pieces white has taken
  const [isFlipped, setIsFlipped] = useState(false);
  const [lastMove, setLastMove] = useState(null);
  const [status, setStatus] = useState("");
  const [playerColor] = useState("w");
  const [isThinking, setIsThinking] = useState(false);
  const engineRef = useRef(null);

  const files = isFlipped
    ? ["h", "g", "f", "e", "d", "c", "b", "a"]
    : ["a", "b", "c", "d", "e", "f", "g", "h"];
  const ranks = isFlipped
    ? ["1", "2", "3", "4", "5", "6", "7", "8"]
    : ["8", "7", "6", "5", "4", "3", "2", "1"];

  const updateStatus = useCallback((g) => {
    if (g.isCheckmate()) {
      setStatus(g.turn() === "w" ? "Checkmate! Black wins!" : "Checkmate! White wins!");
    } else if (g.isDraw()) {
      if (g.isStalemate()) setStatus("Draw by stalemate");
      else if (g.isThreefoldRepetition()) setStatus("Draw by repetition");
      else if (g.isInsufficientMaterial()) setStatus("Draw by insufficient material");
      else setStatus("Draw");
    } else if (g.isCheck()) {
      setStatus(g.turn() === "w" ? "White is in check!" : "Black is in check!");
    } else {
      setStatus(g.turn() === "w" ? "White's turn" : "Black's turn");
    }
  }, []);

  useEffect(() => {
    updateStatus(game);
  }, [game, updateStatus]);

  // Boot the engine once.
  useEffect(() => {
    (async () => {
      engineRef.current = new ChessEngine();
      await engineRef.current.init();
    })();
    return () => {
      engineRef.current?.quit();
    };
  }, []);

  // When it's Black's turn, ask the engine for a move.
  useEffect(() => {
    if (game.turn() === "b" && !game.isGameOver() && engineRef.current) {
      setIsThinking(true);
      engineRef.current.setPosition(game.fen());
      engineRef.current.getBestMove((move) => {
        const from = move.substring(0, 2);
        const to = move.substring(2, 4);
        makeMove(from, to);
        setIsThinking(false);
      }, 12);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [game]);

  const getPiece = (square) => game.get(square) || null;

  const makeMove = (from, to) => {
    try {
      const next = new Chess(game.fen());
      const move = next.move({ from, to, promotion: "q" });
      if (move) {
        if (move.captured) {
          if (move.color === "w") setCapturedBlack((prev) => [...prev, move.captured]);
          else setCapturedWhite((prev) => [...prev, move.captured]);
        }
        setMoveHistory((prev) => [
          ...prev,
          { from: move.from, to: move.to, piece: move.piece, captured: move.captured, san: move.san },
        ]);
        setLastMove({ from, to });
        setGame(next);
        setSelectedSquare(null);
        setLegalMoves([]);
      }
    } catch {
      setSelectedSquare(null);
      setLegalMoves([]);
    }
  };

  const resetGame = () => {
    setGame(new Chess());
    setSelectedSquare(null);
    setLegalMoves([]);
    setMoveHistory([]);
    setCapturedWhite([]);
    setCapturedBlack([]);
    setLastMove(null);
    setStatus("White's turn");
    setIsFlipped(false);
  };

  const handleSquareClick = (square) => {
    if (isThinking || game.turn() !== "w") return;
    const piece = getPiece(square);
    if (selectedSquare) {
      if (legalMoves.includes(square)) {
        makeMove(selectedSquare, square);
      } else if (piece && piece.color === game.turn()) {
        setSelectedSquare(square);
        setLegalMoves(game.moves({ square, verbose: true }).map((m) => m.to));
      } else {
        setSelectedSquare(null);
        setLegalMoves([]);
      }
    } else if (piece && piece.color === game.turn()) {
      setSelectedSquare(square);
      setLegalMoves(game.moves({ square, verbose: true }).map((m) => m.to));
    }
  };

  const isLightSquare = (file, rank) =>
    ("abcdefgh".indexOf(file) + (parseInt(rank) - 1)) % 2 === 1;

  const renderPiece = (piece) => {
    if (!piece) return null;
    const key = `${piece.color}${piece.type.toUpperCase()}`;
    const svg = pieces[key];
    return svg ? (
      <div className="chess-piece" dangerouslySetInnerHTML={{ __html: svg }} />
    ) : null;
  };

  const renderCaptured = (list, color) =>
    list.map((type, i) => {
      const key = `${color}${type.toUpperCase()}`;
      const svg = pieces[key];
      return (
        <div
          className="captured-piece"
          key={i}
          dangerouslySetInnerHTML={{ __html: svg || "" }}
        />
      );
    });

  const groupedMoves = (() => {
    const rows = [];
    for (let i = 0; i < moveHistory.length; i += 2) {
      rows.push({
        moveNum: Math.floor(i / 2) + 1,
        white: moveHistory[i]?.san || "",
        black: moveHistory[i + 1]?.san || "",
      });
    }
    return rows;
  })();

  return (
    <div className="play-page">
      <SEO
        title="Play Chess — Adam Ezziyara"
        description="Play a game of chess against a Stockfish engine on Adam Ezziyara's portfolio."
        path="/play"
      />
      <div className="play-header">
        <Link to="/" className="back-button" data-cursor="disable">
          ← Back to Home
        </Link>
      </div>
      <div className="chess-container">
        <div className="chess-board-section">
          <div className="player-bar opponent-bar">
            <div className="player-info">
              <div className="player-avatar">
                <span>♟️</span>
              </div>
              <div className="player-details">
                <span className="player-name">Stockfish</span>
                <span className="player-rating">
                  {isThinking ? "🤔 Thinking..." : "AI Opponent"}
                </span>
              </div>
            </div>
            <div className="captured-pieces">{renderCaptured(capturedWhite, "w")}</div>
          </div>

          <div className="chess-board-wrapper">
            <div className="chess-board">
              {ranks.map((rank) =>
                files.map((file) => {
                  const square = `${file}${rank}`;
                  const piece = getPiece(square);
                  const light = isLightSquare(file, rank);
                  const isSelected = selectedSquare === square;
                  const isLegal = legalMoves.includes(square);
                  const isLast = lastMove && (lastMove.from === square || lastMove.to === square);
                  const inCheck =
                    game.isCheck() &&
                    piece?.type === "k" &&
                    piece?.color === game.turn();
                  return (
                    <div
                      className={`chess-square ${light ? "light" : "dark"} ${
                        isSelected ? "selected" : ""
                      } ${isLast ? "last-move" : ""} ${inCheck ? "in-check" : ""}`}
                      onClick={() => handleSquareClick(square)}
                      data-cursor="disable"
                      key={square}
                    >
                      {file === (isFlipped ? "h" : "a") && (
                        <span className="coord-rank">{rank}</span>
                      )}
                      {rank === (isFlipped ? "8" : "1") && (
                        <span className="coord-file">{file}</span>
                      )}
                      {renderPiece(piece)}
                      {isLegal && (
                        <div className={"move-indicator " + (piece ? "capture" : "")} />
                      )}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          <div className="player-bar player-bar-bottom">
            <div className="player-info">
              <div className="player-avatar">
                <span>👤</span>
              </div>
              <div className="player-details">
                <span className="player-name">You</span>
                <span className="player-rating">
                  {playerColor === "w" ? "White" : "Black"}
                </span>
              </div>
            </div>
            <div className="captured-pieces">{renderCaptured(capturedBlack, "b")}</div>
          </div>
        </div>

        <div className="chess-side-panel right-panel">
          <div className="game-status">
            <span className={game.isCheck() ? "check" : ""}>{status}</span>
          </div>
          <div className="move-history">
            <div className="move-history-header">Moves</div>
            <div className="move-history-list">
              {groupedMoves.map((row, i) => (
                <div className="move-row" key={i}>
                  <span className="move-num">{row.moveNum}.</span>
                  <span className="move-white">{row.white}</span>
                  <span className="move-black">{row.black}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="game-controls">
            <button onClick={resetGame} className="control-btn" data-cursor="disable">
              New Game
            </button>
            <button
              onClick={() => {
                if (moveHistory.length > 0) {
                  window.confirm("Start new game?") && (resetGame(), setIsFlipped((f) => !f));
                } else {
                  setIsFlipped((f) => !f);
                }
              }}
              className="control-btn"
              data-cursor="disable"
            >
              Flip Board
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

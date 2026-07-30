// Thin wrapper around the Stockfish web worker (served as /redoxchess.js).
// Speaks UCI: sends "uci"/"isready" and reads "bestmove <move>" responses.
// Faithful reconstruction from the recovered Play chunk.
export default class ChessEngine {
  constructor() {
    this.engine = null;
    this.onMoveCallback = null;
    this._isReady = false;
  }

  get isReady() {
    return this._isReady;
  }

  async init() {
    return new Promise((resolve) => {
      this.engine = new Worker("/redoxchess.js");
      this.engine.onmessage = (e) => {
        const msg = e.data;
        if (msg === "readyok") {
          this._isReady = true;
          resolve();
        } else if (typeof msg === "string" && msg.startsWith("bestmove")) {
          const move = msg.split(" ")[1];
          this.onMoveCallback && this.onMoveCallback(move);
        }
      };
      this.send("uci");
      this.send("isready");
    });
  }

  send(cmd) {
    this.engine && this.engine.postMessage(cmd);
  }

  setPosition(fen) {
    this.send(`position fen ${fen}`);
  }

  getBestMove(callback, depth = 15) {
    this.onMoveCallback = callback;
    this.send(`go depth ${depth}`);
  }

  stop() {
    this.send("stop");
  }

  quit() {
    if (this.engine) {
      this.send("quit");
      this.engine.terminate();
      this.engine = null;
    }
  }
}

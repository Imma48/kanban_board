import React from "react";
import "./App.css";
import { BoardProvider } from "./context/BoardProvider";
import { Board } from "./components/Board";

function App() {
  return (
    <BoardProvider>
      <Board />
    </BoardProvider>
  );
}

export default App;

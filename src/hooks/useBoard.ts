import React from "react";
import { BoardContext, type BoardContextType } from "../context/BoardContext";

export const useBoard = (): BoardContextType => {
  const context = React.useContext(BoardContext);
  if (!context) {
    throw new Error("useBoard must be within a BoardProvider");
  }
  return context;
};

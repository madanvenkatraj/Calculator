import React, { useState } from "react";
import "./Calculator.css";

export default function Calculator() {
  const [expr, setExpr] = useState("");
  const [result, setResult] = useState("");

  const handleClick = (value) => {
    if (value === "C") {
      setExpr("");
      setResult("");
    } else if (value === "⌫") {
      setExpr(expr.slice(0, -1));
    } else if (value === "=") {
      try {
        const safeExpr = expr.replace(/×/g, "*").replace(/÷/g, "/");
        const evalResult = Function(`"use strict"; return (${safeExpr})`)();
        setResult(evalResult);
        setExpr(String(evalResult));
      } catch {
        setResult("Error");
      }
    } else {
      setExpr(expr + value);
    }
  };

  const buttons = [
    ["C", "⌫", "÷", "×"],
    ["7", "8", "9", "-"],
    ["4", "5", "6", "+"],
    ["1", "2", "3", "="],
    ["0", ".", "(", ")"],
  ];

  return (
    <div className="calculator-wrapper">
      <div className="calculator">
        <div className="display">
          <div className="expression">{expr || "0"}</div>
          <div className="result">{result ? `= ${result}` : ""}</div>
        </div>
        <div className="buttons">
          {buttons.flat().map((btn, i) => (
            <button
              key={i}
              onClick={() => handleClick(btn)}
              className={[
                "btn",
                ["÷", "×", "-", "+", "="].includes(btn) ? "op" : "",
                btn === "C" ? "clear" : "",
                btn === "⌫" ? "back" : "",
              ].join(" ")}
            >
              {btn}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

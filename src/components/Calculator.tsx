"use client";

import { useState } from "react";

type Operation = "add" | "subtract" | "multiply" | "divide";

interface HistoryEntry {
  a: number;
  b: number;
  operation: Operation;
  result: number;
}

const operationSymbols: Record<Operation, string> = {
  add: "+",
  subtract: "−",
  multiply: "×",
  divide: "÷",
};

export default function Calculator() {
  const [display, setDisplay] = useState("0");
  const [firstOperand, setFirstOperand] = useState<number | null>(null);
  const [operation, setOperation] = useState<Operation | null>(null);
  const [waitingForSecond, setWaitingForSecond] = useState(false);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleNumber = (num: string) => {
    setError(null);
    if (waitingForSecond) {
      setDisplay(num);
      setWaitingForSecond(false);
    } else {
      setDisplay(display === "0" ? num : display + num);
    }
  };

  const handleDecimal = () => {
    if (waitingForSecond) {
      setDisplay("0.");
      setWaitingForSecond(false);
      return;
    }
    if (!display.includes(".")) {
      setDisplay(display + ".");
    }
  };

  const handleOperation = (op: Operation) => {
    setError(null);
    setFirstOperand(parseFloat(display));
    setOperation(op);
    setWaitingForSecond(true);
  };

  const handleEquals = async () => {
    if (firstOperand === null || operation === null) return;
    const secondOperand = parseFloat(display);

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/calculate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ a: firstOperand, b: secondOperand, operation }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Calculation failed");
        setLoading(false);
        return;
      }

      const result = data.result as number;
      setDisplay(String(parseFloat(result.toFixed(10))));
      setHistory((prev) => [
        { a: firstOperand, b: secondOperand, operation, result },
        ...prev.slice(0, 9),
      ]);
      setFirstOperand(null);
      setOperation(null);
      setWaitingForSecond(false);
    } catch {
      setError("Network error");
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setFirstOperand(null);
    setOperation(null);
    setWaitingForSecond(false);
    setError(null);
  };

  const handleBackspace = () => {
    if (display.length > 1) {
      setDisplay(display.slice(0, -1));
    } else {
      setDisplay("0");
    }
  };

  const handleToggleSign = () => {
    setDisplay(String(parseFloat(display) * -1));
  };

  const handlePercent = () => {
    setDisplay(String(parseFloat(display) / 100));
  };

  const btnBase =
    "flex items-center justify-center rounded-2xl text-xl font-semibold h-16 w-full transition-all duration-150 active:scale-95 select-none cursor-pointer";

  return (
    <div className="flex flex-col lg:flex-row gap-6 w-full max-w-2xl">
      {/* Calculator */}
      <div className="bg-gray-900 rounded-3xl p-5 shadow-2xl w-full max-w-xs mx-auto">
        {/* Display */}
        <div className="mb-4 text-right px-2">
          {operation && firstOperand !== null && (
            <div className="text-gray-500 text-sm h-5">
              {firstOperand} {operationSymbols[operation]}
            </div>
          )}
          <div
            className={`text-white font-light overflow-hidden ${
              display.length > 10 ? "text-2xl" : "text-4xl"
            }`}
          >
            {error ? (
              <span className="text-red-400 text-2xl">{error}</span>
            ) : (
              display
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="grid grid-cols-4 gap-3">
          {/* Row 1 */}
          <button
            onClick={handleClear}
            className={`${btnBase} bg-gray-500 hover:bg-gray-400 text-black col-span-1`}
          >
            AC
          </button>
          <button
            onClick={handleToggleSign}
            className={`${btnBase} bg-gray-500 hover:bg-gray-400 text-black`}
          >
            +/−
          </button>
          <button
            onClick={handlePercent}
            className={`${btnBase} bg-gray-500 hover:bg-gray-400 text-black`}
          >
            %
          </button>
          <button
            onClick={() => handleOperation("divide")}
            className={`${btnBase} ${
              operation === "divide"
                ? "bg-white text-orange-500"
                : "bg-orange-500 hover:bg-orange-400 text-white"
            }`}
          >
            ÷
          </button>

          {/* Row 2 */}
          {["7", "8", "9"].map((n) => (
            <button
              key={n}
              onClick={() => handleNumber(n)}
              className={`${btnBase} bg-gray-700 hover:bg-gray-600 text-white`}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleOperation("multiply")}
            className={`${btnBase} ${
              operation === "multiply"
                ? "bg-white text-orange-500"
                : "bg-orange-500 hover:bg-orange-400 text-white"
            }`}
          >
            ×
          </button>

          {/* Row 3 */}
          {["4", "5", "6"].map((n) => (
            <button
              key={n}
              onClick={() => handleNumber(n)}
              className={`${btnBase} bg-gray-700 hover:bg-gray-600 text-white`}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleOperation("subtract")}
            className={`${btnBase} ${
              operation === "subtract"
                ? "bg-white text-orange-500"
                : "bg-orange-500 hover:bg-orange-400 text-white"
            }`}
          >
            −
          </button>

          {/* Row 4 */}
          {["1", "2", "3"].map((n) => (
            <button
              key={n}
              onClick={() => handleNumber(n)}
              className={`${btnBase} bg-gray-700 hover:bg-gray-600 text-white`}
            >
              {n}
            </button>
          ))}
          <button
            onClick={() => handleOperation("add")}
            className={`${btnBase} ${
              operation === "add"
                ? "bg-white text-orange-500"
                : "bg-orange-500 hover:bg-orange-400 text-white"
            }`}
          >
            +
          </button>

          {/* Row 5 */}
          <button
            onClick={() => handleNumber("0")}
            className={`${btnBase} bg-gray-700 hover:bg-gray-600 text-white col-span-1`}
          >
            0
          </button>
          <button
            onClick={handleDecimal}
            className={`${btnBase} bg-gray-700 hover:bg-gray-600 text-white`}
          >
            .
          </button>
          <button
            onClick={handleBackspace}
            className={`${btnBase} bg-gray-700 hover:bg-gray-600 text-white`}
          >
            ⌫
          </button>
          <button
            onClick={handleEquals}
            disabled={loading}
            className={`${btnBase} bg-orange-500 hover:bg-orange-400 text-white disabled:opacity-50`}
          >
            {loading ? "…" : "="}
          </button>
        </div>
      </div>

      {/* History Panel */}
      <div className="bg-gray-900 rounded-3xl p-5 shadow-2xl w-full max-w-xs mx-auto lg:max-w-none lg:w-64">
        <h2 className="text-gray-400 text-sm font-semibold uppercase tracking-widest mb-3">
          History
        </h2>
        {history.length === 0 ? (
          <p className="text-gray-600 text-sm text-center mt-4">
            No calculations yet
          </p>
        ) : (
          <ul className="space-y-2">
            {history.map((entry, i) => (
              <li
                key={i}
                className="bg-gray-800 rounded-xl px-3 py-2 text-sm"
              >
                <span className="text-gray-400">
                  {entry.a} {operationSymbols[entry.operation]} {entry.b}
                </span>
                <span className="text-white font-semibold"> = {entry.result}</span>
              </li>
            ))}
          </ul>
        )}
        {history.length > 0 && (
          <button
            onClick={() => setHistory([])}
            className="mt-3 w-full text-xs text-gray-500 hover:text-gray-300 transition-colors"
          >
            Clear history
          </button>
        )}
      </div>
    </div>
  );
}

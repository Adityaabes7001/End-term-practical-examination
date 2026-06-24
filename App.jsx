import { useState } from "react";

function App() {
  const [number, setNumber] = useState("");
  const [factorial, setFactorial] = useState(null);

  const calculateFactorial = () => {
    const n = parseInt(number);

    if (isNaN(n) || n < 0) {
      setFactorial("Please enter a valid non-negative number");
      return;
    }

    let result = 1;

    for (let i = 1; i <= n; i++) {
      result *= i;
    }

    setFactorial(result);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f4f4f4",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: "350px",
        }}
      >
        <h1>Factorial Calculator</h1>

        <input
          type="number"
          placeholder="Enter a number"
          value={number}
          onChange={(e) => setNumber(e.target.value)}
          style={{
            width: "90%",
            padding: "10px",
            fontSize: "16px",
            marginBottom: "15px",
            borderRadius: "5px",
            border: "1px solid #ccc",
          }}
        />

        <br />

        <button
          onClick={calculateFactorial}
          style={{
            padding: "10px 20px",
            fontSize: "16px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Calculate
        </button>

        {factorial !== null && (
          <h2 style={{ marginTop: "20px" }}>
            Result: {factorial}
          </h2>
        )}
      </div>
    </div>
  );
}

export default App;
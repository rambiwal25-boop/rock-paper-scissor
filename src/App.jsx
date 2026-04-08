import { useState } from "react";

function App() {
  const [myChoice, setChoice] = useState("");
  const [compChoice, setCompChoice] = useState("");
  const [result, setResult] = useState("");

  const choices = ["rock", "paper", "scissors"];

  const playGame = (choice) => {
    const randomChoice = choices[Math.floor(Math.random() * 3)];
    setChoice(choice);
    setCompChoice(randomChoice);

    if (choice === randomChoice) {
      setResult("It's a Draw!");
    } else if (
      (choice === "rock" && randomChoice === "scissors") ||
      (choice === "paper" && randomChoice === "rock") ||
      (choice === "scissors" && randomChoice === "paper")
    ) {
      setResult("You Win!");
    } else {
      setResult("You Lose!");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Rock Paper Scissors</h1>

      <div style={{ margin: "20px" }}>
        <button onClick={() => playGame("rock")}>🪨 Rock</button>
        <button onClick={() => playGame("paper")}>📄 Paper</button>
        <button onClick={() => playGame("scissors")}>✂️ Scissors</button>
      </div>

      <h2>Your Choice: {myChoice}</h2>
      <h2>Computer Choice: {compChoice}</h2>
      <h2>{result}</h2>
    </div>
  );
}

export default App;
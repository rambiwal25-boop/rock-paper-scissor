import { useState } from "react";

function App() {
  const [userChoice, setUserChoice] = useState("");
  const [computerChoice, setComputerChoice] = useState("");
  const [result, setResult] = useState("");
  const [rounds, setRounds] = useState(0);

  const choices = ["rock", "paper", "scissors"];

  const playGame = (choice) => {
    const randomChoice = choices[Math.floor(Math.random() * 3)];

    setUserChoice(choice);
    setComputerChoice(randomChoice);
    setRounds((prev) => prev + 1);

    if (choice === randomChoice) {
      setResult("It's a Draw 🤝");
    } else if (
      (choice === "rock" && randomChoice === "scissors") ||
      (choice === "paper" && randomChoice === "rock") ||
      (choice === "scissors" && randomChoice === "paper")
    ) {
      setResult("You Win 🎉");
    } else {
      setResult("Computer Wins 💻");
    }
  };

  const resetGame = () => {
    setUserChoice("");
    setComputerChoice("");
    setResult("");
    setRounds(0);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Rock Paper Scissors</h1>

      <h2>Rounds Played: {rounds}</h2>

      <div style={{ margin: "20px" }}>
        <button onClick={() => playGame("rock")}>🪨 Rock</button>
        <button onClick={() => playGame("paper")}>📄 Paper</button>
        <button onClick={() => playGame("scissors")}>✂️ Scissors</button>
      </div>

      <h3>Your Choice: {userChoice}</h3>
      <h3>Computer Choice: {computerChoice}</h3>

      <h2>{result}</h2>

      <button
        onClick={resetGame}
        style={{
          marginTop: "20px",
          padding: "10px 20px",
          fontSize: "16px",
        }}
      >
        🔄 Reset Game
      </button>
    </div>
  );
}

export default App;
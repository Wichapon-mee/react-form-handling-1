import { useState } from "react";
import "./App.css";

function App() {
  const [greeting, setGreeting] = useState("Greeting Message");
  const [input, setInput] = useState("");

  return (
    <div className="App">
      <div className="greeting-container">{greeting}</div>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={() => setGreeting(input)}>Update text</button>
    </div>
  );
}

export default App;
import "./App.css";
import {useState} from "react";

function App() {
  const [greetingMessage, setGreeting] = useState("Greeting Message");
  const [inputMessage, setInputMessage] = useState("");

  return (
    <div className="App">
      <div className="greeting-container">{greetingMessage}</div>
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input 
          id="greeting-message" 
          type="text" 
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={() => setGreeting(inputMessage) }>Update text</button>
      </div>
    </div>
  );
}

export default App;

import { useState } from "react";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const askQuestion = async () => {
    if (!question.trim()) return;

    setLoading(true);
    setAnswer("");

    try {
      const response = await fetch("https://pdfchatbotrag-g6afgmc5epctggc6.southindia-01.azurewebsites.net/ask", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ question })
      });

      const data = await response.json();
      setAnswer(data.answer);
    } catch (error) {
      setAnswer("Error connecting to backend");
    }

    setLoading(false);
  };

  return (
    <div style={{ padding: 40 }}>
      <h2>RAG Chatbot (Azure)</h2>

      <input
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
        placeholder="Type your question here..."
        style={{ width: 400, padding: 8 }}
      />

      <br /><br />

      <button onClick={askQuestion}>
        {loading ? "Thinking..." : "Submit"}
      </button>

      <p>
        <b>Answer:</b><br />
        {answer}
      </p>
    </div>
  );
}

export default App;

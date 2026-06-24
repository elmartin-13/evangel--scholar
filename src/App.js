import { useState } from "react";

function App() {
  // This is "state" - it remembers which section is active
  const [activeSection, setActiveSection] = useState("welcome");
  // Our flashcard data - this is an "array" of information
  const studyCards = [
    {
      id: 1,
      question: "What is the Great Commission?",
      answer:
        "Jesus' command to 'go and make disciples of all nations' (Matthew 28:19)",
    },
    {
      id: 2,
      question: "What does 'grace' mean?",
      answer: "God's undeserved favor and love toward us",
    },
    {
      id: 3,
      question: "Who founded Evangel University?",
      answer: "The Assemblies of God in 1955",
    },
    {
      id: 4,
      question: "Name for Psalms 35 and 69",
      answer: "Imprecatory Psalms",
    },
  ];

  // Add these new state variables
  const [currentCard, setCurrentCard] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  return (
    <div
      style={{
        backgroundColor: "#7f1d1d",
        color: "white",
        minHeight: "100vh",
        padding: "20px",
      }}
    >
      {/* Header - always shows */}
      <div style={{ textAlign: "center", marginBottom: "30px" }}>
        <h1 style={{ fontSize: "48px", marginBottom: "10px" }}>
          Evangel Scholar
        </h1>
        <p style={{ fontSize: "18px" }}>
          "In all your ways acknowledge Him, and He will direct your paths" -
          Proverbs 3:6
        </p>
      </div>

      {/* Navigation Buttons */}
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "10px",
          marginBottom: "30px",
        }}
      >
        <button
          onClick={() => setActiveSection("welcome")}
          style={{
            padding: "10px 20px",
            backgroundColor:
              activeSection === "welcome" ? "white" : "transparent",
            color: activeSection === "welcome" ? "#7f1d1d" : "white",
            border: "2px solid white",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Welcome
        </button>

        <button
          onClick={() => setActiveSection("flashcards")}
          style={{
            padding: "10px 20px",
            backgroundColor:
              activeSection === "flashcards" ? "white" : "transparent",
            color: activeSection === "flashcards" ? "#7f1d1d" : "white",
            border: "2px solid white",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Study Cards
        </button>

        <button
          onClick={() => setActiveSection("timer")}
          style={{
            padding: "10px 20px",
            backgroundColor:
              activeSection === "timer" ? "white" : "transparent",
            color: activeSection === "timer" ? "#7f1d1d" : "white",
            border: "2px solid white",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Study Timer
        </button>

        <button
          onClick={() => setActiveSection("chat")}
          style={{
            padding: "10px 20px",
            backgroundColor: activeSection === "chat" ? "white" : "transparent",
            color: activeSection === "chat" ? "#7f1d1d" : "white",
            border: "2px solid white",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Study Chat
        </button>
      </div>

      {/* Content that changes based on which button is clicked */}
      <div
        style={{
          backgroundColor: "rgba(255,255,255,0.1)",
          padding: "30px",
          borderRadius: "10px",
          textAlign: "center",
        }}
      >
        {activeSection === "welcome" && (
          <div>
            <h2>Welcome to Elise's Study App!</h2>
            <p>Click the buttons above to explore different sections.</p>
            <p>You're learning how to make interactive websites!</p>
          </div>
        )}

        {activeSection === "flashcards" && (
          <div>
            <h2> 📚 Elise's Cards</h2>
            <p>This is where you'll create digital flashcards.</p>
            <p>Coming soon: Add your own study questions!</p>
          </div>
        )}
        {activeSection === "flashcards" && (
          <div>
            <h2>📚 Study Cards</h2>
            <p>Click the card to flip it and see the answer!</p>

            {/* The actual flashcard */}
            <div
              style={{
                backgroundColor: "rgba(255,255,255,0.2)",
                padding: "40px",
                borderRadius: "15px",
                margin: "20px 0",
                minHeight: "200px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                border: "2px solid rgba(255,255,255,0.3)",
              }}
              onClick={() => setShowAnswer(!showAnswer)}
            >
              <div style={{ textAlign: "center" }}>
                <h3 style={{ marginBottom: "15px", color: "#ff69b4" }}>
                  {showAnswer ? "Answer:" : "Question:"}
                </h3>
                <p style={{ fontSize: "20px", lineHeight: "1.5" }}>
                  {showAnswer
                    ? studyCards[currentCard].answer
                    : studyCards[currentCard].question}
                </p>
                <p
                  style={{
                    fontSize: "14px",
                    marginTop: "20px",
                    opacity: "0.8",
                  }}
                >
                  {showAnswer ? "Click to see question" : "Click to see answer"}
                </p>
              </div>
            </div>

            {/* Navigation buttons */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginTop: "20px",
              }}
            >
              <button
                onClick={() => {
                  setCurrentCard(Math.max(0, currentCard - 1));
                  setShowAnswer(false);
                }}
                disabled={currentCard === 0}
                style={{
                  padding: "10px 20px",
                  backgroundColor: currentCard === 0 ? "#666" : "white",
                  color: currentCard === 0 ? "#ccc" : "#7f1d1d",
                  border: "none",
                  borderRadius: "5px",
                  cursor: currentCard === 0 ? "not-allowed" : "pointer",
                }}
              >
                ← Previous
              </button>

              <span
                style={{
                  backgroundColor: "rgba(255,255,255,0.2)",
                  padding: "10px 20px",
                  borderRadius: "5px",
                }}
              >
                Card {currentCard + 1} of {studyCards.length}
              </span>

              <button
                onClick={() => {
                  setCurrentCard(
                    Math.min(studyCards.length - 1, currentCard + 1)
                  );
                  setShowAnswer(false);
                }}
                disabled={currentCard === studyCards.length - 1}
                style={{
                  padding: "10px 20px",
                  backgroundColor:
                    currentCard === studyCards.length - 1 ? "#666" : "white",
                  color:
                    currentCard === studyCards.length - 1 ? "#ccc" : "#7f1d1d",
                  border: "none",
                  borderRadius: "5px",
                  cursor:
                    currentCard === studyCards.length - 1
                      ? "not-allowed"
                      : "pointer",
                }}
              >
                Next →
              </button>
            </div>
          </div>
        )}
        {activeSection === "timer" && (
          <div>
            <h2>⏰ Elise's Timer</h2>
            <p>This will help you focus during study time.</p>
            <p>Coming soon: A 25-minute study timer with prayer breaks!</p>
          </div>
        )}

        {activeSection === "chat" && (
          <div>
            <h2>💬 Elise's Chat</h2>
            <p>This will be your AI study assistant.</p>
            <p>Coming soon: Ask questions and get help with your studies!</p>
          </div>
        )}
      </div>

      <div style={{ textAlign: "center", marginTop: "30px" }}>
        <p>Day 2 - Now with interactive buttons! 🎉</p>
        <p>
          Current section: <strong>{activeSection}</strong>
        </p>
      </div>
    </div>
  );
}

export default App;

import { useState, useEffect } from "react";

const LyricsTypewriter = () => {
  const lyrics = [
    "Tere mere sapne sabhi",
    "Tere mere sapne sabhi",
    "Band aankhon ke taale mein hain",
    "Chaabi kahan dhoondhe bata",
    "Woh chaand ke pyaale mein hain",
    "Phir bhi sapne kar dikhaun sach toh",
    "Kehna bas yehi...",
    "Main tere kaabil hoon ya Tere kaabil nahi",
    "Main tere kaabil hoon ya Tere kaabil nahi"
  ];

  const delays = [0.3, 0.3, 0.4, 0.3, 0.3, 0.3, 0.8, 0.1, 0.1];

  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const loadTimer = setTimeout(() => {
      setShowContent(true);
    }, 3000);

    return () => clearTimeout(loadTimer);
  }, []);

  useEffect(() => {
    if (!showContent) return; // lyrics tab se start hon jab loading khatam ho

    if (currentLine >= lyrics.length) return;

    const timer = setTimeout(() => {
      if (currentChar < lyrics[currentLine].length) {
        setCurrentChar((prev) => prev + 1);
      } else {
        setCurrentLine((prev) => prev + 1);
        setCurrentChar(0);
      }
    }, 60);

    return () => clearTimeout(timer);
  }, [currentLine, currentChar, lyrics, showContent]);

  return (
    <div
      style={{
        fontFamily: "monospace",
        background: "#090909ff",
        color: "rgba(6, 244, 65, 1)",
        padding: "40px",
        minHeight: "100vh",
        width: "100vw",
        fontSize: "22px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      <style>{`
        @keyframes moveCar {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(100vw);
          }
        }

        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 5px rgba(7, 253, 106, 1);
          }
          50% {
            text-shadow: 0 0 20px rgba(255, 255, 255, 0.8),
                         0 0 30px rgba(255, 255, 255, 0.6);
          }
        }

        @keyframes fadeIn {
          from {
            opacity: 1;
          }
          to {
            opacity: 5;
          }
        }

        .car-animation {
          animation: moveCar 3s linear;
          font-size: 60px;
          position: fixed;
          top: 60%;
          left: 0;
          z-index: 10;
        }

        .glow {
          animation: glow 2s ease-in-out infinite;
        }

        .fade-in {
          animation: fadeIn 1s ease-in;
        }

        .logo-3d {
          font-size: 48px;
          font-weight: 900;
          letter-spacing: 4px;
          color: #0f0;
          text-shadow:
            1px 1px 0 #0a0,
            2px 2px 0 #070,
            3px 3px 0 #040,
            4px 4px 0 #020,
            5px 5px 10px rgba(0, 0, 0, 0.8);
          margin-bottom: 24px;
        }
      `}</style>

      {!showContent ? (
        <>
          <div className="Glob-animation">🌐</div>
          <div
            style={{
              fontSize: "24px",
              marginTop: "5px",
              color: "#0f0",
            }}
          >
            Ruko Jara Sabar Karo...
          </div>
        </>
      ) : (
        <>
          {/* 3D text logo */}
          <div className="logo-3d glow">💗</div>

          {/* Optional subtitle */}
          <div
            style={{
              fontSize: "18px",
              marginBottom: "30px",
              opacity: 0.8,
            }}
            className="fade-in"
          >
            
          </div>

          {lyrics.slice(0, currentLine).map((line, i) => (
            <div key={i} className="fade-in">
              {line}
            </div>
          ))}

          {currentLine < lyrics.length && (
            <div className="fade-in">
              {lyrics[currentLine].slice(0, currentChar)}
              <span style={{ color: "#0f0" }}>|</span>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default LyricsTypewriter;
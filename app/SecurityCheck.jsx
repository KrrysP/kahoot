"use client"

import { useEffect, useState } from "react";

export default function SecurityCheck() {
  const [status, setStatus] = useState("Analyzing device...");
  const [showContinueButton, setShowContinueButton] = useState(false);
  const [buttonHover, setButtonHover] = useState(false);

  useEffect(() => {
    const step1 = setTimeout(() => {
      setStatus("Suspicious activity detected...");
    }, 2000);

    const step2 = setTimeout(() => {
      setStatus("Just kidding. You're safe 😄.   ");
    }, 5000);

    const step3 = setTimeout(() => {
      setShowContinueButton(true);
    }, 5500);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
      clearTimeout(step3);
    };
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>Running Security Scan...</h2>
        <p>{status}</p>

        {showContinueButton && (
          <a
            href="https://www.kahoot.it"
            target="_blank"
            rel="noopener noreferrer"
            style={{ ...styles.button, ...styles.link, ...(buttonHover ? styles.buttonHover : {}) }}
            onMouseEnter={() => setButtonHover(true)}
            onMouseLeave={() => setButtonHover(false)}
          >
            Continue to the Kahoot
          </a>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#111",
    color: "#00ff66",
    fontFamily: "monospace",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  box: {
    border: "2px solid #00ff66",
    padding: "30px",
    textAlign: "center",
  },
  button: {
    marginTop: "24px",
    padding: "12px 24px",
    fontFamily: "monospace",
    fontSize: "1rem",
    color: "#00ff66",
    backgroundColor: "#111",
    border: "2px solid #00ff66",
    cursor: "pointer",
    transition: "color 0.2s, background-color 0.2s",
  },
  link: {
    textDecoration: "none",
    display: "inline-block",
  },
  buttonHover: {
    color: "#111",
    backgroundColor: "#00ff66",
  },
};

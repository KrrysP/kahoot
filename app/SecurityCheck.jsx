"use client"

import { useEffect, useState } from "react";

export default function SecurityCheck() {
  const [status, setStatus] = useState("Analyzing device...");

  useEffect(() => {
    const step1 = setTimeout(() => {
      setStatus("Suspicious activity detected...");
    }, 2000);

    const step2 = setTimeout(() => {
      setStatus("Just kidding. You're safe 😄");
    }, 5000);

    return () => {
      clearTimeout(step1);
      clearTimeout(step2);
    };
  }, []);

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2>Running Security Scan...</h2>
        <p>{status}</p>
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
};

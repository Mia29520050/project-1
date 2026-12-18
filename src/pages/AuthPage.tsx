import React, { useState } from "react";
import { Link } from "react-router-dom";
import { LoomLogo } from "../components/LoomLogo";

interface AuthPageProps {
  mode: "login" | "signup";
}

export const AuthPage: React.FC<AuthPageProps> = ({ mode }) => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const isSignup = mode === "signup";

  return (
    <main
      style={{
        minHeight: "calc(100vh - 180px)",
        backgroundColor: "#F8F8F8",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "64px 24px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "440px",
          backgroundColor: "#FFFFFF",
          borderRadius: "28px",
          padding: "40px 34px",
          boxShadow: "var(--shadow-thd)",
          border: "1px solid var(--ds-border)",
        }}
      >
        <div style={{ marginBottom: "26px" }}>
          <LoomLogo />
        </div>

        <h1 className="heading-lg" style={{ marginBottom: "8px" }}>
          {isSignup ? "Create your free Loom account" : "Sign in to Loom"}
        </h1>
        <p style={{ margin: "0 0 24px", fontSize: "14.5px", color: "var(--lns-color-grey6)" }}>
          {isSignup
            ? "Record and share your first video in seconds."
            : "Welcome back! Choose a sign-in method below."}
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "22px" }}>
          {["Continue with Google", "Continue with Microsoft", "Continue with Slack"].map((btn) => (
            <button
              key={btn}
              type="button"
              onClick={() => setSubmitted(true)}
              className="btn-pill btn-outline"
              style={{ width: "100%", padding: "12px 18px" }}
            >
              {btn}
            </button>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "22px",
            color: "var(--lns-color-grey6)",
            fontSize: "12.5px",
          }}
        >
          <span style={{ flex: 1, height: "1px", backgroundColor: "var(--ds-border)" }} />
          <span>OR</span>
          <span style={{ flex: 1, height: "1px", backgroundColor: "var(--ds-border)" }} />
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (email.trim()) setSubmitted(true);
          }}
          style={{ display: "flex", flexDirection: "column", gap: "14px" }}
        >
          <label style={{ fontSize: "13.5px", fontWeight: 600 }}>
            Work email
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@company.com"
              style={{
                marginTop: "6px",
                width: "100%",
                padding: "12px 14px",
                borderRadius: "10px",
                border: "1.5px solid var(--ds-border-input)",
                fontSize: "15px",
              }}
            />
          </label>
          <button type="submit" className="btn-pill btn-primary" style={{ width: "100%" }}>
            {isSignup ? "Continue with Email" : "Sign In"}
          </button>
        </form>

        {submitted && (
          <div
            style={{
              marginTop: "18px",
              padding: "12px 14px",
              borderRadius: "12px",
              backgroundColor: "#E9F2FE",
              color: "#1868DB",
              fontSize: "13.5px",
              fontWeight: 600,
            }}
          >
            Demo workspace ready{email ? ` for ${email}` : ""}! Explore the{" "}
            <Link to="/webcam-mic-test" style={{ textDecoration: "underline" }}>
              Webcam &amp; Mic Test
            </Link>{" "}
            or{" "}
            <Link to="/screen-recorder" style={{ textDecoration: "underline" }}>
              Screen Recorder
            </Link>
            .
          </div>
        )}

        <div style={{ marginTop: "22px", textAlign: "center", fontSize: "14px", color: "var(--lns-color-grey6)" }}>
          {isSignup ? (
            <>
              Already have an account?{" "}
              <Link to="/login" style={{ color: "#1868DB", fontWeight: 600 }}>
                Sign in
              </Link>
            </>
          ) : (
            <>
              New to Loom?{" "}
              <Link to="/signup" style={{ color: "#1868DB", fontWeight: 600 }}>
                Get Loom for free
              </Link>
            </>
          )}
        </div>
      </div>
    </main>
  );
};

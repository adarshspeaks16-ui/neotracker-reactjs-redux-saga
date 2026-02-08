import React from "react";
import "./CompanionTheme.css";

class OnboardingGuide extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isOpen: !localStorage.getItem('onboarding_completed'),
      currentStep: 0
    };
  }

  steps = [
    {
      title: "Welcome to Cosmic Watch! 🛸",
      description: "Your calm, intelligent companion for understanding near-Earth asteroids without fear.",
      icon: "🌍"
    },
    {
      title: "The Verdict System",
      description: "Each asteroid gets a clear verdict: ✓ Safe, 🔍 Watch Closely, ⚠️ Worth Monitoring. We translate complex data into human answers: Should I be worried?",
      icon: "✓"
    },
    {
      title: "Human-Readable Information",
      description: "See asteroid sizes as 'bus-sized,' 'building-sized,' or 'stadium-sized.' Distances shown relative to the Moon. Simple language, real science.",
      icon: "📏"
    },
    {
      title: "Live Countdowns",
      description: "Real-time countdown to each asteroid's closest approach. Know exactly when it happens and what to expect after.",
      icon: "⏱️"
    },
    {
      title: "Build Your Wishlist ⭐",
      description: "Click ☆ Add on any asteroid to save it to your wishlist. Track asteroids that interest you—they're saved between sessions.",
      icon: "⭐"
    },
    {
      title: "Data You Can Trust",
      description: "We show observation confidence (High/Medium/Low) and track reliability. Complete transparency about what we know and don't know.",
      icon: "📊"
    }
  ];

  goNext = () => {
    if (this.state.currentStep < this.steps.length - 1) {
      this.setState({ currentStep: this.state.currentStep + 1 });
    } else {
      this.completeOnboarding();
    }
  };

  goPrev = () => {
    if (this.state.currentStep > 0) {
      this.setState({ currentStep: this.state.currentStep - 1 });
    }
  };

  completeOnboarding = () => {
    localStorage.setItem('onboarding_completed', 'true');
    this.setState({ isOpen: false });
    if (this.props.onClose) {
      this.props.onClose();
    }
  };

  skipOnboarding = () => {
    localStorage.setItem('onboarding_completed', 'true');
    this.setState({ isOpen: false });
  };

  render() {
    const { isOpen, currentStep } = this.state;
    
    if (!isOpen) return null;

    const step = this.steps[currentStep];

    return (
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.7)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2000,
        backdropFilter: "blur(5px)"
      }}>
        <div className="companion-card" style={{
          maxWidth: "600px",
          width: "90%",
          textAlign: "center",
          padding: "2.5rem 2rem"
        }}>
          <div style={{ fontSize: "3rem", marginBottom: "1.5rem" }}>
            {step.icon}
          </div>

          <h2 style={{ color: "#64c8ff", marginBottom: "1rem", fontSize: "1.8rem" }}>
            {step.title}
          </h2>

          <p style={{ color: "#d0d0d0", fontSize: "1.05rem", lineHeight: "1.6", marginBottom: "2rem" }}>
            {step.description}
          </p>

          {/* Progress indicator */}
          <div style={{ display: "flex", gap: "0.5rem", marginBottom: "2rem", justifyContent: "center" }}>
            {this.steps.map((_, index) => (
              <div
                key={index}
                style={{
                  width: "10px",
                  height: "10px",
                  borderRadius: "50%",
                  background: index === currentStep ? "#64c8ff" : "rgba(100, 200, 255, 0.2)",
                  transition: "all 0.3s ease"
                }}
              />
            ))}
          </div>

          <div style={{ display: "flex", gap: "1rem", justifyContent: "center", marginTop: "2rem" }}>
            <button
              onClick={this.goPrev}
              style={{
                padding: "0.75rem 1.5rem",
                background: "rgba(100, 200, 255, 0.1)",
                border: "1px solid rgba(100, 200, 255, 0.3)",
                color: "#64c8ff",
                borderRadius: "6px",
                cursor: currentStep === 0 ? "not-allowed" : "pointer",
                fontSize: "1rem",
                opacity: currentStep === 0 ? 0.5 : 1,
                fontWeight: "600"
              }}
              disabled={currentStep === 0}
            >
              ← Previous
            </button>

            <button
              onClick={this.goNext}
              className="btn-companion"
              style={{
                padding: "0.75rem 1.5rem",
                fontSize: "1rem"
              }}
            >
              {currentStep === this.steps.length - 1 ? "Start Exploring" : "Next →"}
            </button>

            <button
              onClick={this.skipOnboarding}
              style={{
                padding: "0.75rem 1.5rem",
                background: "transparent",
                border: "1px solid rgba(100, 200, 255, 0.3)",
                color: "#a8a8a8",
                borderRadius: "6px",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: "600",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.target.style.color = "#64c8ff";
                e.target.style.borderColor = "rgba(100, 200, 255, 0.6)";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#a8a8a8";
                e.target.style.borderColor = "rgba(100, 200, 255, 0.3)";
              }}
            >
              Skip
            </button>
          </div>

          <p style={{ marginTop: "1.5rem", color: "#a8a8a8", fontSize: "0.9rem" }}>
            {currentStep + 1} of {this.steps.length}
          </p>
        </div>
      </div>
    );
  }
}

export default OnboardingGuide;

import React from "react";
import { getCompanionMessage } from "../backend/utils";
import ComparisonModal from "./ComparisonModal";
import "./CompanionTheme.css";

class VerdictCard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      showComparison: false
    };
  }

  render() {
    const { verdict, asteroid } = this.props;

    if (!verdict) {
      return null;
    }

    const verdictClassMap = {
      'safe': 'verdict-safe',
      'mild': 'verdict-mild',
      'watch': 'verdict-watch',
      'concern': 'verdict-concern'
    };

    const confidenceClassMap = {
      'high': 'confidence-high',
      'medium': 'confidence-medium',
      'low': 'confidence-low'
    };

    return (
      <div className="companion-card featured">
        <div style={{ marginBottom: "1.5rem" }}>
          <div className={`verdict-badge ${verdictClassMap[verdict.level]}`}>
            {verdict.verdict}
          </div>
          <div style={{ marginTop: "1rem" }}>
            <p style={{ color: "#d0d0d0", fontSize: "1rem" }}>
              {verdict.reason}
            </p>
          </div>
        </div>

        <div className="companion-message">
          "{getCompanionMessage(verdict)}"
        </div>

        <div style={{ marginTop: "1.5rem", borderTop: "1px solid rgba(100, 200, 255, 0.1)", paddingTop: "1rem" }}>
          <div style={{ marginBottom: "0.75rem" }}>
            <span style={{ color: "#a8a8a8" }}>📏 Size: </span>
            <span style={{ color: "#00d084" }}>{verdict.relativeSize}</span>
          </div>
          <div style={{ marginBottom: "0.75rem" }}>
            <span style={{ color: "#a8a8a8" }}>📏 Diameter: </span>
            <span style={{ color: "#00d084" }}>{verdict.diameterMax} km</span>
          </div>
          <div style={{ marginBottom: "0.75rem" }}>
            <span style={{ color: "#a8a8a8" }}>🌕 Distance: </span>
            <span style={{ color: "#00d084" }}>{verdict.relativeDistance}</span>
          </div>
          <div style={{ marginBottom: "0.75rem" }}>
            <span style={{ color: "#a8a8a8" }}>📡 Exact distance: </span>
            <span style={{ color: "#00d084" }}>{verdict.missDistanceKm} km ({verdict.missDistanceLunar} LD)</span>
          </div>
          {verdict.isPotentiallyHazardous && (
            <div style={{ marginTop: "1rem", padding: "0.75rem", background: "rgba(255, 165, 0, 0.1)", borderRadius: "4px", borderLeft: "3px solid #ffa500" }}>
              <span style={{ color: "#ffa500" }}>⚠️ Flagged for professional tracking</span>
              <p style={{ fontSize: "0.9rem", color: "#a8a8a8", marginTop: "0.5rem" }}>NASA classifies this as potentially hazardous, meaning it gets regular monitoring. This is standard safety protocol.</p>
            </div>
          )}
          <div className={`confidence-indicator ${confidenceClassMap[verdict.confidence]}`} style={{ marginTop: "1rem" }}>
            📊 Data Confidence: {verdict.confidence.toUpperCase()}
          </div>
          {asteroid && (
            <button
              onClick={() => this.setState({ showComparison: true })}
              className="btn-companion"
              style={{ marginTop: "1rem", width: "100%" }}
            >
              🔍 Real-Life Comparisons
            </button>
          )}
        </div>

        {asteroid && (
          <ComparisonModal
            asteroid={asteroid}
            isOpen={this.state.showComparison}
            onClose={() => this.setState({ showComparison: false })}
          />
        )}
      </div>
    );
  }
}

export default VerdictCard;

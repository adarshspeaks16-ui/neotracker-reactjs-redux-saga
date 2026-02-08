import React from "react";
import { getImpactScenario, getRealWorldComparisons, getHistoricalContext, getProbabilityContext } from "../backend/utils";
import "./CompanionTheme.css";

class ComparisonModal extends React.Component {
  render() {
    const { asteroid, isOpen, onClose } = this.props;

    if (!isOpen || !asteroid) return null;

    const diameterKm = asteroid.estimated_diameter.kilometers.estimated_diameter_max;
    const missDistanceKm = parseFloat(asteroid.close_approach_data[0].miss_distance.kilometers);
    
    const impactScenario = getImpactScenario(diameterKm);
    const realWorldComparisons = getRealWorldComparisons(diameterKm);
    const historicalContext = getHistoricalContext(diameterKm);
    const probabilityContext = getProbabilityContext(missDistanceKm);

    return (
      <div style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: "rgba(0, 0, 0, 0.85)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 2001,
        backdropFilter: "blur(5px)",
        overflowY: "auto",
        padding: "2rem 1rem"
      }}>
        <div className="companion-card" style={{
          maxWidth: "800px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto"
        }}>
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: "absolute",
              top: "1rem",
              right: "1rem",
              background: "rgba(255, 107, 107, 0.1)",
              border: "1px solid #ff6b6b",
              color: "#ff9999",
              borderRadius: "4px",
              width: "35px",
              height: "35px",
              fontSize: "1.5rem",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center"
            }}
            onMouseEnter={(e) => {
              e.target.style.background = "rgba(255, 107, 107, 0.2)";
            }}
            onMouseLeave={(e) => {
              e.target.style.background = "rgba(255, 107, 107, 0.1)";
            }}
          >
            ✕
          </button>

          <h2 style={{ color: "#64c8ff", marginBottom: "0.5rem", paddingRight: "3rem" }}>
            🪨 {asteroid.name}
          </h2>
          <p style={{ color: "#a8a8a8", marginBottom: "2rem" }}>
            Real-Life Asteroid Comparisons & Context
          </p>

          {/* Size Comparisons */}
          <div style={{
            background: "rgba(100, 200, 255, 0.05)",
            border: "1px solid rgba(100, 200, 255, 0.2)",
            borderRadius: "8px",
            padding: "1.5rem",
            marginBottom: "1.5rem"
          }}>
            <h3 style={{ color: "#64c8ff", marginBottom: "1rem" }}>📏 Size in Real Terms</h3>
            
            {/* Main size category */}
            <div style={{
              background: "rgba(0, 208, 132, 0.1)",
              border: "2px solid #00d084",
              borderRadius: "6px",
              padding: "1rem",
              marginBottom: "1rem"
            }}>
              <p style={{ color: "#00d084", fontSize: "1.2rem", fontWeight: "600", margin: "0 0 0.5rem 0" }}>
                {impactScenario.size}
              </p>
              <p style={{ color: "#d0d0d0", margin: 0, lineHeight: "1.6" }}>
                Exact size: <span style={{ color: "#64c8ff", fontWeight: "600" }}>{diameterKm.toFixed(3)} km</span>
              </p>
            </div>

            {/* Real-world comparisons */}
            <div style={{ marginBottom: "1rem" }}>
              <p style={{ color: "#a8a8a8", fontSize: "0.9rem", marginBottom: "0.75rem", fontWeight: "600" }}>
                Think of it as:
              </p>
              {realWorldComparisons.map((comparison, index) => (
                <div key={index} style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                  padding: "0.5rem 0",
                  color: "#d0d0d0"
                }}>
                  <span style={{ color: "#64c8ff", fontSize: "1.2rem" }}>✓</span>
                  <span>{comparison}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Distance Context */}
          <div style={{
            background: "rgba(100, 200, 255, 0.05)",
            border: "1px solid rgba(100, 200, 255, 0.2)",
            borderRadius: "8px",
            padding: "1.5rem",
            marginBottom: "1.5rem"
          }}>
            <h3 style={{ color: "#64c8ff", marginBottom: "1rem" }}>📍 How Far Away?</h3>
            
            <div style={{
              background: "rgba(0, 208, 132, 0.1)",
              border: "2px solid #00d084",
              borderRadius: "6px",
              padding: "1rem",
              marginBottom: "1rem"
            }}>
              <p style={{ color: "#00d084", fontSize: "1.1rem", fontWeight: "600", margin: "0 0 0.5rem 0" }}>
                {probabilityContext.category}
              </p>
              <p style={{ color: "#d0d0d0", margin: "0 0 0.75rem 0", lineHeight: "1.6" }}>
                {probabilityContext.context}
              </p>
              <p style={{ color: "#64c8ff", fontSize: "0.95rem", fontStyle: "italic", margin: 0 }}>
                "{probabilityContext.comparison}"
              </p>
            </div>

            <p style={{ color: "#d0d0d0", lineHeight: "1.6", margin: 0 }}>
              <span style={{ color: "#a8a8a8" }}>Exact distance: </span>
              <span style={{ color: "#64c8ff", fontWeight: "600" }}>{missDistanceKm.toFixed(0)} km</span>
              <span style={{ color: "#a8a8a8" }}>  (~{(missDistanceKm / 384400).toFixed(1)}x Moon's distance)</span>
            </p>
          </div>

          {/* Impact Scenario */}
          <div style={{
            background: "rgba(100, 200, 255, 0.05)",
            border: "1px solid rgba(100, 200, 255, 0.2)",
            borderRadius: "8px",
            padding: "1.5rem",
            marginBottom: "1.5rem"
          }}>
            <h3 style={{ color: "#64c8ff", marginBottom: "1rem" }}>💥 If It Ever Hit Earth</h3>
            
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
              <div>
                <p style={{ color: "#a8a8a8", fontSize: "0.85rem", fontWeight: "600", marginBottom: "0.5rem" }}>
                  What would happen?
                </p>
                <p style={{ color: "#d0d0d0", margin: 0, lineHeight: "1.6" }}>
                  {impactScenario.impact}
                </p>
              </div>
              <div>
                <p style={{ color: "#a8a8a8", fontSize: "0.85rem", fontWeight: "600", marginBottom: "0.5rem" }}>
                  Energy release
                </p>
                <p style={{ color: "#d0d0d0", margin: 0, lineHeight: "1.6" }}>
                  {impactScenario.energy}
                </p>
              </div>
              <div>
                <p style={{ color: "#a8a8a8", fontSize: "0.85rem", fontWeight: "600", marginBottom: "0.5rem" }}>
                  Scale of damage
                </p>
                <p style={{ color: "#d0d0d0", margin: 0, lineHeight: "1.6" }}>
                  {impactScenario.damage}
                </p>
              </div>
              <div>
                <p style={{ color: "#a8a8a8", fontSize: "0.85rem", fontWeight: "600", marginBottom: "0.5rem" }}>
                  Historical reference
                </p>
                <p style={{ color: "#d0d0d0", margin: 0, lineHeight: "1.6" }}>
                  {impactScenario.historicalEvent}
                </p>
              </div>
            </div>
          </div>

          {/* Historical Context */}
          <div style={{
            background: "rgba(100, 200, 255, 0.05)",
            border: "1px solid rgba(100, 200, 255, 0.2)",
            borderRadius: "8px",
            padding: "1.5rem",
            marginBottom: "1.5rem"
          }}>
            <h3 style={{ color: "#64c8ff", marginBottom: "1rem" }}>📚 Historical Context</h3>
            <p style={{ color: "#d0d0d0", lineHeight: "1.6", margin: 0 }}>
              {historicalContext}
            </p>
          </div>

          {/* Reassurance section */}
          <div style={{
            background: "rgba(0, 208, 132, 0.1)",
            border: "1px solid #00d084",
            borderRadius: "8px",
            padding: "1.5rem"
          }}>
            <h3 style={{ color: "#00d084", marginBottom: "1rem" }}>✓ Why You Don't Need to Worry</h3>
            <ul style={{ margin: 0, paddingLeft: "1.5rem", color: "#d0d0d0", lineHeight: "1.8" }}>
              <li>NASA has catalogued 99% of potentially hazardous asteroids</li>
              <li>We can see large asteroids thousands of years in advance</li>
              <li>None that we've discovered pose a risk for at least 100+ years</li>
              <li>Our tracking gets more accurate every year</li>
              <li>Space agencies worldwide are committed to planetary defense</li>
            </ul>
          </div>

          <button
            onClick={onClose}
            className="btn-companion"
            style={{ marginTop: "1.5rem", width: "100%" }}
          >
            Close Comparison
          </button>
        </div>
      </div>
    );
  }
}

export default ComparisonModal;

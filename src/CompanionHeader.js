import React from "react";
import "./CompanionTheme.css";

class CompanionHeader extends React.Component {
  render() {
    const { selectedDate, asteroidCount } = this.props;

    return (
      <div className="companion-header">
        <h1>🛸 Asteroid Safety Companion</h1>
        <p>Real-time tracking of near-Earth objects</p>
        {selectedDate && (
          <div>
            <div className="date-selector">
              📅 {new Date(selectedDate).toLocaleDateString("en-US", {
                weekday: "long",
                year: "numeric",
                month: "long",
                day: "numeric"
              })}
            </div>
            <p style={{ marginTop: "1rem", fontSize: "0.95rem", color: "#a8a8a8" }}>
              {asteroidCount ? `${asteroidCount} asteroids passing today` : "Loading asteroids..."}
            </p>
          </div>
        )}
      </div>
    );
  }
}

export default CompanionHeader;

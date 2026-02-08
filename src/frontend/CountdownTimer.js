import React from "react";
import { formatCountdown } from "../backend/utils";
import "./CompanionTheme.css";

class CountdownTimer extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      timeUntilApproach: 0
    };
    this.interval = null;
  }

  componentDidMount() {
    this.calculateCountdown();
    // Update every second
    this.interval = setInterval(() => {
      this.calculateCountdown();
    }, 1000);
  }

  componentWillUnmount() {
    if (this.interval) {
      clearInterval(this.interval);
    }
  }

  calculateCountdown = () => {
    const { closeApproachDate } = this.props;
    if (!closeApproachDate) return;

    const approachTime = new Date(closeApproachDate).getTime();
    const nowTime = new Date().getTime();
    const secondsUntil = Math.max(0, (approachTime - nowTime) / 1000);

    this.setState({ timeUntilApproach: secondsUntil });
  };

  render() {
    const { timeUntilApproach } = this.state;
    const { closeApproachDate, asteroidName } = this.props;

    if (!closeApproachDate) return null;

    const approachDate = new Date(closeApproachDate);
    const hasApproached = timeUntilApproach <= 0;

    return (
      <div className="countdown-display">
        <h3>⏱️ Closest Approach</h3>
        <div className="countdown-time">
          {hasApproached ? "Now" : formatCountdown(timeUntilApproach)}
        </div>
        <div className="countdown-label">
          {approachDate.toLocaleDateString("en-US", {
            weekday: "long",
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit"
          })} UTC
        </div>
        {hasApproached && (
          <p style={{ marginTop: "1rem", color: "#64c8ff", fontSize: "0.95rem" }}>
            ✓ Approach is happening now or has recently completed. This asteroid is gradually moving away.
          </p>
        )}
      </div>
    );
  }
}

export default CountdownTimer;

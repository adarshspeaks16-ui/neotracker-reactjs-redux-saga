import React from "react";
import { calculateVerdict } from "../backend/utils";
import { connect } from "react-redux";
import { addToWishlist, removeFromWishlist } from "../backend/authActions";
import CountdownTimer from "./CountdownTimer";
import ComparisonModal from "./ComparisonModal";
import "./CompanionTheme.css";

class CompanionAsteroidCard extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      expanded: false,
      verdict: null,
      showComparison: false
    };
  }

  componentDidMount() {
    const verdict = calculateVerdict(this.props.neo);
    this.setState({ verdict });
  }

  toggleExpanded = () => {
    this.setState({ expanded: !this.state.expanded });
  };

  handleAddToWishlist = (e) => {
    e.stopPropagation();
    const { neo } = this.props;
    const isAlreadyInWishlist = this.props.wishlistItems.some(item => item.id === neo.id);
    
    if (isAlreadyInWishlist) {
      this.props.removeFromWishlist(neo.id);
    } else {
      this.props.addToWishlist(neo);
    }
  };

  render() {
    const { neo, highlight } = this.props;
    const { expanded, verdict } = this.state;

    if (!verdict) return null;

    const verdictClassMap = {
      'safe': 'verdict-safe',
      'mild': 'verdict-mild',
      'watch': 'verdict-watch',
      'concern': 'verdict-concern'
    };

    const velocityKmph = parseFloat(neo.close_approach_data[0].relative_velocity.kilometers_per_hour).toFixed(0);
    const confidenceClassMap = {
      'high': 'confidence-high',
      'medium': 'confidence-medium',
      'low': 'confidence-low'
    };

    const isInWishlist = this.props.wishlistItems.some(item => item.id === neo.id);

    return (
      <div 
        className={`asteroid-card ${highlight ? 'featured' : ''}`}
        onClick={this.toggleExpanded}
        style={{ cursor: 'pointer' }}
      >
        <div className="asteroid-card-header">
          <div className="asteroid-name">🪨 {neo.name}</div>
          <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
            <button
              onClick={this.handleAddToWishlist}
              style={{
                background: isInWishlist ? "rgba(255, 193, 7, 0.2)" : "rgba(100, 200, 255, 0.1)",
                border: isInWishlist ? "1px solid #ffc107" : "1px solid rgba(100, 200, 255, 0.3)",
                color: isInWishlist ? "#ffd54f" : "#64c8ff",
                borderRadius: "4px",
                padding: "0.4rem 0.8rem",
                cursor: "pointer",
                fontSize: "0.85rem",
                fontWeight: "600",
                transition: "all 0.2s ease"
              }}
              onMouseEnter={(e) => {
                e.target.style.borderColor = "#ffc107";
                e.target.style.background = "rgba(255, 193, 7, 0.3)";
              }}
              onMouseLeave={(e) => {
                e.target.style.borderColor = isInWishlist ? "#ffc107" : "rgba(100, 200, 255, 0.3)";
                e.target.style.background = isInWishlist ? "rgba(255, 193, 7, 0.2)" : "rgba(100, 200, 255, 0.1)";
              }}
            >
              {isInWishlist ? "⭐ In Wishlist" : "☆ Add"}
            </button>
            <div className={`asteroid-verdict ${verdictClassMap[verdict.level]}`}>
              {verdict.verdict}
            </div>
          </div>
        </div>

        <div className="asteroid-card-body">
          <div className="asteroid-detail">
            <span className="asteroid-detail-label">Size:</span>
            <span className="asteroid-detail-value">{verdict.relativeSize}</span>
          </div>
          <div className="asteroid-detail">
            <span className="asteroid-detail-label">Distance:</span>
            <span className="asteroid-detail-value">{verdict.missDistanceLunar}x Moon distance</span>
          </div>
          <div className="asteroid-detail">
            <span className="asteroid-detail-label">Speed:</span>
            <span className="asteroid-detail-value">{velocityKmph} km/h</span>
          </div>

          <div className="asteroid-reason">
            "{verdict.reason}"
          </div>

          {expanded && (
            <div style={{ marginTop: "1.5rem", paddingTop: "1.5rem", borderTop: "1px solid rgba(100, 200, 255, 0.2)" }}>
              <CountdownTimer 
                closeApproachDate={neo.close_approach_data[0].close_approach_date}
                asteroidName={neo.name}
              />

              <div style={{ marginTop: "1.5rem" }}>
                <h4 style={{ color: "#64c8ff", marginBottom: "1rem" }}>📊 Detailed Information</h4>
                
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
                  <div>
                    <p style={{ color: "#a8a8a8", fontSize: "0.9rem" }}>Exact Diameter</p>
                    <p style={{ color: "#00d084", fontWeight: "600" }}>
                      {verdict.diameterMax} km
                    </p>
                  </div>
                  <div>
                    <p style={{ color: "#a8a8a8", fontSize: "0.9rem" }}>Miss Distance</p>
                    <p style={{ color: "#00d084", fontWeight: "600" }}>
                      {verdict.missDistanceKm} km
                    </p>
                  </div>
                  <div>
                    <p style={{ color: "#a8a8a8", fontSize: "0.9rem" }}>Velocity</p>
                    <p style={{ color: "#00d084", fontWeight: "600" }}>
                      {velocityKmph} km/h
                    </p>
                  </div>
                  <div>
                    <p style={{ color: "#a8a8a8", fontSize: "0.9rem" }}>Hazard Status</p>
                    <p style={{ color: verdict.isPotentiallyHazardous ? "#ffa500" : "#00d084", fontWeight: "600" }}>
                      {verdict.isPotentiallyHazardous ? "Flagged" : "Standard"}
                    </p>
                  </div>
                </div>

                <div style={{ marginTop: "1rem" }}>
                  <div className={`confidence-indicator ${confidenceClassMap[verdict.confidence]}`}>
                    📊 Data Confidence: {verdict.confidence.toUpperCase()}
                  </div>
                </div>

                <div style={{ marginTop: "1rem" }}>
                  <p style={{ color: "#a8a8a8", fontSize: "0.9rem" }}>Closest Approach</p>
                  <p style={{ color: "#64c8ff", fontWeight: "600" }}>
                    {new Date(neo.close_approach_data[0].close_approach_date).toLocaleDateString("en-US", {
                      weekday: "short",
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                      hour: "2-digit",
                      minute: "2-digit"
                    })} UTC
                  </p>
                </div>

                <div style={{ marginTop: "1rem" }}>
                  <a 
                    href={neo.nasa_jpl_url} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="btn-companion"
                    style={{ display: "inline-block", textDecoration: "none", fontSize: "0.9rem", marginRight: "0.75rem" }}
                  >
                    🔗 View on NASA JPL
                  </a>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      this.setState({ showComparison: true });
                    }}
                    className="btn-companion"
                    style={{ display: "inline-block", fontSize: "0.9rem" }}
                  >
                    🔍 Real-Life Comparisons
                  </button>
                </div>
              </div>
            </div>
          )}

          {!expanded && (
            <p style={{ marginTop: "1rem", fontSize: "0.85rem", color: "#64c8ff", fontStyle: "italic" }}>
              Click to expand details ↓
            </p>
          )}
        </div>

        <ComparisonModal
          asteroid={neo}
          isOpen={this.state.showComparison}
          onClose={() => this.setState({ showComparison: false })}
        />
      </div>
    );
  }
}

const mapStateToProps = state => {
  return {
    wishlistItems: state.wishlist.items
  };
};

const mapDispatchToProps = dispatch => {
  return {
    addToWishlist: (asteroid) => dispatch(addToWishlist(asteroid)),
    removeFromWishlist: (asteroidId) => dispatch(removeFromWishlist(asteroidId))
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(CompanionAsteroidCard);

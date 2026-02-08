import React from "react";
import { connect } from "react-redux";
import { removeFromWishlist } from "../backend/authActions";
import "./CompanionTheme.css";

class Wishlist extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      isOpen: false
    };
  }

  toggleWishlist = () => {
    this.setState(prevState => ({
      isOpen: !prevState.isOpen
    }));
  };

  handleRemove = (asteroidId) => {
    this.props.removeFromWishlist(asteroidId);
  };

  render() {
    const { wishlistItems } = this.props;
    const { isOpen } = this.state;

    return (
      <div style={{ position: "fixed", top: "20px", right: "20px", zIndex: 1000 }}>
        <button
          onClick={this.toggleWishlist}
          style={{
            padding: "0.75rem 1.5rem",
            background: "linear-gradient(135deg, #64c8ff 0%, #00d084 100%)",
            color: "#0a0e27",
            border: "none",
            borderRadius: "6px",
            fontWeight: "600",
            cursor: "pointer",
            fontSize: "1rem",
            boxShadow: "0 8px 20px rgba(100, 200, 255, 0.3)",
            transition: "all 0.3s ease"
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-2px)";
            e.target.style.boxShadow = "0 12px 30px rgba(100, 200, 255, 0.5)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 8px 20px rgba(100, 200, 255, 0.3)";
          }}
        >
          ⭐ Wishlist ({wishlistItems.length})
        </button>

        {isOpen && (
          <div
            style={{
              position: "absolute",
              top: "60px",
              right: "0",
              background: "linear-gradient(135deg, rgba(22, 33, 62, 0.95) 0%, rgba(15, 52, 96, 0.9) 100%)",
              border: "1px solid rgba(100, 200, 255, 0.3)",
              borderRadius: "8px",
              boxShadow: "0 12px 48px rgba(0, 0, 0, 0.5)",
              minWidth: "350px",
              maxWidth: "450px",
              maxHeight: "500px",
              overflowY: "auto",
              backdropFilter: "blur(10px)"
            }}
          >
            <div style={{ padding: "1.5rem", borderBottom: "1px solid rgba(100, 200, 255, 0.1)" }}>
              <h3 style={{ color: "#64c8ff", margin: "0 0 0.5rem 0", fontSize: "1.2rem" }}>
                ⭐ My Wishlist
              </h3>
              <p style={{ color: "#a8a8a8", margin: 0, fontSize: "0.9rem" }}>
                {wishlistItems.length} {wishlistItems.length === 1 ? "asteroid" : "asteroids"}
              </p>
            </div>

            {wishlistItems.length === 0 ? (
              <div style={{ padding: "2rem 1.5rem", textAlign: "center", color: "#a8a8a8" }}>
                <p style={{ marginBottom: "0.5rem" }}>No asteroids in your wishlist yet</p>
                <p style={{ fontSize: "0.9rem" }}>Add asteroids to track them here</p>
              </div>
            ) : (
              <div style={{ padding: "0" }}>
                {wishlistItems.map(asteroid => (
                  <div
                    key={asteroid.id}
                    style={{
                      padding: "1rem 1.5rem",
                      borderBottom: "1px solid rgba(100, 200, 255, 0.1)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center"
                    }}
                  >
                    <div>
                      <p style={{ color: "#64c8ff", margin: "0 0 0.25rem 0", fontWeight: "600" }}>
                        {asteroid.name}
                      </p>
                      <p style={{ color: "#a8a8a8", margin: 0, fontSize: "0.85rem" }}>
                        Closest: {new Date(asteroid.close_approach_data[0].close_approach_date).toLocaleDateString()}
                      </p>
                    </div>
                    <button
                      onClick={() => this.handleRemove(asteroid.id)}
                      style={{
                        background: "rgba(255, 107, 107, 0.2)",
                        border: "1px solid #ff6b6b",
                        color: "#ff9999",
                        borderRadius: "4px",
                        padding: "0.4rem 0.8rem",
                        cursor: "pointer",
                        fontSize: "0.85rem",
                        fontWeight: "600",
                        transition: "all 0.2s ease"
                      }}
                      onMouseEnter={(e) => {
                        e.target.style.background = "rgba(255, 107, 107, 0.3)";
                      }}
                      onMouseLeave={(e) => {
                        e.target.style.background = "rgba(255, 107, 107, 0.2)";
                      }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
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
    removeFromWishlist: (asteroidId) => dispatch(removeFromWishlist(asteroidId))
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Wishlist);

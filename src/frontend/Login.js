import React from "react";
import { authService } from "../backend/firebaseConfig";
import { connect } from "react-redux";
import { setUser, setAuthLoading, setAuthError } from "../backend/authActions";
import "./CompanionTheme.css";

class Login extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      email: "",
      password: "",
      isSignup: false,
      confirmPassword: ""
    };
  }

  handleEmailChange = (e) => {
    this.setState({ email: e.target.value });
  };

  handlePasswordChange = (e) => {
    this.setState({ password: e.target.value });
  };

  handleConfirmPasswordChange = (e) => {
    this.setState({ confirmPassword: e.target.value });
  };

  toggleSignup = () => {
    this.setState(prevState => ({
      isSignup: !prevState.isSignup,
      email: "",
      password: "",
      confirmPassword: ""
    }));
  };

  handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password, confirmPassword, isSignup } = this.state;
    
    // Validation
    if (!email || !password) {
      this.props.setAuthError("Please fill in all fields");
      return;
    }

    if (isSignup && password !== confirmPassword) {
      this.props.setAuthError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      this.props.setAuthError("Password should be at least 6 characters");
      return;
    }

    this.props.setAuthLoading(true);

    try {
      let user;
      if (isSignup) {
        user = await authService.signup(email, password);
      } else {
        user = await authService.signin(email, password);
      }

      this.props.setUser(user);
      this.props.setAuthError(null);
    } catch (error) {
      this.props.setAuthError(error.message);
    } finally {
      this.props.setAuthLoading(false);
    }
  };

  render() {
    const { email, password, confirmPassword, isSignup } = this.state;
    const { authError, authLoading } = this.props;

    return (
      <div className="companion-container" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "100vh" }}>
        <div className="companion-card" style={{ maxWidth: "400px", width: "100%" }}>
          <div className="companion-header" style={{ marginBottom: "2rem" }}>
            <h1 style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>🛸 Cosmic Watch</h1>
            <p>{isSignup ? "Create your account" : "Welcome back"}</p>
          </div>

          {authError && (
            <div style={{
              background: "rgba(255, 107, 107, 0.1)",
              border: "2px solid #ff6b6b",
              borderRadius: "8px",
              padding: "1rem",
              color: "#ff9999",
              marginBottom: "1.5rem",
              fontSize: "0.9rem"
            }}>
              ⚠️ {authError}
            </div>
          )}

          <form onSubmit={this.handleSubmit}>
            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", color: "#64c8ff", marginBottom: "0.5rem", fontWeight: "600" }}>
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={this.handleEmailChange}
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  background: "rgba(100, 200, 255, 0.05)",
                  border: "1px solid rgba(100, 200, 255, 0.3)",
                  borderRadius: "6px",
                  color: "#e8e8e8",
                  fontSize: "1rem",
                  fontFamily: "inherit"
                }}
                disabled={authLoading}
              />
            </div>

            <div style={{ marginBottom: "1.5rem" }}>
              <label style={{ display: "block", color: "#64c8ff", marginBottom: "0.5rem", fontWeight: "600" }}>
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={this.handlePasswordChange}
                style={{
                  width: "100%",
                  padding: "0.75rem",
                  background: "rgba(100, 200, 255, 0.05)",
                  border: "1px solid rgba(100, 200, 255, 0.3)",
                  borderRadius: "6px",
                  color: "#e8e8e8",
                  fontSize: "1rem",
                  fontFamily: "inherit"
                }}
                disabled={authLoading}
              />
            </div>

            {isSignup && (
              <div style={{ marginBottom: "1.5rem" }}>
                <label style={{ display: "block", color: "#64c8ff", marginBottom: "0.5rem", fontWeight: "600" }}>
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={this.handleConfirmPasswordChange}
                  style={{
                    width: "100%",
                    padding: "0.75rem",
                    background: "rgba(100, 200, 255, 0.05)",
                    border: "1px solid rgba(100, 200, 255, 0.3)",
                    borderRadius: "6px",
                    color: "#e8e8e8",
                    fontSize: "1rem",
                    fontFamily: "inherit"
                  }}
                  disabled={authLoading}
                />
              </div>
            )}

            <button
              type="submit"
              className="btn-companion"
              style={{ width: "100%", cursor: authLoading ? "not-allowed" : "pointer", opacity: authLoading ? 0.6 : 1 }}
              disabled={authLoading}
            >
              {authLoading ? "Loading..." : (isSignup ? "Create Account" : "Sign In")}
            </button>
          </form>

          <div style={{ marginTop: "1.5rem", textAlign: "center", borderTop: "1px solid rgba(100, 200, 255, 0.1)", paddingTop: "1.5rem" }}>
            <p style={{ color: "#a8a8a8", marginBottom: "0.75rem" }}>
              {isSignup ? "Already have an account?" : "Don't have an account?"}
            </p>
            <button
              onClick={this.toggleSignup}
              style={{
                background: "none",
                border: "none",
                color: "#64c8ff",
                cursor: "pointer",
                fontSize: "1rem",
                fontWeight: "600",
                textDecoration: "underline"
              }}
              disabled={authLoading}
            >
              {isSignup ? "Sign In" : "Create Account"}
            </button>
          </div>

          <div style={{ marginTop: "2rem", padding: "1rem", background: "rgba(100, 200, 255, 0.05)", borderRadius: "6px", fontSize: "0.85rem", color: "#a8a8a8", textAlign: "center" }}>
            <p>Demo credentials:</p>
            <p>Email: test@example.com</p>
            <p>Password: password123</p>
          </div>
        </div>
      </div>
    );
  }
}

const mapStateToProps = state => {
  return {
    authLoading: state.auth.loading,
    authError: state.auth.error
  };
};

const mapDispatchToProps = dispatch => {
  return {
    setUser: (user) => dispatch(setUser(user)),
    setAuthLoading: (isLoading) => dispatch(setAuthLoading(isLoading)),
    setAuthError: (error) => dispatch(setAuthError(error))
  };
};

export default connect(mapStateToProps, mapDispatchToProps)(Login);

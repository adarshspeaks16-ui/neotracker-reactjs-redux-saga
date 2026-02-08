import React from "react";

import { connect } from "react-redux";
import { fetchNEOsSaga } from "../backend/actioncreators.js";
import { setUser, clearUser } from "../backend/authActions.js";
import { authService } from "../backend/firebaseConfig.js";

import "./CompanionTheme.css";
import CompanionHeader from "./CompanionHeader.js";
import VerdictCard from "./VerdictCard.js";
import CountdownTimer from "./CountdownTimer.js";
import CompanionAsteroidCard from "./CompanionAsteroidCard.js";
import Login from "./Login.js";
import Wishlist from "./Wishlist.js";
import OnboardingGuide from "./OnboardingGuide.js";
import { calculateVerdict } from "../backend/utils";

class App extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            showGuide: false
        };
    }

    componentDidMount() {
        // Check if user is already logged in
        const user = authService.getCurrentUser();
        if (user) {
            this.props.setUser(user);
            this.props.initForToday();
        }
    }

    handleShowGuide = () => {
        this.setState({ showGuide: true });
    };

    handleAnalysis = () => {
        window.open("https://akgupta2025-en.github.io/Adarsh/?branch=gh-pages", "_blank");
    };

    handleLogout = async () => {
        try {
            await authService.signOut();
            this.props.clearUser();
        } catch (error) {
            console.error("Error logging out:", error);
        }
    }

    render() {
        const { user } = this.props;

        // Show login screen if not authenticated
        if (!user) {
            return <Login />;
        }
        const { isFetching, neosDetail, selectedDate, error } = this.props;

        // Get asteroids for selected date
        let asteroids = [];
        if (neosDetail && neosDetail.near_earth_objects && neosDetail.near_earth_objects[selectedDate]) {
            asteroids = neosDetail.near_earth_objects[selectedDate];
        }

        // Get the most interesting/significant asteroid (largest or closest/fastest)
        let featuredAsteroid = null;
        if (asteroids.length > 0) {
            // Sort by size descending, then by miss distance ascending
            const sorted = [...asteroids].sort((a, b) => {
                const sizeA = a.estimated_diameter.kilometers.estimated_diameter_max;
                const sizeB = b.estimated_diameter.kilometers.estimated_diameter_max;
                const distA = parseFloat(a.close_approach_data[0].miss_distance.kilometers);
                const distB = parseFloat(b.close_approach_data[0].miss_distance.kilometers);
                
                if (sizeB !== sizeA) return sizeB - sizeA;
                return distA - distB;
            });
            featuredAsteroid = sorted[0];
        }

        // Categorize asteroids
        const passingToday = asteroids.filter(a => {
            const distKm = parseFloat(a.close_approach_data[0].miss_distance.kilometers);
            return distKm < 1000000 && calculateVerdict(a).level !== 'safe';
        });

        const safeAsteroids = asteroids.filter(a => calculateVerdict(a).level === 'safe');
        const closeAsteroids = asteroids.filter(a => {
            const distKm = parseFloat(a.close_approach_data[0].miss_distance.kilometers);
            return distKm < 3000000;
        });

        return (
            <div className="companion-container">
                <OnboardingGuide onClose={() => this.setState({ showGuide: false })} />
                <Wishlist />
                
                {/* User Profile Bar */}
                <div style={{
                    position: "fixed",
                    bottom: "20px",
                    left: "20px",
                    background: "rgba(22, 33, 62, 0.8)",
                    border: "1px solid rgba(100, 200, 255, 0.2)",
                    borderRadius: "6px",
                    padding: "0.75rem 1.5rem",
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    zIndex: 999,
                    backdropFilter: "blur(10px)"
                }}>
                    <div>
                        <p style={{ margin: 0, color: "#64c8ff", fontWeight: "600", fontSize: "0.9rem" }}>
                            👤 {user.displayName}
                        </p>
                        <p style={{ margin: 0, color: "#a8a8a8", fontSize: "0.8rem" }}>
                            {user.email}
                        </p>
                    </div>
                    <button
                        onClick={this.handleShowGuide}
                        style={{
                            padding: "0.5rem 1rem",
                            background: "rgba(100, 200, 255, 0.1)",
                            border: "1px solid rgba(100, 200, 255, 0.3)",
                            color: "#64c8ff",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontWeight: "600",
                            fontSize: "0.85rem",
                            transition: "all 0.2s ease"
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = "rgba(100, 200, 255, 0.2)";
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = "rgba(100, 200, 255, 0.1)";
                        }}
                        title="Show guide"
                    >
                        ❓ Guide
                    </button>
                    <button
                        onClick={this.handleLogout}
                        style={{
                            padding: "0.5rem 1rem",
                            background: "rgba(255, 107, 107, 0.1)",
                            border: "1px solid #ff6b6b",
                            color: "#ff9999",
                            borderRadius: "4px",
                            cursor: "pointer",
                            fontWeight: "600",
                            fontSize: "0.85rem",
                            transition: "all 0.2s ease"
                        }}
                        onMouseEnter={(e) => {
                            e.target.style.background = "rgba(255, 107, 107, 0.2)";
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.background = "rgba(255, 107, 107, 0.1)";
                        }}
                    >
                        Sign Out
                    </button>
                </div>

                <CompanionHeader 
                    selectedDate={selectedDate} 
                    asteroidCount={asteroids.length}
                />

                {isFetching && (
                    <div className="loading-state">
                        <div className="loading-spinner"></div>
                        <p className="loading-text">Fetching asteroid data from NASA...</p>
                    </div>
                )}

                {error && (
                    <div className="error-message">
                        <p>⚠️ Error fetching data: {error}</p>
                        <p style={{ fontSize: "0.9rem", marginTop: "0.5rem" }}>Please refresh the page and try again.</p>
                    </div>
                )}

                {!isFetching && asteroids.length > 0 && (
                    <>
                        {/* Featured Asteroid */}
                        {featuredAsteroid && (
                            <div style={{ maxWidth: "900px", margin: "0 auto" }}>
                                <h2 style={{ marginTop: "3rem", marginBottom: "1rem" }}>🎯 Featured Asteroid</h2>
                                <CompanionAsteroidCard neo={featuredAsteroid} highlight={true} />
                            </div>
                        )}

                        {/* Featured Verdict Card */}
                        {featuredAsteroid && (
                            <div style={{ maxWidth: "900px", margin: "2rem auto 0" }}>
                                <VerdictCard verdict={calculateVerdict(featuredAsteroid)} asteroid={featuredAsteroid} />
                                <CountdownTimer 
                                    closeApproachDate={featuredAsteroid.close_approach_data[0].close_approach_date}
                                    asteroidName={featuredAsteroid.name}
                                />
                            </div>
                        )}

                        {/* Passing Today */}
                        {passingToday.length > 0 && (
                            <div style={{ maxWidth: "1200px", margin: "3rem auto 0" }}>
                                <div className="category-title">
                                    <span className="category-icon">⚡</span>
                                    Close Approaches Today
                                </div>
                                <div className="asteroids-feed">
                                    {passingToday.map(neo => (
                                        <CompanionAsteroidCard key={neo.id} neo={neo} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Close Asteroids */}
                        {closeAsteroids.length > passingToday.length && (
                            <div style={{ maxWidth: "1200px", margin: "3rem auto 0" }}>
                                <div className="category-title">
                                    <span className="category-icon">🔍</span>
                                    Nearby This Week
                                </div>
                                <div className="asteroids-feed">
                                    {closeAsteroids.filter(a => !passingToday.includes(a)).map(neo => (
                                        <CompanionAsteroidCard key={neo.id} neo={neo} />
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* All Safe Asteroids */}
                        {safeAsteroids.length > 0 && (
                            <div style={{ maxWidth: "1200px", margin: "3rem auto 0" }}>
                                <div className="category-title">
                                    <span className="category-icon">✓</span>
                                    Safe & Far Away ({safeAsteroids.length} asteroids)
                                </div>
                                <div className="companion-card" style={{ marginBottom: "2rem" }}>
                                    <p>These asteroids pose no risk and will pass at comfortable distances. They're included for completeness in today's tracking data.</p>
                                    <details style={{ marginTop: "1rem", cursor: "pointer" }}>
                                        <summary style={{ color: "#64c8ff", fontWeight: "600" }}>View {safeAsteroids.length} safe asteroids</summary>
                                        <div className="asteroids-feed" style={{ marginTop: "1rem" }}>
                                            {safeAsteroids.map(neo => (
                                                <CompanionAsteroidCard key={neo.id} neo={neo} />
                                            ))}
                                        </div>
                                    </details>
                                </div>
                            </div>
                        )}

                        {/* Footer Info */}
                        <div style={{ maxWidth: "900px", margin: "4rem auto 2rem", padding: "2rem", background: "rgba(100, 200, 255, 0.05)", borderRadius: "8px", border: "1px solid rgba(100, 200, 255, 0.1)", textAlign: "center" }}>
                            <p style={{ color: "#a8a8a8", fontSize: "0.9rem", marginBottom: "0.5rem" }}>🔬 Data powered by NASA's Near-Earth Object API</p>
                            <p style={{ color: "#a8a8a8", fontSize: "0.85rem" }}>All distance estimates are approximate. For critical safety decisions, consult official NASA guidance.</p>
                        </div>
                    </>
                )}

                {!isFetching && asteroids.length === 0 && !error && (
                    <div className="companion-card" style={{ maxWidth: "600px", margin: "3rem auto", textAlign: "center" }}>
                        <h3>No asteroids scheduled for this date</h3>
                        <p style={{ marginTop: "1rem", color: "#a8a8a8" }}>This date has no recorded near-Earth object passes.</p>
                    </div>
                )}

                {/* Floating Analysis Button */}
                <button
                    onClick={this.handleAnalysis}
                    style={{
                        position: "fixed",
                        bottom: "2rem",
                        right: "2rem",
                        padding: "1rem 1.5rem",
                        background: "linear-gradient(135deg, rgba(0, 208, 132, 0.3) 0%, rgba(100, 200, 255, 0.25) 100%)",
                        border: "1px solid rgba(0, 208, 132, 0.6)",
                        color: "#00d084",
                        borderRadius: "8px",
                        cursor: "pointer",
                        fontWeight: "600",
                        fontSize: "1rem",
                        transition: "all 0.3s ease",
                        boxShadow: "0 6px 30px rgba(0, 208, 132, 0.25)",
                        zIndex: 500,
                        backdropFilter: "blur(10px)",
                        display: "flex",
                        alignItems: "center",
                        gap: "0.5rem"
                    }}
                    onMouseEnter={(e) => {
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(0, 208, 132, 0.45) 0%, rgba(100, 200, 255, 0.35) 100%)";
                        e.currentTarget.style.boxShadow = "0 10px 40px rgba(0, 208, 132, 0.4)";
                        e.currentTarget.style.transform = "translateY(-4px)";
                    }}
                    onMouseLeave={(e) => {
                        e.currentTarget.style.background = "linear-gradient(135deg, rgba(0, 208, 132, 0.3) 0%, rgba(100, 200, 255, 0.25) 100%)";
                        e.currentTarget.style.boxShadow = "0 6px 30px rgba(0, 208, 132, 0.25)";
                        e.currentTarget.style.transform = "translateY(0)";
                    }}
                    title="View detailed analysis"
                >
                    🔬 Analysis
                </button>
            </div>
        );
    }
}

const mapStateToProps = state => {
    return {
        isFetching: state.isFetchingNEOs,
        neosDetail: state.neosDetail,
        selectedDate: state.date,
        error: state.errorFetchNEOS,
        user: state.auth.user
    }
}

const mapDispatchToProps = dispatch => {
    return {
        initForToday: () => dispatch(fetchNEOsSaga(todayDate())),
        setUser: (user) => dispatch(setUser(user)),
        clearUser: () => dispatch(clearUser())
    }
}

const todayDate = () => {
    let dateObj = new Date();
    let year = dateObj.getFullYear().toString();
    let month = (dateObj.getMonth() + 1).toString();
    let date = dateObj.getDate().toString();

    month = (month.length === 1) ? ("0" + month) : month;
    date = (date.length === 1) ? ("0" + date) : date;

    return `${year}-${month}-${date}`;
}

const AppLogic = connect(mapStateToProps, mapDispatchToProps)(App);

export default AppLogic;

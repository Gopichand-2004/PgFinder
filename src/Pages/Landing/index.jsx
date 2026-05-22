import { useNavigate } from "react-router-dom";
import "./index.css"
export default function Landing() {
    const navigate = useNavigate()
    function handleSeeker() {
        navigate("/register?role=seeker")
    }
    function handleProvider() {
        navigate("/register?role=provider")
    }
    return (
        <div className="landing">
            <div className="landing-box">
                <div className="landing-header">
                    <h1 className="landing-title">🏠 NestFinder</h1>
                    <p className="landing-subtitle">Find Your Perfect stay in Hyderabad</p>
                </div>
                <p className="landing-question">What brings you here today?</p>
                <div className="landing-buttons">
                    <button className="landing-btn-seeker" onClick={handleSeeker}>
                        <span className="landing-btn-icon">🔍</span>
                        <span className="landing-btn-title">I am Looking for a room</span>
                        <span className="landing-btn-sub">Browse PGs hostels in Hyderabad</span>
                    </button>
                    <button className="landing-btn-provider" onClick={handleProvider}>
                        <span className="landing-btn-icon">🏢</span>
                        <span className="landing-btn-title"> I want to list my property</span>
                        <span className="landing-btn-sub">Post rooms and manage your listings</span>
                    </button>
                </div>

                <p className="landing-login">
                    Already have an account?{' '}
          <span
            className="landing-login-link"
            onClick={() => navigate('/login')}>
            Login here
          </span>
                </p>
            </div>
        </div>
    )
 }
import { FaMobileAlt, FaChartBar, FaTools, FaClipboardList, FaSmile, FaTachometerAlt } from "react-icons/fa";
import "./QualitiesSection.css";

const qualities = [
    {
        icon: <FaMobileAlt />,
        title: "Works on All Devices",
        description: "Use our software on computer, tablet, or mobile—without any hassle. Fast, reliable, and easy to use everywhere.",
    },
    {
        icon: <FaTachometerAlt />,
        title: "Clear Dashboards",
        description: "See all your important numbers and updates in one place. No more guessing—just clear info.",
    },
    {
        icon: <FaChartBar />,
        title: "Live Tracking",
        description: "Keep an eye on trades, risk, and performance in real time. Act quickly and stay in control.",
    },
    {
        icon: <FaTools />,
        title: "All Tools in One Place",
        description: "No need for different apps. We give bowlers everything they need in one simple system.",
    },
    {
        icon: <FaClipboardList />,
        title: "Easy Reports",
        description: "Get smart charts and simple visuals that explain your business clearly. No messy data—only clean reports.",
    },
    {
        icon: <FaSmile />,
        title: "Simple to Use",
        description: "Anyone can use it—no tech skills needed. A smooth and clean experience for clients, dealers, and staff.",
    },
];

const QualitiesSection = () => {
    return (
        <div className="qualities-container">
            {qualities.map((quality, index) => (
                <div className="quality-card" key={index}>
                    <div className="quality-icon">{quality.icon}</div>
                    <h4>{quality.title}</h4>
                    <p>{quality.description}</p>
                </div>
            ))}
        </div>
    );
}

export default QualitiesSection
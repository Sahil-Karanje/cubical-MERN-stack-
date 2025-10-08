import Footer from '../Footer/Footer'
import Navbar from '../Navbar/Navbar'
import './product.css'
import bg from '../../assets/bg.jpeg'

const products = [
    {
        name: "QuantumFlow OS",
        price: "$99/month",
        tagline: "Streamline business operations with precision and speed.",
        description:
            "QuantumFlow OS is an all-in-one enterprise operating system designed to automate workflows, manage projects, and integrate with your existing tools seamlessly.",
        icon: "💻",
        key_features: ["Workflow automation with AI triggers",
            "Real-time analytics dashboard",
            "Multi-department task management",
            "24/7 cloud availability"]
    },
    {
        name: "DataBrige AI",
        price: "$149/month",
        tagline: "Transform raw data into actionable intelligence.",
        description:
            "DataBrige AI enables businesses to harness machine learning models and advanced analytics to uncover trends, predict outcomes, and drive data-driven decisions.",
        icon: "🤖",
        key_features: ["Predictive analytics & forecasting",
            "Custom model training interface",
            "Easy data visualization",
            "API integration for all major databases"]
    },
    {
        name: "CyberGuard Pro",
        price: "$79/month",
        tagline: "Your first line of defense against digital threats.",
        description:
            "Next-gen security system ensuring 24/7 protection for your enterprise assets.",
        icon: "🛡️",
        key_features: ["Real-time threat monitoring",
            "AI-based intrusion detection",
            "Multi-layer encryption",
            "Security audit & compliance reports"]
    },
    {
        name: "CloudFlow CRM",
        price: "$199/month",
        tagline: "Build lasting customer relationships effortlessly.",
        description:
            "CloudFlow CRM helps teams manage leads, automate sales pipelines, and enhance customer engagement with smart insights and personalized dashboards.",
        icon: "☁️",
        key_features: ["Lead tracking & automation",
            "Sales performance analytics",
            "Integrated email & chat tools",
            "Mobile-friendly dashboard"]
    },
];

const Products = () => {

    return (
        <>
            <Navbar />
            <header className="hero" id="home" style={{ backgroundImage: `url(${bg})` }}>
                <div className="hero-overlay">
                    <div className="text_container">
                        <h1>Our Software Solutions</h1>
                        <p>Transform your business with cutting-edge technology.</p>
                    </div>
                </div>
            </header>
            <div className="products-container">
                {products.map((product, index) => (
                    <div className="product-card" key={index}>
                        <div className="icon">{product.icon}</div>
                        <h3>{product.name}</h3>
                        <p>{product.tagline}</p>
                        <h4>{product.price}</h4>
                        <p>{product.description}</p>
                        <ul className="features-list">
                            {product.key_features.map((feature, i) => (
                                <li key={i}>{feature}</li>
                            ))}
                        </ul>
                        <button>View Details</button>
                    </div>
                ))}
            </div>
            <Footer />
        </>
    )
}

export default Products
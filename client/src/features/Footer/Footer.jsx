import './footer.css'

const Footer = () => {
    return (
        <footer id="contact" className="footer">
            <div className="footer-content">
                <h3>Cubical</h3>
                <p>Contact: info@cubical.tech</p>
                <div className="social-icons">
                    <a href="#"><i className="fab fa-twitter"></i></a>
                    <a href="#"><i className="fab fa-linkedin"></i></a>
                    <a href="#"><i className="fab fa-github"></i></a>
                </div>
                <div className="footer-links">
                    <a href="#">Careers</a>
                    <a href="#">Privacy Policy</a>
                    <a href="#">Terms of Service</a>
                    <a href="#">App Solutions</a>
                </div>
            </div>
            <p className="copyright">© {new Date().getFullYear()} Cubical. All rights reserved.</p>
        </footer>
    )
}

export default Footer
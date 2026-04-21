import './Footer.css';
import { FaInstagram, FaFacebook, FaTumblr } from 'react-icons/fa';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-content">
                <p>&copy; {new Date().getFullYear()} [Name]. Wszystkie prawa zastrzeżone.</p>
                <div className="footer-socials">
                    <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                        <FaInstagram />
                    </a>
                    <a href="https://facebook.com/" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                        <FaFacebook />
                    </a>
                    <a href="https://tumblr.com/" target="_blank" rel="noopener noreferrer" aria-label="Tumblr">
                        <FaTumblr />
                    </a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;

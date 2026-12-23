import React from "react";
import './Footer.css';

const WEBSITE_URL = "https://www.arkamitra.com";
const SOURCE_URL = "https://github.com/92AM/uuid-generator";

export const Footer = () => (
    <footer className="Footer">
        <div className="Footer-inner">
            <div className="Footer-brand">
                <span className="Footer-logo">UUID Generator</span>
                <p>Make a UUID in one click. Everything runs in your browser, so nothing is sent anywhere.</p>
            </div>
            <nav className="Footer-links" aria-label="Links">
                <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer">Website</a>
                <a href={SOURCE_URL} target="_blank" rel="noopener noreferrer">Source on GitHub</a>
            </nav>
        </div>
        <p className="Footer-credit">
            Made with <span className="Footer-heart" role="img" aria-label="love">♥</span> by{' '}
            <a href={WEBSITE_URL} target="_blank" rel="noopener noreferrer">Arka Mitra</a>
            {' '}· © 2026
        </p>
    </footer>
);

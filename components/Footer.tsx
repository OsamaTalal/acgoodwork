
import React from 'react';

interface FooterProps {
    businessName: string;
}

const Footer: React.FC<FooterProps> = ({ businessName }) => {
    const currentYear = new Date().getFullYear();
    return (
        <footer className="bg-gray-800 text-gray-400 text-center p-5">
            <p>جميع الحقوق محفوظة © {currentYear} {businessName}</p>
        </footer>
    );
};

export default Footer;

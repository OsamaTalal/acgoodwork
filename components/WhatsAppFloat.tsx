
import React from 'react';

interface WhatsAppFloatProps {
    whatsappLink: string;
}

const WhatsAppFloat: React.FC<WhatsAppFloatProps> = ({ whatsappLink }) => {
    return (
        <a 
            href={whatsappLink} 
            className="fixed bottom-8 right-8 bg-[#25d366] text-white w-16 h-16 rounded-full flex items-center justify-center text-4xl shadow-lg z-40 transition-transform duration-300 hover:scale-110" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
        >
            <i className="fab fa-whatsapp"></i>
        </a>
    );
};

export default WhatsAppFloat;

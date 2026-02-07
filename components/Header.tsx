
import React from 'react';

interface HeaderProps {
    businessName: string;
    phone: string;
    phoneLink: string;
}

const Header: React.FC<HeaderProps> = ({ businessName, phone, phoneLink }) => {
    return (
        <header className="bg-white shadow-md py-4 px-[5%] sticky top-0 z-50 flex flex-col md:flex-row justify-between items-center gap-2">
            <div className="text-2xl font-black text-[#0066cc]">
                {businessName}
            </div>
            <a href={phoneLink} className="bg-[#0066cc] text-white py-2 px-6 rounded-full font-bold transition-colors duration-300 hover:bg-[#003366] flex items-center gap-2">
                <i className="fas fa-phone-alt"></i>
                <span className="[direction:ltr]">{phone}</span>
            </a>
        </header>
    );
};

export default Header;

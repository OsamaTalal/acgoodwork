
import React from 'react';

interface SectionTitleProps {
    children: React.ReactNode;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ children }) => {
    return (
        <h2 className="text-center mt-16 mb-10 text-3xl md:text-4xl font-bold text-[#003366]">
            {children}
        </h2>
    );
};

export default SectionTitle;

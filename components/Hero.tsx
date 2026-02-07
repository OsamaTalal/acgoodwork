
import React from 'react';

interface HeroProps {
    phoneLink: string;
}

const Hero: React.FC<HeroProps> = ({ phoneLink }) => {
    return (
        <section className="relative bg-[url('https://picsum.photos/seed/ac-repair/1920/1080')] bg-cover bg-center h-[80vh] flex flex-col justify-center items-center text-center text-white p-5">
            <div className="absolute inset-0 bg-[#003366] bg-opacity-80"></div>
            <div className="relative z-10">
                <h1 className="text-3xl md:text-5xl font-black mb-5 drop-shadow-[2px_2px_4px_rgba(0,0,0,0.5)]">
                    صيانة مكيفات احترافية في الرياض
                </h1>
                <p className="text-lg md:text-xl mb-8 max-w-2xl">
                    مؤسسة العمل الجيد للتبريد والتكييف.. نضمن لك البرودة والنظافة بأفضل الأسعار
                </p>
                <a href={phoneLink} className="bg-[#ff9900] text-white py-4 px-10 text-lg rounded-md font-bold border-2 border-[#ff9900] transition-all duration-300 hover:bg-transparent hover:text-[#ff9900]">
                    اطلب فني الآن
                </a>
            </div>
        </section>
    );
};

export default Hero;


import React from 'react';
import SectionTitle from './SectionTitle';

interface ContactProps {
    phone: string;
    phoneLink: string;
    whatsappLink: string;
}

const Contact: React.FC<ContactProps> = ({ phone, phoneLink, whatsappLink }) => {
    return (
        <section id="contact" className="py-16 px-5 text-center bg-white">
            <SectionTitle>تواصل معنا الآن</SectionTitle>
            <p className="text-lg text-gray-600">خدمة عملاء على مدار الساعة لاستقبال طلباتكم</p>
            
            <a href={phoneLink} className="text-4xl lg:text-5xl text-[#0066cc] font-bold my-5 block [direction:ltr]">
                <i className="fas fa-phone mr-3"></i>{phone}
            </a>

            <div className="mt-5">
                <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 bg-[#25d366] text-white py-3 px-8 text-lg rounded-md font-bold border-2 border-[#25d366] transition-all duration-300 hover:bg-transparent hover:text-[#25d366]">
                    <i className="fab fa-whatsapp"></i> راسلنا واتساب
                </a>
            </div>
        </section>
    );
};

export default Contact;

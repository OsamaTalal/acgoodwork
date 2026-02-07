
import React from 'react';
import { WhyUsItemData } from '../types';

const whyUsData: WhyUsItemData[] = [
    {
        icon: 'fas fa-stopwatch',
        title: 'سرعة الاستجابة',
        description: 'نصلك في أسرع وقت ممكن',
    },
    {
        icon: 'fas fa-medal',
        title: 'ضمان على العمل',
        description: 'ضمان حقيقي على الصيانة والقطع',
    },
    {
        icon: 'fas fa-hand-holding-usd',
        title: 'أسعار منافسة',
        description: 'أفضل خدمة مقابل السعر',
    },
];

const WhyUsItem: React.FC<WhyUsItemData> = ({ icon, title, description }) => (
    <div className="flex-1 min-w-[250px] mx-5">
        <i className={`${icon} text-4xl text-[#ff9900] mb-4`}></i>
        <h3 className="text-2xl font-bold mb-2">{title}</h3>
        <p>{description}</p>
    </div>
);

const WhyUs: React.FC = () => {
    return (
        <section id="why-us" className="bg-[#003366] text-white py-16 px-[5%] flex flex-wrap justify-around text-center gap-8">
            {whyUsData.map((item, index) => (
                <WhyUsItem key={index} {...item} />
            ))}
        </section>
    );
};

export default WhyUs;

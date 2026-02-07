
import React from 'react';
import { Service } from '../types';
import SectionTitle from './SectionTitle';

const servicesData: Service[] = [
    {
        icon: 'fas fa-tools',
        title: 'صيانة وإصلاح',
        description: 'إصلاح جميع أعطال المكيفات الاسبليت والشباك والمركزي بقطع غيار أصلية.',
    },
    {
        icon: 'fas fa-wind',
        title: 'غسيل وتنظيف',
        description: 'غسيل ماكينة داخلية وخارجية بأحدث المضخات لإزالة الأتربة والبكتيريا.',
    },
    {
        icon: 'fas fa-snowflake',
        title: 'تعبئة فريون',
        description: 'شحن فريون أصلي (أمريكي/هندي) لضمان أعلى كفاءة تبريد.',
    },
    {
        icon: 'fas fa-truck-loading',
        title: 'فك وتركيب',
        description: 'نقل المكيفات من مكان لآخر مع الفك والتركيب بمهارة عالية دون تسريب.',
    },
];

const ServiceCard: React.FC<Service> = ({ icon, title, description }) => (
    <div className="bg-white p-8 text-center rounded-2xl shadow-lg transition-transform duration-300 hover:-translate-y-2">
        <i className={`${icon} text-5xl text-[#0066cc] mb-5`}></i>
        <h3 className="mb-4 text-xl font-bold text-[#003366]">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </div>
);

const Services: React.FC = () => {
    return (
        <section id="services" className="py-10 px-[5%] bg-[#f4f9ff]">
            <SectionTitle>خدماتنا المتميزة</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {servicesData.map((service, index) => (
                    <ServiceCard key={index} {...service} />
                ))}
            </div>
        </section>
    );
};

export default Services;

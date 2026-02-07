
import React from 'react';
import { GalleryItemData } from '../types';
import SectionTitle from './SectionTitle';

const galleryData: GalleryItemData[] = [
    {
        imgSrc: 'https://picsum.photos/seed/technician/800/600',
        alt: 'صيانة تكييف',
        overlayText: 'فحص دوري للمكيفات',
    },
    {
        imgSrc: 'https://picsum.photos/seed/ac-unit/800/600',
        alt: 'تركيب مكيف',
        overlayText: 'تركيب وحدات خارجية',
    },
    {
        imgSrc: 'https://picsum.photos/seed/ac-tools/800/600',
        alt: 'أدوات صيانة',
        overlayText: 'معدات حديثة للصيانة',
    },
    {
        imgSrc: 'https://picsum.photos/seed/clean-ac/800/600',
        alt: 'تكييف نظيف',
        overlayText: 'نظافة وتبريد مثالي',
    },
];

const GalleryItem: React.FC<GalleryItemData> = ({ imgSrc, alt, overlayText }) => (
    <div className="relative overflow-hidden rounded-xl h-64 group shadow-lg">
        <img src={imgSrc} alt={alt} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute bottom-0 bg-black/60 text-white w-full p-3 text-center transition-opacity duration-300 opacity-100 group-hover:opacity-100">
            {overlayText}
        </div>
    </div>
);

const Gallery: React.FC = () => {
    return (
        <section id="gallery" className="py-10 px-[5%]">
            <SectionTitle>نماذج من أعمالنا</SectionTitle>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {galleryData.map((item, index) => (
                    <GalleryItem key={index} {...item} />
                ))}
            </div>
        </section>
    );
};

export default Gallery;

"use client";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation'; 
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import Image from 'next/image';
import './slideshow.css';

export type Slide = { src: string; alt: string; objectPosition?: string };

// Used until the Home Page document in Sanity has images
const defaultSlides: Slide[] = [
  '/images/ilga_2025.jpg',
  '/images/nsl_round_1.jpg',
  '/images/4.-Nepal-Pride-Parade-2019.jpg',
  '/images/IMG_5290.jpg'
].map((src, i) => ({ src, alt: `Slide ${i + 1}` }));

const Slideshow = ({ images }: { images?: Slide[] }) => {
  const slides = images && images.length > 0 ? images : defaultSlides;

  return (
        <div className="w-full h-[300px] sm:h-[350px] md:h-[450px] lg:h-[500px] xl:h-[550px] relative overflow-hidden rounded-xl">
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={0}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                autoplay={{ delay: 4000 }}
                loop={true}
                className="w-full h-full"
            >
                {slides.map((slide, i) => (
                <SwiperSlide key={i}>
                    <Image
                    src={slide.src}
                    alt={slide.alt}
                    fill
                    className="object-cover"
                    style={{ objectPosition: slide.objectPosition }}
                    priority={i==0}
                    />
                </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default Slideshow;
// Notice/index.tsx

"use client";

import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Navigation } from "swiper/modules";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import "swiper/css";
import "swiper/css/navigation";

import type { SanityImageObject } from "@sanity/image-url/lib/types/types";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/imageUrl"; // standard sanity image builder

type EventSlideshowData = {
  slideshowImages?: (SanityImageObject & { alt?: string })[];
};

const eventSlideshowQuery = `*[_type == "eventSlideshow"][0]{
  slideshowImages
}`;

export default function Notice() {
  const [images, setImages] = useState<{ src: string; alt: string }[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchNoticeImages() {
      try {
        // fetch the Event Slideshow document
        const data = await client.fetch<EventSlideshowData | null>(eventSlideshowQuery);

        const slides = (data?.slideshowImages ?? [])
          .filter((img) => img.asset)
          .map((img, i) => ({
            src: urlFor(img).width(1200).auto("format").url(),
            alt: img.alt || `Event ${i + 1}`,
          }));

        setImages(slides);
      } catch (err) {
        console.error("Error fetching event slideshow images from Sanity:", err);
      } finally {
        setIsLoading(false);
      }
    }

    fetchNoticeImages();
  }, []);

  if (isLoading || images.length === 0) return null;

  return (
    <div className="w-[min(400px,calc(100vw-2rem))] lg:w-[480px] mx-auto relative group">
      <Swiper
        modules={[Autoplay, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        loop={true}
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        navigation={{
          nextEl: ".custom-next",
          prevEl: ".custom-prev",
        }}
        className="w-full"
      >
        {images.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="relative w-full aspect-[4/5] overflow-hidden bg-neutral-900">
              {/* Full image stretched to fill the box, never cropped */}
              <Image
                src={img.src}
                alt={img.alt}
                fill
                unoptimized
                className="object-fill"
                priority={index === 0}
              />
            </div>
          </SwiperSlide>
        ))}

        {/* Custom Chevron Arrows */}
        <button className="custom-prev absolute left-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-black/30 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/50">
          <ChevronLeft size={24} />
        </button>
        <button className="custom-next absolute right-2 top-1/2 -translate-y-1/2 z-10 w-8 h-8 bg-black/30 rounded-full flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-black/50">
          <ChevronRight size={24} />
        </button>
      </Swiper>
    </div>
  );
}
export const dynamic = "force-dynamic";

// import Image from "next/image";
// import { roboto, openSans, alegreyaSans } from "@/ui/fonts";
import type { SanityImageObject } from "@sanity/image-url/lib/types/types";
import Slideshow, { type Slide } from "@/components/Slideshow";
import Welcome from "@/components/Welcome";
import Notice, { type NoticeSlide } from "@/components/Notice";
import VisionTab, { type VisionContent } from "@/components/VisionTab";
import PublicationsCarousel from "@/components/Report";
import Donations from "@/components/Donations";
import Reveal from "@/components/Reveal";
import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/imageUrl";

type HomePageData = VisionContent & {
  slideshowImages?: (SanityImageObject & { alt?: string })[];
};

const homePageQuery = `*[_type == "homePage"][0]{
  slideshowImages,
  vision,
  mission,
  goals
}`;

type EventSlideshowData = {
  slideshowImages?: (SanityImageObject & { alt?: string })[];
};

const eventSlideshowQuery = `*[_type == "eventSlideshow"][0]{
  slideshowImages
}`;

export default async function Home() {
  let data: HomePageData | null = null;
  try {
    data = await client.fetch<HomePageData | null>(homePageQuery);
  } catch (error) {
    console.error("Error loading home page:", error);
  }

  let eventData: EventSlideshowData | null = null;
  try {
    eventData = await client.fetch<EventSlideshowData | null>(eventSlideshowQuery);
  } catch (error) {
    console.error("Error loading event slideshow:", error);
  }

  const eventSlides: NoticeSlide[] = (eventData?.slideshowImages ?? [])
    .filter((img) => img.asset)
    .map((img, i) => ({
      src: urlFor(img).width(1200).auto("format").url(),
      alt: img.alt || `Event ${i + 1}`,
    }));

  const slides: Slide[] = (data?.slideshowImages ?? [])
    .filter((img) => img.asset)
    .map((img, i) => ({
      src: urlFor(img).width(1920).auto("format").url(),
      alt: img.alt || `Slide ${i + 1}`,
      objectPosition: img.hotspot ? `${img.hotspot.x * 100}% ${img.hotspot.y * 100}%` : undefined,
    }));

  return (
    <main className="bg-[#FAF9FC] w-full flex flex-col items-center justify-start px-4 pt-4">
      {/* First container - image and welcome */}
      <section className="w-full max-w-7xl">
        <Slideshow images={slides} />
      </section>

      {/* You can add a Welcome section, About, etc. below this */}
      <Reveal>
        <Welcome />  
      </Reveal>

      {/* Visions, Goals, Mission */}
      <Reveal>
        <VisionTab
          content={{ vision: data?.vision, mission: data?.mission, goals: data?.goals }}
        />
      </Reveal>

      {/* Notice section */}
      <Reveal>
        <div className="mb-16 mt-16 text-center">
          <Notice images={eventSlides} />
        </div>
      </Reveal>

      {/* Publications */}
      <Reveal>
        <div className="mb-16 text-center">
          <PublicationsCarousel /> 
        </div>  
      </Reveal> 
      
      {/* QR code for donations */}
      <Reveal>
        <div className="mb-32 text-center">
          <Donations />
        </div>
      </Reveal>
    </main>
  );
}

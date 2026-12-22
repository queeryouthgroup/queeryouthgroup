// about/page.tsx

// forcing dynamic rendering
export const dynamic = "force-dynamic";

import { alegreyaSans } from "@/ui/fonts";
import { PortableText } from '@portabletext/react';
import { portableTextComponents } from "@/components/PortableTextComponent";
import { client } from "@/sanity/lib/client";
import { ABOUT_PAGE_QUERY, AboutPageData } from "@/sanity/lib/queries";
import Image from "next/image";

interface PageProps {
    params: Promise<{ locale: string }>;
}

export default async function Page({ params }: PageProps) {
    const { locale } = await params;

    try {
        // Fetch the About Page document from Sanity
        const aboutPage = await client.fetch<AboutPageData | null>(ABOUT_PAGE_QUERY, { locale });

        if (!aboutPage) {
            throw new Error("About Page document not found");
        }

        return (
            <div className="w-full flex flex-col grow bg-[#fafafc]">

                {/* Introduction Section */}
                <div className="flex flex-col items-center mt-4 px-16 md:mx-64 sm:mx-2">
                    <h1 className={`${alegreyaSans.className} text-black py-4 font-bold text-2xl`}>
                        {aboutPage.introduction?.title}
                    </h1>

                    <div className="w-full">
                        <PortableText 
                            value={aboutPage.introduction?.body ?? []} 
                            components={portableTextComponents}
                        />
                    </div>
                </div>

                {/* Logo Section */}
                <div className="flex flex-col items-center mt-4 px-16 md:mx-64 sm:mx-2 mb-16">
                    <h1 className={`${alegreyaSans.className} text-black py-4 font-bold text-2xl`}>
                        {aboutPage.logo?.title}
                    </h1>

                    <div className="flex justify-center mb-16">
                        <Image
                            src="/qyg-logo.svg"
                            alt="organization logo"
                            width={400}
                            height={400}
                        />
                    </div>

                    <div className="w-full">
                        <PortableText 
                            value={aboutPage.logo?.body ?? []} 
                            components={portableTextComponents}
                        />
                    </div>
                </div>

            </div>
        );

    } catch (error) {
        console.error('Error loading About Page from Sanity:', error);

        return (
            <div className="w-full flex flex-col grow bg-[#fafafc]">
                <div className="flex flex-col items-center min-h-[30vh] mt-4">
                    <h1 className={`${alegreyaSans.className} text-red-600 py-4 font-bold text-2xl`}>
                        Content not available
                    </h1>
                    <p className="text-gray-600 px-16 py-2">
                        Sorry, the content could not be loaded from Sanity at this time.
                    </p>
                </div>
            </div>
        );
    }
}

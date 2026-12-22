// alumni/page.tsx
export const dynamic = "force-dynamic";

import { alegreyaSans } from "@/ui/fonts";
import Card from "@/components/Card";
import { sanityFetch } from "@/sanity/lib/live";
import { ALUMNI_QUERY, PersonData } from "@/sanity/lib/queries";

const PAGE_TITLE: Record<string, string> = {
    en: "Our Alumni",
    ne: "पूर्व सदस्य",
};

interface PageProps {
    params: Promise<{ locale: string }>;
}

export default async function AlumniPage({ params }: PageProps) {
    const { locale } = await params;

    try {
        const { data } = await sanityFetch({
            query: ALUMNI_QUERY,
            params: { locale }
        });

        const members: PersonData[] = data ?? [];
        const alumniTitle = PAGE_TITLE[locale] ?? PAGE_TITLE.en;

        return (
            <div className={`${alegreyaSans.className} w-full flex flex-col grow bg-white items-center`}>
                <div className="text-center text-2xl">
                    <h1 className={`${alegreyaSans.className} text-black font-bold py-4 mt-4`}>
                        {alumniTitle}
                    </h1>
                </div>

                {/* 3-column grid that persists as rows are added */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 mb-8 w-full max-w-6xl">
                    {members.map((member, index) => (
                        <div key={index} className="flex justify-center">
                            <Card
                                image={member.image}
                                name={member.name}
                                pronoun={member.pronoun}
                                email={member.email}
                            />
                        </div>
                    ))}
                </div>

                <div className={`${alegreyaSans.className} w-full flex flex-col grow bg-white items-center pb-16`}>
                </div>
            </div>
        );

    } catch (error) {
        console.error('Error loading alumni from Sanity:', error);
        return (
            <div className="w-full flex flex-col grow bg-white items-center justify-center min-h-[50vh]">
                <h1 className={`${alegreyaSans.className} text-red-600 font-bold text-2xl`}>
                    Content not available
                </h1>
            </div>
        );
    }
}

export const dynamic = "force-dynamic";

import Image from "next/image";
import { alegreyaSans } from "@/ui/fonts";
import { client } from "@/sanity/lib/client";

interface PageProps {
    params: Promise<{ locale: string }>;
}

interface EventItem {
    _id: string;
    title?: { en?: string; ne?: string };
    summary?: { en?: string; ne?: string };
    status?: "starting" | "processing" | "finished";
    eventDate?: string;
    location?: string;
    link?: string;
    imageUrl?: string;
}

const query = `*[_type == "event"] | order(eventDate desc) {
    _id,
    title,
    summary,
    status,
    eventDate,
    location,
    link,
    "imageUrl": image.asset->url
}`;

const STATUS_LABELS = {
    starting: { en: "Starting", ne: "सुरु हुँदै" },
    processing: { en: "Processing", ne: "चलिरहेको" },
    finished: { en: "Finished", ne: "सम्पन्न" },
};

function formatDate(value: string | undefined, lang: "en" | "ne") {
    if (!value) return undefined;
    return new Date(value).toLocaleDateString(lang === "ne" ? "ne-NP" : "en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Kathmandu",
    });
}

export default async function Page({ params }: PageProps) {
    const { locale } = await params;
    const lang = locale === "ne" ? "ne" : "en";

    let events: EventItem[] = [];
    try {
        events = await client.fetch<EventItem[]>(query);
    } catch (error) {
        console.error("Error loading events:", error);
    }

    return (
        <div className="w-full flex flex-col grow bg-[#fafafc]">
            <div className="w-full max-w-7xl mx-auto flex flex-col items-center mt-4 px-4 sm:px-8 lg:px-16 mb-16">
                <h1 className={`${alegreyaSans.className} text-black py-4 font-bold text-2xl`}>
                    {lang === "ne" ? "कार्यक्रमहरू" : "Events"}
                </h1>

                <div className="flex justify-center mb-8 mt-4">
                    <Image
                        src="/images/icons/events.png"
                        alt="events"
                        width={240}
                        height={240}
                    />
                </div>

                {events.length === 0 && (
                    <p className="text-gray-600">
                        {lang === "ne" ? "अहिले देखाउन कुनै कार्यक्रम छैन।" : "No events to show right now."}
                    </p>
                )}

                <div className="w-full grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {events.map((item) => (
                        <div key={item._id} className="bg-white border border-gray-200 rounded-lg overflow-hidden flex flex-col">
                            {item.imageUrl && (
                                <Image
                                    src={item.imageUrl}
                                    alt={item.title?.[lang] || item.title?.en || "event"}
                                    width={800}
                                    height={450}
                                    className="w-full aspect-video object-cover"
                                />
                            )}

                            <div className="p-4 flex flex-col grow">
                                <h2 className="text-black font-bold text-lg">
                                    {item.title?.[lang] || item.title?.en}
                                </h2>

                                <p className="text-gray-600 text-sm mt-1">
                                    {[
                                        item.status ? STATUS_LABELS[item.status]?.[lang] : undefined,
                                        formatDate(item.eventDate, lang),
                                        item.location,
                                    ].filter(Boolean).join(" · ")}
                                </p>

                                <p className="text-black text-sm mt-3 whitespace-pre-line line-clamp-4">
                                    {item.summary?.[lang] || item.summary?.en}
                                </p>

                                {item.link && (
                                    <a
                                        href={item.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block mt-auto pt-3 text-blue-700 underline"
                                    >
                                        {item.status === "starting"
                                            ? (lang === "ne" ? "दर्ता गर्नुहोस्" : "Register")
                                            : (lang === "ne" ? "थप जानकारी" : "More info")}
                                    </a>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

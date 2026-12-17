export const dynamic = "force-dynamic";

import Image from "next/image";
import { alegreyaSans } from "@/ui/fonts";
import { client } from "@/sanity/lib/client";

interface PageProps {
    params: Promise<{ locale: string }>;
}

interface LitigationCase {
    _id: string;
    title?: { en?: string; ne?: string };
    summary?: { en?: string; ne?: string };
    status?: string;
    court?: string;
    filedDate?: string;
    documents?: { _key: string; url?: string }[];
}

const query = `*[_type == "litigationCase"] | order(filedDate desc) {
    _id,
    title,
    summary,
    status,
    court,
    filedDate,
    documents[]{ _key, "url": asset->url }
}`;

export default async function Page({ params }: PageProps) {
    const { locale } = await params;
    const lang = locale === "ne" ? "ne" : "en";

    let cases: LitigationCase[] = [];
    try {
        cases = await client.fetch<LitigationCase[]>(query);
    } catch (error) {
        console.error("Error loading litigation cases:", error);
    }

    return (
        <div className="w-full flex flex-col grow bg-[#fafafc]">
            <div className="flex flex-col items-center mt-4 px-16 md:mx-64 sm:mx-2 mb-16">
                <h1 className={`${alegreyaSans.className} text-black py-4 font-bold text-2xl`}>
                    {lang === "ne" ? "मुद्दाहरू" : "Litigation"}
                </h1>

                <div className="flex justify-center mb-8 mt-4">
                    <Image
                        src="/images/icons/litigation.png"
                        alt="litigation"
                        width={240}
                        height={240}
                    />
                </div>

                {cases.length === 0 && (
                    <p className="text-gray-600">
                        {lang === "ne" ? "अहिले देखाउन कुनै मुद्दा छैन।" : "No cases to show right now."}
                    </p>
                )}

                <div className="w-full flex flex-col gap-4">
                    {cases.map((item) => (
                        <div key={item._id} className="bg-white border border-gray-200 rounded-lg p-6">
                            <h2 className="text-black font-bold text-xl">
                                {item.title?.[lang] || item.title?.en}
                            </h2>

                            <p className="text-gray-600 text-sm mt-1">
                                {[item.status, item.court, item.filedDate].filter(Boolean).join(" · ")}
                            </p>

                            <p className="text-black mt-3 whitespace-pre-line">
                                {item.summary?.[lang] || item.summary?.en}
                            </p>

                            {item.documents?.map((doc, i) =>
                                doc.url ? (
                                    <a
                                        key={doc._key}
                                        href={doc.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-block mt-3 mr-4 text-blue-700 underline"
                                    >
                                        PDF {i + 1}
                                    </a>
                                ) : null
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
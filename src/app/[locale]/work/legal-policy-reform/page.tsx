export const dynamic = "force-dynamic";

import Image from "next/image";
import { alegreyaSans } from "@/ui/fonts";
import { client } from "@/sanity/lib/client";

interface PageProps {
    params: Promise<{ locale: string }>;
}

interface PolicyAdvocacy {
    _id: string;
    title?: string;
    kind?: string;
    date?: string;
    addressedTo?: string;
    qygRole?: string;
    partners?: string[];
    status?: string;
    documentUrl?: string;
}

// Link first, file as the fallback
const query = `*[_type == "policyAdvocacy" && language == $lang] | order(date desc) {
    _id,
    title,
    kind,
    date,
    addressedTo,
    qygRole,
    partners,
    status,
    "documentUrl": coalesce(document.link, document.file.asset->url)
}`;

const KIND_LABELS: Record<string, string> = {
    writ: "Writ",
    draft: "Draft",
    directive: "Directive",
    petitionDrive: "Petition drive",
    committeeSubmission: "Committee submission",
    demandSheet: "Demand sheet",
    jointStatement: "Joint statement",
};

const ROLE_LABELS: Record<string, string> = {
    led: "Led",
    signed: "Signed",
    supported: "Supported",
};

const STATUS_LABELS: Record<string, string> = {
    submitted: "Submitted",
    underConsideration: "Under consideration",
    adopted: "Adopted",
    rejected: "Rejected",
    superseded: "Superseded",
};

export default async function Page({ params }: PageProps) {
    const { locale } = await params;
    const lang = locale === "ne" ? "ne" : "en";

    let items: PolicyAdvocacy[] = [];
    try {
        items = await client.fetch<PolicyAdvocacy[]>(query, { lang });
        // No Nepali entries yet: show the English ones
        if (items.length === 0 && lang !== "en") {
            items = await client.fetch<PolicyAdvocacy[]>(query, { lang: "en" });
        }
    } catch (error) {
        console.error("Error loading policy advocacy items:", error);
    }

    return (
        <div className="w-full flex flex-col grow bg-[#fafafc]">
            <div className="flex flex-col items-center mt-4 px-16 md:mx-64 sm:mx-2 mb-16">
                <h1 className={`${alegreyaSans.className} text-black py-4 font-bold text-2xl`}>
                    {lang === "ne" ? "कानूनी तथा नीतिगत सुधार" : "Legal and Policy Reform"}
                </h1>

                <div className="flex justify-center mb-8 mt-4">
                    <Image
                        src="/images/icons/legal-administrative-reform.png"
                        alt="legal and policy reform"
                        width={240}
                        height={240}
                    />
                </div>

                {items.length === 0 && (
                    <p className="text-gray-600">
                        {lang === "ne" ? "अहिले देखाउन केही छैन।" : "Nothing to show right now."}
                    </p>
                )}

                <div className="w-full flex flex-col gap-4">
                    {items.map((item) => (
                        <div key={item._id} className="bg-white border border-gray-200 rounded-lg p-6">
                            <h2 className="text-black font-bold text-xl">{item.title}</h2>

                            <p className="text-gray-600 text-sm mt-1">
                                {[
                                    item.kind && KIND_LABELS[item.kind],
                                    item.status && STATUS_LABELS[item.status],
                                    item.date,
                                ]
                                    .filter(Boolean)
                                    .join(" · ")}
                            </p>

                            {item.addressedTo && (
                                <p className="text-black mt-3">To: {item.addressedTo}</p>
                            )}

                            {item.qygRole && (
                                <p className="text-black mt-1">QYG role: {ROLE_LABELS[item.qygRole]}</p>
                            )}

                            {item.partners && item.partners.length > 0 && (
                                <p className="text-black mt-1">Partners: {item.partners.join(", ")}</p>
                            )}

                            {item.documentUrl && (
                                <a
                                    href={item.documentUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-block mt-3 text-blue-700 underline"
                                >
                                    Document
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

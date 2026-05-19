// staff/page.tsx
export const dynamic = "force-dynamic";

import { getLocale } from 'next-intl/server';
import { alegreyaSans } from "@/ui/fonts";
import Card from "@/components/Card";
import { client } from "@/sanity/lib/client";
import { TEAM_PAGE_QUERY, TeamPageData, TeamSection } from "@/sanity/lib/queries";

const BASE_SLUG = "staff";

export default async function StaffPage() {
  const locale = await getLocale();
  const slug = `${BASE_SLUG}-${locale}`;

  const staffPage: TeamPageData = await client.fetch(TEAM_PAGE_QUERY, { slug });

  return (
    <div className={`${alegreyaSans.className} w-full flex flex-col grow bg-white items-center`}>
      <div className="text-center text-2xl">
        <h1 className={`${alegreyaSans.className} text-black font-bold py-4 mt-4`}>
          {staffPage?.title}
        </h1>
      </div>

      {staffPage?.sections?.map((section: TeamSection, index: number) => (
        <div key={index} className="w-full max-w-6xl mb-8">
          {section.sectionTitle && (
            <div className="text-center mb-6">
              <h2 className={`${alegreyaSans.className} text-black font-semibold text-xl`}>
                {section.sectionTitle}
              </h2>
            </div>
          )}

          <div className="flex flex-col items-center md:flex-row md:flex-wrap md:justify-center gap-4 px-4">
            {section.members?.map((member, mIdx) => (
              <Card
                key={mIdx}
                image={member.image || null}
                name={member.name}
                role={member.role || ''}
                pronoun={member.pronoun}
                email={member.email || ''}
              />
            ))}
          </div>
        </div>
      ))}

      <div className={`${alegreyaSans.className} w-full flex flex-col grow bg-white items-center pb-16`}>
      </div>
    </div>
  );
}
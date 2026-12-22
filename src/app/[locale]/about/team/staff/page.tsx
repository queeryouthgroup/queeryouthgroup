// staff/page.tsx
export const dynamic = "force-dynamic";

import { getLocale } from 'next-intl/server';
import { alegreyaSans } from "@/ui/fonts";
import Card from "@/components/Card";
import { client } from "@/sanity/lib/client";
import { POSITIONS_QUERY, PositionData, PersonData } from "@/sanity/lib/queries";

const PAGE_TITLE: Record<string, string> = {
  en: "Staff Members",
  ne: "कार्य सदस्य",
};

interface StaffSection {
  department?: string;
  members: (PersonData & { role: string })[];
}

export default async function StaffPage() {
  const locale = await getLocale();

  const positions: PositionData[] = await client.fetch(POSITIONS_QUERY, { group: "staff", locale });

  // One section per department, in the order the departments first appear
  const sections: StaffSection[] = [];
  for (const position of positions ?? []) {
    let section = sections.find((s) => s.department === position.department);
    if (!section) {
      section = { department: position.department, members: [] };
      sections.push(section);
    }
    for (const person of position.people ?? []) {
      section.members.push({ ...person, role: position.title });
    }
  }

  return (
    <div className={`${alegreyaSans.className} w-full flex flex-col grow bg-white items-center`}>
      <div className="text-center text-2xl">
        <h1 className={`${alegreyaSans.className} text-black font-bold py-4 mt-4`}>
          {PAGE_TITLE[locale] ?? PAGE_TITLE.en}
        </h1>
      </div>

      {sections.map((section, index) => (
        <div key={index} className="w-full max-w-6xl mb-8">
          {section.department && (
            <div className="text-center mb-6">
              <h2 className={`${alegreyaSans.className} text-black font-semibold text-xl`}>
                {section.department}
              </h2>
            </div>
          )}

          <div className="flex flex-col items-center md:flex-row md:flex-wrap md:justify-center gap-4 px-4">
            {section.members.map((member, mIdx) => (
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

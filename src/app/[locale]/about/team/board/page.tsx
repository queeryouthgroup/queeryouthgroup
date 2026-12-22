// board/page.tsx
export const dynamic = "force-dynamic";

import { getLocale } from 'next-intl/server';
import { alegreyaSans } from "@/ui/fonts";
import Card from "@/components/Card";
import { client } from "@/sanity/lib/client";
import { POSITIONS_QUERY, PositionData } from "@/sanity/lib/queries";

const PAGE_TITLE: Record<string, string> = {
  en: "Board Members",
  ne: "सञ्चालक समिति",
};

export default async function BoardPage() {
  const locale = await getLocale();

  const positions: PositionData[] = await client.fetch(POSITIONS_QUERY, { group: "board", locale });

  // One card per person, in position order, with the position title as the role
  const members = (positions ?? []).flatMap((position) =>
    (position.people ?? []).map((person) => ({ ...person, role: position.title }))
  );

  const firstRowMember = members[0];
  const secondRowMembers = members.slice(1, 4);
  const thirdRowMember = members[4];

  return (
    <div className={`${alegreyaSans.className} w-full flex flex-col grow bg-white items-center`}>
      <div className="text-center text-2xl">
        <h1 className={`${alegreyaSans.className} text-black font-bold py-4 mt-4`}>
          {PAGE_TITLE[locale] ?? PAGE_TITLE.en}
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-4 mb-8 w-full max-w-6xl">
        {firstRowMember && (
          <div className="md:col-span-3 flex justify-center">
            <Card
              image={firstRowMember.image || null}
              name={firstRowMember.name}
              role={firstRowMember.role || ''}
              pronoun={firstRowMember.pronoun}
              email={firstRowMember.email || ''}
            />
          </div>
        )}

        {secondRowMembers.map((member, index) => (
          <div key={index} className="flex justify-center">
            <Card
              image={member.image || null}
              name={member.name}
              role={member.role || ''}
              pronoun={member.pronoun}
              email={member.email || ''}
            />
          </div>
        ))}

        {thirdRowMember && (
          <div className="md:col-span-3 flex justify-center">
            <Card
              image={thirdRowMember.image || null}
              name={thirdRowMember.name}
              role={thirdRowMember.role || ''}
              pronoun={thirdRowMember.pronoun}
              email={thirdRowMember.email || ''}
            />
          </div>
        )}
      </div>

      <div className={`${alegreyaSans.className} w-full flex flex-col grow bg-white items-center pb-16`}>
      </div>
    </div>
  );
}

// board/page.tsx
export const dynamic = "force-dynamic";

import { getLocale } from 'next-intl/server';
import { alegreyaSans } from "@/ui/fonts";
import Card from "@/components/Card";
import { client } from "@/sanity/lib/client";
import { TEAM_PAGE_QUERY, TeamPageData } from "@/sanity/lib/queries";

const BASE_SLUG = "board";

export default async function BoardPage() {
  const locale = await getLocale();
  const slug = `${BASE_SLUG}-${locale}`;

  const boardPage: TeamPageData = await client.fetch(TEAM_PAGE_QUERY, { slug });

  // Board has one section — pull members from it
  const members = boardPage?.sections?.[0]?.members ?? [];

  const firstRowMember = members[0];
  const secondRowMembers = members.slice(1, 4);
  const thirdRowMember = members[4];

  return (
    <div className={`${alegreyaSans.className} w-full flex flex-col grow bg-white items-center`}>
      <div className="text-center text-2xl">
        <h1 className={`${alegreyaSans.className} text-black font-bold py-4 mt-4`}>
          {boardPage?.title}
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
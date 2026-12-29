import { client } from '@/sanity/lib/client'
import { NextResponse } from 'next/server'
import { META, CORS } from '../../meta'

export const dynamic = 'force-static'
export const revalidate = 3600

const QUERY = `*[_type == "dictionaryEntry" && slug.current == $slug && !(_id in path("drafts.**"))][0]{
  "slug": slug.current,
  "term":       { "en": word.en, "ne": word.ne },
  "definition": { "en": definition.en, "ne": definition.ne },
  "etymology":  { "en": etymology.en, "ne": etymology.ne }
}`

export async function generateStaticParams() {
  const slugs: string[] = await client.fetch(
    `*[_type == "dictionaryEntry" && defined(slug.current)].slug.current`
  )
  return slugs.map((slug) => ({ slug }))
}

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params
  const entry = await client.fetch(QUERY, { slug })
  if (!entry) {
    return NextResponse.json({ error: 'Not found' }, { status: 404, headers: CORS })
  }
  return NextResponse.json(
    { data: entry, meta: META },
    { headers: CORS }
  )
}

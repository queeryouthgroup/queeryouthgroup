// src/app/api/v1/dictionary/route.ts
import { client } from '@/sanity/lib/client'
import { NextResponse } from 'next/server'
import { META, CORS } from '../meta'

export const dynamic = 'force-static'
export const revalidate = 3600

const QUERY = `*[_type == "dictionaryEntry" && !(_id in path("drafts.**"))] | order(lower(word.en) asc) {
  "id": _id,
  "slug": slug.current,
  "term":       { "en": word.en, "ne": word.ne },
  "definition": { "en": definition.en, "ne": definition.ne },
  "etymology":   { "en": etymology.en, "ne": etymology.ne },
  "explanation": { "en": explanation.en, "ne": explanation.ne }
}`

export async function GET() {
  const entries = await client.fetch(QUERY)
  return NextResponse.json(
    { data: entries, meta: META },
    { headers: CORS }
  )
}

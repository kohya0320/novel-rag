import { NextRequest, NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { createEmbedding } from '@/lib/embeddings'
import { generateRecommendation, Novel } from '@/lib/rag'

/**
 * POST /api/search
 * body: { query: string }
 * ユーザーの入力をベクトル化 → Supabase でベクトル検索 → Claude で推薦文生成
 */
export async function POST(req: NextRequest) {
  try {
    const { query, genre } = await req.json()

    if (!query || typeof query !== 'string' || query.trim().length === 0) {
      return NextResponse.json(
        { error: '検索クエリを入力してください' },
        { status: 400 }
      )
    }

    // 1. クエリをベクトル化
    const queryEmbedding = await createEmbedding(query.trim())

    // 2. Supabase でベクトル類似検索（ジャンル指定時は多めに取得して絞り込む）
    const fetchCount = genre ? 20 : 5
    const { data: novels, error } = await supabase.rpc('match_novels', {
      query_embedding: queryEmbedding,
      match_threshold: 0.65,
      match_count: fetchCount,
    })

    if (error) {
      console.error('Vector search error:', error)
      return NextResponse.json(
        { error: 'ベクトル検索に失敗しました' },
        { status: 500 }
      )
    }

    const all = (novels ?? []) as Novel[]
    const novelResults = genre
      ? all.filter((n) => n.genre === genre).slice(0, 5)
      : all

    // 3. Gemini で推薦文と一致理由を生成（RAG）
    const { recommendation, matchReasons } = await generateRecommendation(query, novelResults)

    return NextResponse.json({
      novels: novelResults,
      recommendation,
      matchReasons,
    })
  } catch (error) {
    console.error('Search error:', error)
    return NextResponse.json(
      { error: '検索中にエラーが発生しました' },
      { status: 500 }
    )
  }
}

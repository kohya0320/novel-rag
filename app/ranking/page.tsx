import type { Metadata } from 'next'
import { supabase } from '@/lib/supabase'
import { excludeAdult } from '@/lib/contentFilter'
import BookCard from '@/app/components/BookCard'

// 1日ごとに再生成。DB に接続できないときは前回生成したページを表示し続ける
export const revalidate = 86400

const LIMIT = 50

export const metadata: Metadata = {
  title: '読者レビューが多い人気小説ランキング | 小説検索AI',
  description: `楽天ブックスの読者レビュー件数をもとにした人気小説ランキングTOP${LIMIT}。多くの読者に読まれ、評価されてきた定番作品を紹介します。`,
  alternates: { canonical: '/ranking' },
}

export default async function Ranking() {
  const { data, error } = await supabase
    .from('novels')
    .select('id, title, author, description, image_url, review_average, review_count')
    .like('image_url', 'http%')
    .order('review_count', { ascending: false })
    .limit(LIMIT * 2) // 除外後に LIMIT 件残るよう多めに取得

  // エラー時は例外にして、キャッシュ済みの前回ページを残す（空ページを配信しない）
  if (error) throw new Error(`ranking query failed: ${error.message}`)
  const novels = excludeAdult(data ?? []).slice(0, LIMIT)

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <nav className="text-xs text-slate-400 mb-4">
          <a href="/" className="hover:text-white">ホーム</a> › 人気小説ランキング
        </nav>
        <h1 className="text-2xl font-bold mb-4">読者レビューが多い人気小説ランキング</h1>

        <div className="text-slate-300 text-sm leading-relaxed space-y-3 mb-8">
          <p>
            楽天ブックスに寄せられた読者レビューの件数が多い順に、小説を{LIMIT}冊紹介しています。
            レビュー件数は「どれだけ多くの人が読み、感想を残したくなったか」の目安になるため、
            何を読むか迷ったときの最初の一冊探しに向いています。
          </p>
          <p>
            星の数は楽天ブックスの平均評価です。件数が多い作品ほど評価が安定しているので、
            同じくらいの評価なら件数の多い作品から選ぶと外れにくくなります。
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-4 mb-8 text-sm">
          <p className="text-white font-semibold mb-2">ランキングにない作品を探すには</p>
          <p className="text-slate-300 leading-relaxed">
            「伏線回収がすごいミステリー」「読後に余韻が残る話」のように、読みたい内容を文章で入力すると、
            約28,000冊のあらすじからAIが近い作品を探します。
          </p>
          <a href="/" className="inline-block mt-3 text-blue-400 hover:text-blue-300 text-xs">
            → トップページのAI検索で探す
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {novels.map((novel, i) => (
            <BookCard key={novel.id} novel={novel} rank={i + 1} />
          ))}
        </div>

        <p className="text-slate-500 text-xs mt-6">
          ※ レビュー件数・評価・あらすじ・表紙画像は楽天ブックスのデータを利用しています（1日1回更新）。
        </p>
      </div>
    </main>
  )
}

import { supabase } from '@/lib/supabase'
import SearchSection from './components/SearchSection'
import BookCard from './components/BookCard'
import { excludeAdult } from '@/lib/contentFilter'

// 1時間ごとに再生成。DB に接続できないときは前回生成したページを表示し続ける
export const revalidate = 3600

interface FeaturedNovel {
  id: number
  title: string
  author: string
  description: string
  image_url?: string | null
  review_average?: number | null
  review_count?: number | null
}

async function getFeaturedNovels() {
  const { data, error } = await supabase.rpc('get_featured_novels')
  // エラー時は例外にして、キャッシュ済みの前回ページを残す（作品のない空ページを配信しない）
  if (error) throw new Error(`get_featured_novels failed: ${error.message}`)
  return excludeAdult((data ?? []) as FeaturedNovel[])
}

export default async function Home() {
  const featured = await getFeaturedNovels()

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">

        {/* ヘッダー */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 tracking-tight">小説検索 AI</h1>
          <p className="text-slate-400 text-base">
            読みたい小説の雰囲気・要素を入力すると、AIがぴったりの作品を探します
          </p>
        </div>

        {/* サービス説明 */}
        <div className="bg-slate-800/50 border border-slate-700 rounded-2xl p-6 mb-8 text-sm text-slate-300 leading-relaxed space-y-2">
          <p className="font-semibold text-white text-base">📚 小説検索AIとは？</p>
          <p>約28,000冊の小説のあらすじをAIが解析し、あなたが読みたい本を見つけるサービスです。</p>
          <p>「主人公が天才だが隠して生活する話」「孤島で起きるミステリー」など、思い浮かんだ雰囲気やキャラクター・テーマを自由に入力するだけで、AIがあらすじの近い作品を提案し、それぞれのおすすめ理由を説明します。</p>
          <p>
            何を読むか決まっていないときは、読者レビューの多い作品をまとめた
            <a href="/ranking" className="text-blue-400 hover:text-blue-300">人気小説ランキング</a>
            もご覧ください。
          </p>
        </div>

        {/* 検索（クライアントコンポーネント） */}
        <SearchSection />

        {/* 注目の作品（サーバーサイドレンダリング） */}
        {featured.length > 0 && (
          <section className="mt-10" id="featured-section">
            <div className="flex items-baseline justify-between mb-3">
              <h2 className="text-lg font-bold text-white">注目の作品</h2>
              <a href="/ranking" className="text-xs text-blue-400 hover:text-blue-300">
                人気ランキングを見る →
              </a>
            </div>
            <div className="grid grid-cols-1 gap-4">
              {featured.map((novel) => (
                <BookCard key={novel.id} novel={novel} />
              ))}
            </div>
          </section>
        )}

      </div>
    </main>
  )
}

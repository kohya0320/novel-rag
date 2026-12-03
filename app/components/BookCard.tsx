import { rakutenLink, amazonLink } from '@/lib/links'

export interface BookCardNovel {
  id: number
  title: string
  author: string
  description: string | null
  image_url?: string | null
  review_average?: number | null
  review_count?: number | null
}

/** サーバーレンダリング用の書籍カード（トップページ・ジャンル別ページ共通） */
export default function BookCard({ novel, rank }: { novel: BookCardNovel; rank?: number }) {
  const avg = novel.review_average ?? 0
  const rounded = Math.round(avg)
  return (
    <article className="bg-slate-800 rounded-xl p-4 border border-slate-700 flex gap-3">
      {novel.image_url ? (
        <img src={novel.image_url} alt={novel.title} className="w-16 h-24 object-cover rounded shrink-0" loading="lazy" />
      ) : (
        <div className="w-16 h-24 bg-slate-700 rounded shrink-0 flex items-center justify-center text-slate-500 text-xs text-center leading-tight px-1">
          表紙
          <br />
          なし
        </div>
      )}
      <div className="flex flex-col flex-1 min-w-0">
        <h3 className="text-white text-sm font-bold leading-snug mb-1">
          {rank != null && <span className="text-slate-400 font-normal mr-1">{rank}.</span>}
          {novel.title}
        </h3>
        <p className="text-slate-400 text-xs mb-1">{novel.author}</p>
        {avg > 0 && (
          <p className="text-yellow-400 text-xs mb-1">
            {'★'.repeat(rounded)}
            {'☆'.repeat(5 - rounded)}
            <span className="text-slate-400 ml-1">
              {avg.toFixed(1)}
              {novel.review_count ? `（レビュー${novel.review_count.toLocaleString()}件）` : ''}
            </span>
          </p>
        )}
        {novel.description && (
          <p className="text-slate-300 text-xs leading-relaxed mb-2 line-clamp-3">{novel.description}</p>
        )}
        <div className="mt-auto flex gap-2 flex-wrap">
          <a
            href={rakutenLink(novel.title)}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="bg-red-600 hover:bg-red-500 text-white text-xs font-semibold px-3 py-1 rounded-full transition-colors"
          >
            楽天ブックスで確認する
          </a>
          <a
            href={amazonLink(novel.title)}
            target="_blank"
            rel="nofollow sponsored noopener noreferrer"
            className="bg-yellow-500 hover:bg-yellow-400 text-slate-900 text-xs font-semibold px-3 py-1 rounded-full transition-colors"
          >
            Amazonで確認する
          </a>
        </div>
      </div>
    </article>
  )
}

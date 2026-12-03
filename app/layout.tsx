import type { Metadata } from 'next'
import Script from 'next/script'
import './globals.css'

export const metadata: Metadata = {
  title: '小説検索AI - 読みたい小説をAIが見つける',
  description: '約28,000冊の小説のあらすじをAIが解析。読みたい小説の雰囲気やテーマを文章で入力するだけで、あらすじの近い作品とおすすめ理由を提案します。',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body>
        <header className="bg-slate-900 border-b border-slate-800">
          <div className="container mx-auto px-4 max-w-3xl flex items-center justify-between h-12">
            <a href="/" className="text-white font-bold text-sm hover:text-slate-300 transition">
              📚 小説検索AI
            </a>
            <nav className="flex items-center gap-4 text-xs text-slate-400">
              <a href="/" className="hover:text-white transition">ホーム</a>
              <a href="/ranking" className="hover:text-white transition">ランキング</a>
              <a href="/about" className="hover:text-white transition">このサービスについて</a>
              <a href="/privacy" className="hover:text-white transition hidden sm:inline">プライバシーポリシー</a>
            </nav>
          </div>
        </header>
        {children}
        <footer className="bg-slate-900 border-t border-slate-800 py-8 text-center text-xs text-slate-500 space-y-3">
          <nav className="flex flex-wrap justify-center gap-4">
            <a href="/" className="hover:text-slate-300">ホーム</a>
            <a href="/ranking" className="hover:text-slate-300">人気小説ランキング</a>
            <a href="/about" className="hover:text-slate-300">このサービスについて</a>
            <a href="/privacy" className="hover:text-slate-300">プライバシーポリシー</a>
          </nav>
          <p>書籍データ提供：楽天ブックス ／ 当サイトは楽天アフィリエイト・Amazonアソシエイトに参加しています</p>
          <p>© 小説検索AI</p>
        </footer>
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7740553441831307"
          crossOrigin="anonymous"
          strategy="afterInteractive"
        />
      </body>
    </html>
  )
}

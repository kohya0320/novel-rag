export default function About() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white">
      <div className="container mx-auto px-4 py-12 max-w-3xl">
        <h1 className="text-3xl font-bold mb-8">小説検索AIとは</h1>

        <div className="space-y-8 text-slate-300 leading-relaxed">
          <section>
            <h2 className="text-xl font-semibold text-white mb-3">サービス概要</h2>
            <p>
              小説検索AIは、28,000冊以上の小説データベースをAIが解析し、あなたが読みたい本をぴったり見つけるサービスです。
              タイトルや著者名だけでなく、読みたい小説の雰囲気・テーマ・キャラクターの特徴などを自然な文章で入力するだけで、AIが最適な作品を提案します。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">使い方</h2>
            <ol className="list-decimal pl-6 space-y-2">
              <li>検索欄に読みたい小説の特徴を自由に入力してください</li>
              <li>必要に応じてジャンルで絞り込めます</li>
              <li>「小説を探す」ボタンを押すと、AIがデータベースから類似作品を検索します</li>
              <li>検索結果の各作品に「おすすめ理由」が表示されます</li>
              <li>気に入った作品は楽天ブックスやAmazonで購入できます</li>
            </ol>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">検索例</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li>主人公が才能を隠して学園生活を送る小説</li>
              <li>最初は弱い主人公が努力して最強になる物語</li>
              <li>伏線回収がすごくて最後に驚くミステリー</li>
              <li>読後に感動できる、余韻の残る小説</li>
              <li>仲間との成長や友情を楽しめるファンタジー</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">対応ジャンル</h2>
            <ul className="list-disc pl-6 space-y-1">
              <li><strong className="text-white">ミステリー・サスペンス</strong>：謎と緊張感に満ちた作品</li>
              <li><strong className="text-white">SF・ホラー</strong>：未知の科学技術や宇宙、恐怖を描いた作品</li>
              <li><strong className="text-white">ロマンス</strong>：心揺さぶる恋愛を描いた作品</li>
              <li><strong className="text-white">海外小説</strong>：世界各国の名作・話題作</li>
              <li><strong className="text-white">日本小説</strong>：日本の作家による幅広い作品</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">技術について</h2>
            <p>
              本サービスはベクトル検索（RAG）技術を使用しています。入力されたテキストをAIがベクトルに変換し、
              データベース内の28,000冊以上の小説と意味的な類似度を計算して検索結果を返します。
              単純なキーワードマッチではなく、文章の意図や雰囲気を理解した検索が可能です。
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-white mb-3">書籍データについて</h2>
            <p>
              書籍情報（タイトル・著者・あらすじ・表紙画像・評価）は楽天ブックスAPIより取得しています。
              本サービスは楽天アフィリエイトおよびAmazonアソシエイトに参加しており、
              リンク経由でご購入いただいた場合に紹介料が発生することがあります。
            </p>
          </section>
        </div>

        <div className="mt-10">
          <a href="/" className="text-blue-400 hover:text-blue-300 text-sm">← トップページに戻る</a>
        </div>
      </div>
    </main>
  )
}

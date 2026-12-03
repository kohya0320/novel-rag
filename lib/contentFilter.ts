/**
 * 成人向け・性的なコンテンツの除外フィルター。
 *
 * 楽天ブックスの小説ジャンルには、グラビア写真集・官能小説などが混在している。
 * これらは小説検索サービスとして不適切であり、Google AdSense のポリシー
 * （アダルト・性的なコンテンツ）にも抵触するため、表示経路すべてで除外する。
 */

/** 写真集・グラビア系（小説ではないもの） */
const PHOTOBOOK_TITLE = /写真集|フォトブック|photo ?book|グラビア|ヌード/i
const PHOTOBOOK_DESC = /[A-KＡ-Ｋ]カップ|セクシー女優|グラドル|グラビア|巨乳|爆乳|美乳|ヌード|ハイレグ|美尻|股下\d|バスト\d|AV女優/i

/** 官能小説・性的表現 */
const EROTIC_TITLE =
  /淫|みだら|官能|性春|痴女|人妻|未亡人|熟女|ふしだら|女体|発情|調教|童貞|処女(?!作)|夜這|寝取|快楽|蜜楽|蜜ぱら|(?<![ピイ])エロ(?!ー)|SM嬢|艶想|秘めゆり|女流みだら|色欲|情事/
const EROTIC_DESC =
  /官能(小説|サスペンス|ロマン|短篇|ショート|作家|エンタメ|時代)|エロス|淫ら|淫靡|淫媚|愛欲|情欲|欲情|性愛|肉欲|絶頂|愛撫|乳首|乳房|童貞|セクシー女優|風俗嬢|ソープ/

/** 官能小説・グラビア写真集が中心の著者・撮影者 */
const ADULT_AUTHORS = [
  '睦月影郎', '草凪優', '葉月奏太', '橘真児', '霧原一輝', '桜井真琴', '沢里裕二', '八神淳一',
  '安達瑶', '鳴海丈', '牧村僚', '藍川京', '永田守弘', '西野花', '津村しおり', '永井ひろみ',
  '富田恭透', 'マキハラススム', '原田武尚', 'comeme.', '中山雅文', '小塚毅之', '田畑竜三郎',
  'GOTASUZUKI', 'manimanium', '篠原潔', '清田大介', '桜樹ルイ', '紗倉まな', '希島あいり',
]

const normalize = (s: string) => s.replace(/[\s　]/g, '')

export interface FilterableNovel {
  title: string
  author?: string | null
  description?: string | null
}

export function isAdultContent(novel: FilterableNovel): boolean {
  const title = novel.title ?? ''
  const desc = (novel.description ?? '').slice(0, 400)
  const author = normalize(novel.author ?? '')

  if (PHOTOBOOK_TITLE.test(title)) return true
  if (EROTIC_TITLE.test(title)) return true
  if (ADULT_AUTHORS.some((a) => author.includes(a))) return true

  // 説明文は単発の語では誤検出が多いため、2語以上の一致で判定
  const descHits =
    (desc.match(new RegExp(PHOTOBOOK_DESC.source, 'gi'))?.length ?? 0) +
    (desc.match(new RegExp(EROTIC_DESC.source, 'g'))?.length ?? 0)
  return descHits >= 2
}

export const excludeAdult = <T extends FilterableNovel>(novels: T[]): T[] =>
  novels.filter((n) => !isAdultContent(n))

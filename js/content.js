// ============================================================
// 中身のデータ。文言・スポット・ルールはここだけを直す。
// ============================================================
window.CONTENT = {
  TITLE: '流域のきろく',
  SUB: '石オタクと歩く、荒川源流フィールドワーク 2days',
  DAYS: { 1: 'DAY1 横瀬（11/28）', 2: 'DAY2 秩父（11/29）' },

  // フィールドのスポット。DAY1・DAY2 ともユーザーの Google マップのルート（2026-11-28）から。approx: true は概算（寺坂棚田）。
  // 当日、投影画面の地図で「スポット調整」をオンにして、ピンをドラッグすれば直せる（GAS に保存される）。
  SPOTS: [
    { id: 'area898', day: 1, name: 'Area898', lat: 35.9866818, lng: 139.1025034 },
    { id: 'morigawa', day: 1, name: 'MORIGAWA', lat: 35.9888202, lng: 139.1051395 },
    { id: 'terasaka', day: 1, name: '寺坂棚田', lat: 35.97950, lng: 139.09400, approx: true },
    { id: 'yokozegawa', day: 1, name: '横瀬川（石拾い）', lat: 35.9876255, lng: 139.1047725 }, // ウォーターパーク シラヤマ
    { id: 'seibu', day: 2, name: '秩父駅', lat: 35.9986002, lng: 139.0858069 },
    { id: 'imashige', day: 2, name: '⑦今重の井戸', lat: 36.0017084, lng: 139.0886018 },
    { id: 'mizawa', day: 2, name: '⑥みさわの井戸', lat: 36.0032468, lng: 139.0888419 },
    { id: 'chichibu-jinja', day: 2, name: '秩父神社（乾の井戸）', lat: 35.9976189, lng: 139.0841388 },
    { id: 'michinoeki', day: 2, name: '道の駅ちちぶ', lat: 35.9973189, lng: 139.0892740 },
    { id: 'imamiya', day: 2, name: '今宮神社（清龍の滝）', lat: 35.9943434, lng: 139.0796071 },
    { id: 'takisaka', day: 2, name: '知知父瀧坂水神社', lat: 35.9878196, lng: 139.0716809 },
    { id: 'bukou', day: 2, name: '武甲酒造', lat: 36.0002760, lng: 139.0843149 },
    { id: 'skylounge', day: 2, name: 'SKY-LOUNGE', lat: 35.9948817, lng: 139.0840213 },
    { id: 'other', day: 0, name: 'その他・移動中', lat: null, lng: null }
  ],

  // 何で感じた？ → バーチャルの森に生えるもの
  SENSES: {
    see:    { label: '見た',       icon: '👁', grows: '鳥が飛ぶ', done: '鳥が飛びました',   color: '#1E5081' },
    hear:   { label: '聞いた',     icon: '👂', grows: '風が吹く', done: '風が吹きました',   color: '#3E95A8' },
    touch:  { label: 'さわった',   icon: '✋', grows: '木が生える', done: '木が1本生えました', color: '#1B5D52' },
    smell:  { label: 'におい・味', icon: '👃', grows: '花が咲く', done: '花が咲きました',   color: '#B8507A' },
    wonder: { label: '疑問・気づき', icon: '💡', grows: '芽が出る', done: '芽が出ました', color: '#8A7A12' }
  },
  SENSE_ORDER: ['see', 'hear', 'touch', 'smell', 'wonder'],

  // 2軸マトリクス（x: -1 ミクロ ↔ +1 マクロ、y: +1 理屈・構造 ↔ -1 感覚・エモい）
  AXES: {
    left: 'ミクロ', leftSub: '足元・石・虫',
    right: 'マクロ', rightSub: '地形・空・流域全体',
    top: '理屈・構造の発見', bottom: '感覚・エモい体験'
  },

  REACTS: {
    wakaru: { label: 'わかる！', icon: '🤝' },
    oh:     { label: 'おっ！',   icon: '✨', sub: '新しい視点' }
  },

  // 参加者のアイコン
  ICONS: ['🦊', '🐟', '🐦', '🦌', '🐸', '🦉', '🐿️', '🐞', '🦋', '🐢', '🦆', '🐌', '🍄', '🌿', '🪨', '💧'],

  // バーチャルの森に、記録の件数に応じて出てくる生き物（件数, 絵文字, 場所）
  CREATURES: [
    [4, '🐟', 'river'], [8, '🐸', 'bank'], [12, '🦋', 'air'], [16, '🦌', 'land'],
    [20, '🐿️', 'land'], [25, '🦆', 'river'], [30, '🦉', 'tree'], [36, '🐞', 'land'],
    [42, '🐟', 'river'], [50, '🦌', 'land'], [60, '🦋', 'air']
  ],

  // 投影画面の地図に重ねる「水の浸み込みやすさマップ」（長谷川怜思氏／八千代エンジニヤリング）
  //   元：SHIMIKOMI_YOKOZE_CHICHIBU.tif（JGD2011 平面直角IX系）→ tools/make_tiles.py でタイルにした（2026-11-28）
  WATER_MAP: {
    name: '水の浸み込みやすさ',
    url: 'tiles/shimikomi/{z}/{x}/{y}.webp',
    bounds: [[35.978351, 139.065115], [36.009618, 139.113048]],
    minNativeZoom: 12, maxNativeZoom: 17, opacity: 0.75,
    attribution: '水の浸み込みやすさマップ：基盤地図情報（5m・10mメッシュ標高）、地理院地図「淡色地図」を用いて八千代エンジニヤリング（株）が作成',
    legend: [
      ['linear-gradient(90deg,#E0603A,#E8C33A)', '水が浸み込みやすい土地'],
      ['linear-gradient(90deg,#7CC84A,#2F8FB0,#2B4A9A)', '水が湧きだしやすい土地'],
      ['linear-gradient(90deg,#222,#999)', '硬い岩盤が露出する土地']
    ]
  },

  // 次のフィールドワークのお題（TANIMORI のゲームの終わりに出る QR から ?odai=water,soil のように開く）
  ODAI: {
    water:  { label: '水の循環', title: '水のめぐりを確かめよう', hint: '湧き水・井戸・川の流れ。水の温度や量、どこから来てどこへ行くのか' },
    soil:   { label: '土の健康', title: '土の健康を確かめよう', hint: '足もとの土のやわらかさ、落ち葉、石、生き物のすみか' },
    mix:    { label: '多種共存', title: '森のまざり具合を確かめよう', hint: '木の種類、下草、鳥や虫の声。スギ・ヒノキだけの森とのちがい' },
    buffer: { label: '里と森のバッファー', title: '里と森のさかい目を確かめよう', hint: '田畑・茅場・生け垣・石積み。獣の足あとや、人の手が入っているところ' },
    heart:  { label: '森との出会い', title: '森との出会いを確かめよう', hint: '森に入って感じたこと、音、におい、だれかと分かち合いたいこと' }
  },

  // 発見カードのレア度：★1 から、わかる！1点・おっ！2点の合計3点ごとに★が1つ増える（最大★5）
  rarity(w, o) { return Math.min(5, 1 + Math.floor((w + o * 2) / 3)); }
};

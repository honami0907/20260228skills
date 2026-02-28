// ====== MOCK DATA (mock_data.js) ======
const MOCK_DATA = [
    // --- ビジネス系 (取引先・上司) ---
    {
        id: "b001", tags: { relation: ["取引先", "上司"], budget: ["¥3,000〜¥5,000", "¥5,000〜¥10,000"], situation: ["手土産", "お礼", "季節の挨拶"] },
        name: "toyoda茶園 季節の和紅茶セット", brand: "THE TEA MASTER", price_range: "¥3,500", image_url: "https://picsum.photos/seed/gift_b001/400/400",
        story: "ビジネスシーンでの手土産として、相手の好みに左右されにくい上品な和紅茶のセットをセレクトしました。重すぎない心遣いとして最適です。",
        message_idea: "いつも大変お世話になっております。ささやかですが、休息のひとときにお楽しみいただける和紅茶をお持ちしました。"
    },
    {
        id: "b002", tags: { relation: ["取引先", "上司"], budget: ["¥5,000〜¥10,000", "¥10,000〜"], situation: ["お詫び", "お礼", "手土産", "季節の挨拶"] },
        name: "老舗料亭の特撰和風出汁セット", brand: "KYOTO UMAMI", price_range: "¥8,000", image_url: "https://picsum.photos/seed/gift_b002/400/400",
        story: "目上の方やきちんとした場面にふさわしい、実用的で高品質な一品。ご家族がいらっしゃる方にも喜ばれる「消えもの」の最高峰です。",
        message_idea: "日頃のご厚情に深く感謝申し上げます。ご家族の皆様でお楽しみいただければ幸甚です。"
    },
    {
        id: "b003", tags: { relation: ["取引先", "上司", "友人"], budget: ["〜¥3,000", "¥3,000〜¥5,000"], situation: ["手土産", "お礼", "その他"] },
        name: "熟成クラフトツナ缶ボックス", brand: "OCEAN CRAFT", price_range: "¥2,500", image_url: "https://picsum.photos/seed/gift_b003/400/400",
        story: "少し気が利いた、お酒のお供にもなる一品。甘いものが苦手な方への手土産として、記憶に残るチョイスです。",
        message_idea: "お酒に合う珍しいツナの逸品を見つけました。ぜひ晩酌のお供にしていただければ幸いです。"
    },
    {
        id: "b004", tags: { relation: ["取引先", "上司"], budget: ["¥10,000〜"], situation: ["お礼", "季節の挨拶", "お詫び"] },
        name: "ヴィンテージ・シャンパーニュ", brand: "MAISON DE BULLES", price_range: "¥15,000", image_url: "https://picsum.photos/seed/gift_b004/400/400",
        story: "重要な取引先や恩人への深い感謝を示す、品質と格を兼ね備えた一本。特別な日を彩る確かな選択です。お酒好きな方に。",
        message_idea: "これまでの多大なるご支援に、心より感謝申し上げます。ささやかながら、感謝のしるしをお贈りします。"
    },
    {
        id: "b005", tags: { relation: ["上司", "家族", "取引先"], budget: ["¥5,000〜¥10,000"], situation: ["手土産", "お礼", "季節の挨拶"] },
        name: "特選和牛ローストビーフ", brand: "NIPPON MEAT", price_range: "¥8,500", image_url: "https://picsum.photos/seed/gift_b005/400/400",
        story: "「お肉が好き」な方や、ご家族がいらっしゃる方へ。調理の手間がなく、そのまま食卓の主役になる贅沢な体験を贈ります。",
        message_idea: "美味しいお肉を見つけましたので、週末にでも皆様で召し上がっていただければ幸いです。"
    },
    {
        id: "b006", tags: { relation: ["取引先", "上司"], budget: ["〜¥3,000", "¥3,000〜¥5,000"], situation: ["手土産", "季節の挨拶"] },
        name: "高級抹茶のフィナンシェ詰め合わせ", brand: "KYOTO GREEN", price_range: "¥3,200", image_url: "https://picsum.photos/seed/gift_b006/400/400",
        story: "甘いものが好きな取引先へ。日持ちが良く、個包装でオフィスでも配りやすい、上質な抹茶の香りが立つ和洋折衷のお菓子です。",
        message_idea: "社内で皆様と召し上がっていただけるようなお菓子をお持ちしました。"
    },
    {
        id: "b007", tags: { relation: ["取引先", "上司"], budget: ["¥10,000〜"], situation: ["手土産", "お礼", "季節の挨拶"] },
        name: "老舗の極上キャビアとブリニセット", brand: "ROYAL STURGEON", price_range: "¥12,000", image_url: "https://picsum.photos/seed/gift_b007/400/400",
        story: "お酒、特にワインやシャンパンを好む特別な上司・取引先へ。自宅でレストランの味が楽しめる至高のグルメギフトです。",
        message_idea: "お酒のお供として特別な一品を選ばせていただきました。奥様とぜひお楽しみください。"
    },
    {
        id: "b008", tags: { relation: ["取引先", "同僚"], budget: ["〜¥3,000"], situation: ["お礼", "その他"] },
        name: "名入れ可能な高級木製ボールペン", brand: "CRAFT WOOD", price_range: "¥2,800", image_url: "https://picsum.photos/seed/gift_b008/400/400",
        story: "昇進祝いやちょっとしたお礼に。消え物ではないけれど実用的で、デスク周りにあると重宝する品のある文房具です。",
        message_idea: "日頃の感謝を込めて。お仕事の際にご活用いただければ嬉しいです。"
    },

    // --- プライベート系・友人・恋人 ---
    {
        id: "p001", tags: { relation: ["友人", "恋人"], budget: ["¥3,000〜¥5,000", "¥5,000〜¥10,000"], situation: ["誕生日", "お礼", "その他"] },
        name: "ヒノキと黒文字のルームミスト", brand: "FOREST AROMA", price_range: "¥4,500", image_url: "https://picsum.photos/seed/gift_p001/400/400",
        story: "形に残らず、しかし日常の質を上げる「香りのギフト」。忙しい日々に、深呼吸のリラックスタイムを贈ることができます。",
        message_idea: "いつもお疲れ様！たまにはゆっくり休んでほしくて、最近私のお気に入りの香りを贈ります。"
    },
    {
        id: "p002", tags: { relation: ["友人", "恋人", "家族"], budget: ["¥10,000〜"], situation: ["誕生日", "その他"] },
        name: "クリスタルガラスのペアタンブラー", brand: "LUMIERE", price_range: "¥12,000", image_url: "https://picsum.photos/seed/gift_p002/400/400",
        story: "特別な日の贈り物に、日常を少し特別にするアイテムを。重厚感と透明感が美しいグラスは、お酒や特別な一杯に最適です。",
        message_idea: "特別なお祝いの日に。このグラスで、これからの素敵な時間を一緒に乾杯できたら嬉しいです。"
    },
    {
        id: "p003", tags: { relation: ["友人", "恋人", "自分"], budget: ["¥3,000〜¥5,000"], situation: ["誕生日", "手土産", "その他"] },
        name: "クラフトジン 小瓶セット", brand: "BOTANICAL SPIRITS", price_range: "¥4,200", image_url: "https://picsum.photos/seed/gift_p003/400/400",
        story: "お酒好きで新しいもの好きな方へ。複数のボタニカルの香りを少しずつ飲み比べできる、体験型のリカーコレクションです。",
        message_idea: "色々な香りが楽しめるジンを見つけたよ。今度一緒に飲み比べしよう！"
    },
    {
        id: "p004", tags: { relation: ["恋人", "自分", "友人"], budget: ["¥5,000〜¥10,000"], situation: ["誕生日", "お礼"] },
        name: "無水調理もできるホーロー小鍋", brand: "KITCHEN CRAFT", price_range: "¥7,500", image_url: "https://picsum.photos/seed/gift_p004/400/400",
        story: "料理を楽しむ方へ。実用的でありながら、キッチンにあるだけでテンションが上がる美しいデザインの調理器具。",
        message_idea: "いつも美味しいご飯を作ってくれてありがとう！これを使ってまた新しい料理に挑戦してみてね。"
    },
    {
        id: "p005", tags: { relation: ["友人", "同僚"], budget: ["〜¥3,000", "¥3,000〜¥5,000"], situation: ["お礼", "誕生日", "その他"] },
        name: "オーガニックバスソルト ギフト", brand: "NATURE SPA", price_range: "¥3,200", image_url: "https://picsum.photos/seed/gift_p005/400/400",
        story: "日々の疲れを癒す、上質なバスソルトのセット。相手に気を使わせず、かつリッチな気分を味わってもらえる鉄板のプレゼントです。",
        message_idea: "最近忙しそうだから、お風呂でゆっくりリフレッシュしてね！"
    },
    {
        id: "p006", tags: { relation: ["友人", "恋人"], budget: ["¥5,000〜¥10,000"], situation: ["誕生日", "その他"] },
        name: "ワイヤレス アロマディフューザー", brand: "ZEN LIFE", price_range: "¥6,800", image_url: "https://picsum.photos/seed/gift_p006/400/400",
        story: "寝室やデスク周りで使えるコンパクトなディフューザー。香りグッズが好きな女性・男性問わず、インテリアとしても好まれます。",
        message_idea: "お部屋時間がもっと快適になるように。好きな香りで癒されてね。"
    },
    {
        id: "p007", tags: { relation: ["恋人", "自分"], budget: ["¥10,000〜"], situation: ["誕生日", "お礼", "その他"] },
        name: "高級カシミヤの無地マフラー", brand: "WARMTH ESSENTIALS", price_range: "¥14,000", image_url: "https://picsum.photos/seed/gift_p007/400/400",
        story: "秋冬の誕生日や記念日に。肌触りの良い上質なカシミヤは、大切に長く使ってもらえる、愛情の伝わる温かいギフトです。",
        message_idea: "寒くなってきたから、風邪ひかないようにね。いつもありがとう。"
    },
    {
        id: "p008", tags: { relation: ["友人", "恋人"], budget: ["〜¥3,000"], situation: ["手土産", "お礼", "その他"] },
        name: "世界のクラフトビール飲み比べ5本", brand: "HOPS & MALT", price_range: "¥2,900", image_url: "https://picsum.photos/seed/gift_p008/400/400",
        story: "ビール党の友人へのカジュアルなプレゼント。色々なデザインのラベルを見て盛り上がりつつ、パーティーの手土産としても万能です。",
        message_idea: "ビール好きにはたまらないセットを見つけたよ！今度一緒に飲もう！"
    },

    // --- 家族向け ---
    {
        id: "f001", tags: { relation: ["家族"], budget: ["¥5,000〜¥10,000", "¥10,000〜"], situation: ["季節の挨拶", "誕生日", "お礼"] },
        name: "厳選ご当地お取り寄せ鍋セット", brand: "LOCAL TASTE", price_range: "¥8,500", image_url: "https://picsum.photos/seed/gift_f001/400/400",
        story: "家族団らんの時間を創出する「体験」のギフト。皆で食卓を囲む喜びを贈ることができます。",
        message_idea: "美味しいお鍋のセットを見つけたから送ります。今度帰った時にまた一緒に美味しいものを食べようね！"
    },
    {
        id: "f002", tags: { relation: ["家族"], budget: ["¥5,000〜¥10,000"], situation: ["誕生日", "季節の挨拶"] },
        name: "高級フルーツコンポート詰め合わせ", brand: "ORCHARD HARVEST", price_range: "¥6,000", image_url: "https://picsum.photos/seed/gift_f002/400/400",
        story: "年代を問わず安心して楽しめるフルーツのコンポート。日持ちも良く、好きな時に少しずつ味わえる優しさがあります。甘いものが好きなご両親に。",
        message_idea: "季節の美味しいフルーツを送ります。体に気をつけて、みんなで食べてね。"
    },
    {
        id: "f003", tags: { relation: ["家族", "自分"], budget: ["¥10,000〜"], situation: ["誕生日", "その他"] },
        name: "高機能シルクパジャマ", brand: "DREAM WEAR", price_range: "¥18,000", image_url: "https://picsum.photos/seed/gift_f003/400/400",
        story: "人生の1/3を占める睡眠時間を豊かにする、極上の肌触り。自分ではなかなか買わない上質なインナーウェアこそ、記憶に残ります。",
        message_idea: "毎日お仕事お疲れ様！ぐっすり眠れるように、肌触りのいいパジャマをプレゼントします。"
    },
    {
        id: "f004", tags: { relation: ["家族"], budget: ["¥3,000〜¥5,000", "¥5,000〜¥10,000"], situation: ["お礼", "季節の挨拶", "手土産"] },
        name: "無塩・無添加の高級ミックスナッツ缶", brand: "NUTS GOURMET", price_range: "¥4,000", image_url: "https://picsum.photos/seed/gift_f004/400/400",
        story: "健康を気にするご両親へ。お酒のおつまみとしても、小腹が空いた時の栄養補給としても最適で、毎日の生活に寄り添います。",
        message_idea: "体に良いナッツを送るね。無理せず元気でいてください。"
    },
    {
        id: "f005", tags: { relation: ["家族"], budget: ["¥10,000〜"], situation: ["誕生日", "季節の挨拶"] },
        name: "極厚・本革の家庭用スリッパ", brand: "HOME CRAFT", price_range: "¥16,000", image_url: "https://picsum.photos/seed/gift_f005/400/400",
        story: "冷え性のお母様や、家での時間を大事にしているお父様へ。履き込むほどに足に馴染む、一生モノのルームシューズです。",
        message_idea: "足元から暖かくして、家でのんびり過ごしてね。"
    },
    {
        id: "f006", tags: { relation: ["家族", "友人"], budget: ["¥5,000〜¥10,000"], situation: ["手土産", "誕生日"] },
        name: "こだわり素材の特製チーズケーキ", brand: "CHEESE MASTER", price_range: "¥5,500", image_url: "https://picsum.photos/seed/gift_f006/400/400",
        story: "甘いスイーツが好きな家族みんなで食べられる、濃厚なチーズケーキ。切り分けて家族団欒の時間を盛り上げます。",
        message_idea: "人気の美味しいケーキを買ってみたよ！帰省した時にみんなで食べよう。"
    },
    {
        id: "f007", tags: { relation: ["家族"], budget: ["〜¥3,000", "¥3,000〜¥5,000"], situation: ["お礼", "手土産"] },
        name: "国産野菜の手作りスープセット", brand: "FARM TO BOWL", price_range: "¥3,500", image_url: "https://picsum.photos/seed/gift_f007/400/400",
        story: "離れて暮らすお子様や、手軽に栄養を摂りたいご家族へ。お湯を注ぐだけで本格的なホッとする味が楽しめます。",
        message_idea: "忙しい時でもしっかり野菜をとってね！"
    },

    // --- オールマイティー・カジュアル・低予算 ---
    {
        id: "a001", tags: { relation: ["友人", "同僚", "自分"], budget: ["〜¥3,000"], situation: ["お礼", "手土産", "その他"] },
        name: "発酵バターのプレミアムガレット", brand: "LA PETITE PATISSERIE", price_range: "¥1,800", image_url: "https://picsum.photos/seed/gift_a001/400/400",
        story: "万人受けする焼き菓子も、素材にこだわったパッケージの美しいものを選べば立派なギフトに。気を使わせない価格帯で最適です。",
        message_idea: "ほんの気持ちですが、美味しいお菓子を見つけたのでおすそ分けです！"
    },
    {
        id: "a002", tags: { relation: ["友人", "同僚", "恋人"], budget: ["〜¥3,000", "¥3,000〜¥5,000"], situation: ["手土産", "お礼"] },
        name: "スペシャリティコーヒー ドリップパック", brand: "ROASTERS", price_range: "¥2,200", image_url: "https://picsum.photos/seed/gift_a002/400/400",
        story: "コーヒー好きの方へ。器具がなくても本格的な味が楽しめるドリップパックは、オフィスでも自宅でも重宝される万能ギフトです。",
        message_idea: "いつもお疲れ様です。一息つきたい時に美味しいコーヒーをどうぞ！"
    },
    {
        id: "a003", tags: { relation: ["同僚", "友人", "取引先"], budget: ["〜¥3,000"], situation: ["手土産", "その他"] },
        name: "無添加ドライフルーツボックス", brand: "SUN DRIED", price_range: "¥2,000", image_url: "https://picsum.photos/seed/gift_a003/400/400",
        story: "健康志向の方や、ちょっとしたおやつを探している方に。見た目もカラフルで美しく、罪悪感なく楽しめるスイーツです。",
        message_idea: "ヘルシーなドライフルーツを見つけたので。小腹が空いた時にでもつまんでね！"
    },
    {
        id: "a004", tags: { relation: ["同僚", "友人"], budget: ["〜¥3,000"], situation: ["お礼", "手土産"] },
        name: "高級ジャムとバターナイフのセット", brand: "MORNING BLISS", price_range: "¥2,800", image_url: "https://picsum.photos/seed/gift_a004/400/400",
        story: "パンが好きな方へ。朝の時間が少し贅沢になるフルーツたっぷりのジャムです。可愛いバターナイフ付きで実用性も兼ね備えます。",
        message_idea: "朝ごはんに使ってみてね！いつもお世話になってます。"
    },
    {
        id: "a005", tags: { relation: ["同僚", "友人"], budget: ["〜¥3,000"], situation: ["お詫び", "お礼", "その他"] },
        name: "心和むアソートティーバッグ10種", brand: "TEA & CO", price_range: "¥1,500", image_url: "https://picsum.photos/seed/gift_a005/400/400",
        story: "ちょっとしたお礼やご挨拶に間違いのない紅茶ギフト。パッケージが可愛く、毎日どれを飲むか選ぶ楽しさがあります。",
        message_idea: "ささやかですが、感謝のしるしです。気分に合わせて楽しんでください！"
    },

    // --- 境界値テスト用 ---
    {
        id: "z999", tags: { relation: [], budget: [], situation: [] },
        name: "Premium Selection A (Borderless Test)", brand: "NO BRAND", price_range: "¥10,000~", image_url: "https://picsum.photos/seed/gift_z999/400/400",
        story: "このテキストは境界値テスト用の非常に長いテキストです。AIソムリエが生成したウンチクが予想外に長くなった場合でも、UIが崩れることなく美しく表示されるかを確認するダミーデータです。日本語と English が混在し、1234567890 などの数字も含まれます。改行も\n発生する可能性があります。",
        message_idea: "テストテスト。短いメッセージ。"
    }
];

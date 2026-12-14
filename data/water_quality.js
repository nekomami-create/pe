window.PE_WATER_QUALITY_STANDARDS = [
  {
    "no": 1,
    "name": "一般細菌",
    "shortName": "一般細菌",
    "group": "健康",
    "subGroup": "微生物・病原生物指標",
    "standard": "1mLの検水で形成される集落数が100以下であること",
    "shortValue": "100 CFU/mL以下（集落数100以下）",
    "distractors": [
      "検出されないこと（0 CFU/mL）",
      "10 CFU/mL以下（集落数10以下）",
      "500 CFU/mL以下（集落数500以下）"
    ],
    "highFreq": true,
    "revisionNote": "",
    "clue": "標準寒天培地（36±1℃・24時間）で培養される細菌数の指標（従属栄養細菌は別途・水質管理目標設定項目）。浄水処理・消毒・配水系全体の衛生状態の指標となる（100mLではなく1mLあたりで判定）。",
    "peNote": "1mLの検水で集落数100以下。大腸菌（検出されないこと）と混同注意。配水系での滞留や消毒不備の指標となる。",
    "relatedCardId": 67
  },
  {
    "no": 2,
    "name": "大腸菌",
    "shortName": "大腸菌",
    "group": "健康",
    "subGroup": "微生物・病原生物指標",
    "standard": "検出されないこと",
    "shortValue": "検出されないこと",
    "distractors": [
      "1mLの検水で集落数が10以下",
      "1mLの検水で集落数が100以下",
      "100mLあたり1個以下"
    ],
    "highFreq": true,
    "revisionNote": "平成16年改正で「大腸菌群」から「大腸菌」へ変更",
    "clue": "糞便汚染の直接的指標であり、原水で検出された場合はクリプトスポリジウム等汚染のおそれ判断（地表水以外ならレベル3、地表水ならレベル4）の根拠となる。",
    "peNote": "水道水（給水栓）では検出されないこと。原水では嫌気性芽胞菌とともにクリプトスポリジウム等対策指針の指標菌として必須。",
    "relatedCardId": 2
  },
  {
    "no": 3,
    "name": "カドミウム及びその化合物",
    "shortName": "カドミウム",
    "group": "健康",
    "subGroup": "重金属・無機物質",
    "standard": "カドミウムの量に関して、0.003 mg/L以下であること",
    "shortValue": "0.003 mg/L以下",
    "distractors": [
      "0.01 mg/L以下",
      "0.0005 mg/L以下",
      "0.03 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "平成22年4月強化（0.01→0.003 mg/L）",
    "clue": "イタイイタイ病の原因物質として知られる腎毒性重金属で、亜鉛メッキ鋼管の微量不純物等からも問題になりうる。",
    "peNote": "基準値0.003 mg/L以下。他の多くの重金属（鉛・ヒ素・セレンの0.01 mg/L）の約1/3（3倍超厳しい水準）である点に注意。",
    "relatedCardId": null
  },
  {
    "no": 4,
    "name": "水銀及びその化合物",
    "shortName": "水銀",
    "group": "健康",
    "subGroup": "重金属・無機物質",
    "standard": "水銀の量に関して、0.0005 mg/L以下であること",
    "shortValue": "0.0005 mg/L以下",
    "distractors": [
      "0.005 mg/L以下",
      "0.001 mg/L以下",
      "0.01 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "金属・無機系基準の中で極めて低い濃度（0.5 µg/L）に制限され、生体蓄積性・神経毒性が問題となる重金属。",
    "peNote": "無機項目のうち最小水準の0.0005 mg/L以下（500 ng/L相当）。PFOS/PFOA（50 ng/L）はさらにその1/10。",
    "relatedCardId": null
  },
  {
    "no": 5,
    "name": "セレン及びその化合物",
    "shortName": "セレン",
    "group": "健康",
    "subGroup": "重金属・無機物質",
    "standard": "セレンの量に関して、0.01 mg/L以下であること",
    "shortValue": "0.01 mg/L以下",
    "distractors": [
      "0.001 mg/L以下",
      "0.05 mg/L以下",
      "0.1 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "微量必須元素でもあるが過剰摂取で毒性を示し、工場排水や地質由来の地下水等でも留意される元素。",
    "peNote": "鉛・ヒ素・セレン・シアン・臭素酸・ベンゼン・テトラ/トリクロロエチレンがいずれも0.01 mg/L以下で揃う。",
    "relatedCardId": null
  },
  {
    "no": 6,
    "name": "鉛及びその化合物",
    "shortName": "鉛",
    "group": "健康",
    "subGroup": "重金属・無機物質",
    "standard": "鉛の量に関して、0.01 mg/L以下であること",
    "shortValue": "0.01 mg/L以下",
    "distractors": [
      "0.05 mg/L以下",
      "0.003 mg/L以下",
      "0.1 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "平成15年改正で0.05→0.01 mg/Lへ強化",
    "clue": "古い給水管（鉛製給水管）の長時間滞留水や弱酸性・軟水条件で溶出しやすく、老朽給水管解消の根拠となる重金属。",
    "peNote": "給水管種と鉛管解消（Card #68）の直結数値（0.01 mg/L以下）。防食のためのpH調整や配水管更新同期布設替の根拠になる。",
    "relatedCardId": 68
  },
  {
    "no": 7,
    "name": "ヒ素及びその化合物",
    "shortName": "ヒ素",
    "group": "健康",
    "subGroup": "重金属・無機物質",
    "standard": "ヒ素の量に関して、0.01 mg/L以下であること",
    "shortValue": "0.01 mg/L以下",
    "distractors": [
      "0.001 mg/L以下",
      "0.05 mg/L以下",
      "0.02 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "",
    "clue": "温泉地帯や還元環境の深井戸・地質由来で検出されやすく、5価へ酸化後の凝集共沈や吸着処理で除去される類金属。",
    "peNote": "深井戸の水質障害（Card #6）や凝集剤のJWWA規格不純物管理（Card #12）で頻出する0.01 mg/L以下。",
    "relatedCardId": 6
  },
  {
    "no": 8,
    "name": "六価クロム化合物",
    "shortName": "六価クロム",
    "group": "健康",
    "subGroup": "重金属・無機物質",
    "standard": "六価クロムの量に関して、0.02 mg/L以下であること",
    "shortValue": "0.02 mg/L以下",
    "distractors": [
      "0.05 mg/L以下",
      "0.01 mg/L以下",
      "0.005 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "令和2年4月強化（0.05→0.02 mg/L）",
    "clue": "めっき工場排水等のほか、ステンレス・給水用具やセメントライニング溶出も懸念され、令和2年に基準値が厳格化された。",
    "peNote": "ひっかけ最頻出：旧基準0.05 mg/L以下から令和2年4月に0.02 mg/L以下へ強化済み。",
    "relatedCardId": 67
  },
  {
    "no": 9,
    "name": "亜硝酸態窒素",
    "shortName": "亜硝酸態窒素",
    "group": "健康",
    "subGroup": "窒素化合物・無機物質",
    "standard": "0.04 mg/L以下であること",
    "shortValue": "0.04 mg/L以下",
    "distractors": [
      "0.4 mg/L以下",
      "10 mg/L以下",
      "0.01 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "平成26年4月水質基準追加（メトヘモグロビン血症リスク）",
    "clue": "アンモニア態窒素の硝化中間生成物で、単独でも乳児のメトヘモグロビン血症を起こすため平成26年に単独基準化された。",
    "peNote": "単独の亜硝酸態窒素は0.04 mg/L以下。「硝酸態窒素及び亜硝酸態窒素」（No.11：10 mg/L以下）との混同に注意。",
    "relatedCardId": 6
  },
  {
    "no": 10,
    "name": "シアン化物イオン及び塩化シアン",
    "shortName": "シアン",
    "group": "健康",
    "subGroup": "無機物質",
    "standard": "シアンの量に関して、0.01 mg/L以下であること",
    "shortValue": "0.01 mg/L以下",
    "distractors": [
      "0.1 mg/L以下",
      "0.001 mg/L以下",
      "0.05 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "",
    "clue": "工場排水事故等で河川へ突発流出しやすく、塩素と反応して塩化シアンを生じるため、バイオアッセイ等の連続監視対象となる。",
    "peNote": "突発的水質汚染事故対応（Card #9）の代表物質。取水停止や原水監視（シアン計・バイオアッセイ）が重要で基準値は0.01 mg/L以下。",
    "relatedCardId": 9
  },
  {
    "no": 11,
    "name": "硝酸態窒素及び亜硝酸態窒素",
    "shortName": "硝酸態・亜硝酸態窒素",
    "group": "健康",
    "subGroup": "窒素化合物・無機物質",
    "standard": "10 mg/L以下であること",
    "shortValue": "10 mg/L以下",
    "distractors": [
      "0.04 mg/L以下",
      "1.0 mg/L以下",
      "50 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "",
    "clue": "施肥や畜産排水・生活排水により浅井戸等の地下水を汚染しやすく、通常浄水では除去できずRO膜やイオン交換等を要する。",
    "peNote": "浅井戸の代表的な人為汚染指標（10 mg/L以下）。単独の亜硝酸態窒素（0.04 mg/L以下）と数値が大きく異なる。",
    "relatedCardId": 6
  },
  {
    "no": 12,
    "name": "フッ素及びその化合物",
    "shortName": "フッ素",
    "group": "健康",
    "subGroup": "無機物質",
    "standard": "フッ素の量に関して、0.8 mg/L以下であること",
    "shortValue": "0.8 mg/L以下",
    "distractors": [
      "0.1 mg/L以下",
      "1.5 mg/L以下",
      "2.0 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "過剰摂取で歯のフッ素症（斑状歯）を生じ、温泉・地質由来の深層地下水や半導体工場排水等で検出されうる無機イオン。",
    "peNote": "基準値0.8 mg/L以下（WHOガイドライン1.5 mg/Lより日本は厳しい）。ホウ素（1.0 mg/L以下）と近い値。",
    "relatedCardId": null
  },
  {
    "no": 13,
    "name": "ホウ素及びその化合物",
    "shortName": "ホウ素",
    "group": "健康",
    "subGroup": "無機物質",
    "standard": "ホウ素の量に関して、1.0 mg/L以下であること",
    "shortValue": "1.0 mg/L以下",
    "distractors": [
      "0.8 mg/L以下",
      "0.2 mg/L以下",
      "5.0 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "温泉水・海水淡水化透過水（pHやRO多段処理で制御）や地質由来地下水で留意され、生殖発生毒性から設定されている項目。",
    "peNote": "基準値1.0 mg/L以下（亜鉛・銅と同じ1.0 mg/Lだが、ホウ素は健康に関する項目に分類される点に注意）。",
    "relatedCardId": null
  },
  {
    "no": 14,
    "name": "四塩化炭素",
    "shortName": "四塩化炭素",
    "group": "健康",
    "subGroup": "揮発性有機化合物（VOC）",
    "standard": "0.002 mg/L以下であること",
    "shortValue": "0.002 mg/L以下",
    "distractors": [
      "0.01 mg/L以下",
      "0.02 mg/L以下",
      "0.005 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "かつて溶剤等に使われた塩素化炭化水素（VOC）で、発がん性・肝毒性が強くVOC群の中で最も基準値が厳しい。",
    "peNote": "VOC群（トリ・テトラクロロエチレン0.01、ジクロロメタン0.02）の中で四塩化炭素は突出して厳しい0.002 mg/L以下。",
    "relatedCardId": null
  },
  {
    "no": 15,
    "name": "1,4-ジオキサン",
    "shortName": "1,4-ジオキサン",
    "group": "健康",
    "subGroup": "有機化学物質",
    "standard": "0.05 mg/L以下であること",
    "shortValue": "0.05 mg/L以下",
    "distractors": [
      "0.005 mg/L以下",
      "0.01 mg/L以下",
      "0.5 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "平成16年水質基準化",
    "clue": "親水性が高く活性炭吸着やばっ気でも除去しにくい環状エーテルで、促進酸化法（オゾン＋過酸化水素等）が有効とされる。",
    "peNote": "通常の凝集沈殿・活性炭吸着で除去しにくい親水性有機物質（0.05 mg/L以下）。AOP（促進酸化処理）の論点で登場しうる。",
    "relatedCardId": 9
  },
  {
    "no": 16,
    "name": "シス-1,2-ジクロロエチレン及びトランス-1,2-ジクロロエチレン",
    "shortName": "1,2-ジクロロエチレン",
    "group": "健康",
    "subGroup": "揮発性有機化合物（VOC）",
    "standard": "0.04 mg/L以下であること",
    "shortValue": "0.04 mg/L以下",
    "distractors": [
      "0.01 mg/L以下",
      "0.02 mg/L以下",
      "0.1 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "平成21年4月改正でシス体単独からシス体・トランス体合算へ変更",
    "clue": "テトラ・トリクロロエチレンの嫌気的微生物分解（脱塩素化）により地下水中で生成する異性体合算のVOC項目。",
    "peNote": "シス体＋トランス体の合算値で0.04 mg/L以下。揮発性が高いためエアレーション（曝気）やGACが有効。",
    "relatedCardId": 6
  },
  {
    "no": 17,
    "name": "ジクロロメタン",
    "shortName": "ジクロロメタン",
    "group": "健康",
    "subGroup": "揮発性有機化合物（VOC）",
    "standard": "0.02 mg/L以下であること",
    "shortValue": "0.02 mg/L以下",
    "distractors": [
      "0.01 mg/L以下",
      "0.04 mg/L以下",
      "0.002 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "金属洗浄剤・塗膜剥離剤等に用いられるVOC（塩化メチレン）で、沸点が低く地下水汚染の調査対象となる物質。",
    "peNote": "基準値0.02 mg/L以下（クロロ酢酸・非イオン界面活性剤・六価クロムと同じ0.02 mg/L）。",
    "relatedCardId": 6
  },
  {
    "no": 18,
    "name": "テトラクロロエチレン",
    "shortName": "テトラクロロエチレン",
    "group": "健康",
    "subGroup": "揮発性有機化合物（VOC）",
    "standard": "0.01 mg/L以下であること",
    "shortValue": "0.01 mg/L以下",
    "distractors": [
      "0.03 mg/L以下",
      "0.05 mg/L以下",
      "0.002 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "ドライクリーニング溶剤や脱脂洗浄剤として用いられ、難分解性で地下帯水層に長く滞留しやすい有機塩素系VOC。",
    "peNote": "トリクロロエチレンがH23改正で0.01 mg/Lへ引き下げられたため、現在テトラ・トリともに0.01 mg/L以下。",
    "relatedCardId": 6
  },
  {
    "no": 19,
    "name": "トリクロロエチレン",
    "shortName": "トリクロロエチレン",
    "group": "健康",
    "subGroup": "揮発性有機化合物（VOC）",
    "standard": "0.01 mg/L以下であること",
    "shortValue": "0.01 mg/L以下",
    "distractors": [
      "0.03 mg/L以下",
      "0.02 mg/L以下",
      "0.05 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "平成23年4月強化（0.03→0.01 mg/L）",
    "clue": "半導体・金属洗浄等に広く使われ浅井戸汚染の代表であるVOCで、曝気処理（エアレーション）や粒状活性炭で除去する。",
    "peNote": "ひっかけ注意：昔の参考書の「0.03 mg/L」ではなく、平成23年4月から「0.01 mg/L以下」に強化済み。",
    "relatedCardId": 6
  },
  {
    "no": 20,
    "name": "ペルフルオロオクタンスルホン酸（PFOS）及びペルフルオロオクタン酸（PFOA）",
    "shortName": "PFOS及びPFOA",
    "group": "健康",
    "subGroup": "有機フッ素化合物（PFAS）",
    "standard": "PFOS及びPFOAの量の和として、0.00005 mg/L以下であること（50 ng/L以下）",
    "shortValue": "0.00005 mg/L（50 ng/L）以下",
    "distractors": [
      "0.00001 mg/L（10 ng/L）以下",
      "0.0005 mg/L（500 ng/L）以下",
      "0.001 mg/L（1,000 ng/L）以下"
    ],
    "highFreq": true,
    "revisionNote": "令和8年4月1日追加（52項目化・原則3か月に1回以上検査義務）",
    "clue": "令和8年4月に水質管理目標設定項目から水質基準項目へ格上げされた有機フッ素化合物（合算値・原則3か月1回検査義務）。",
    "peNote": "R06・R08連続出題の超重要数値。合算0.00005 mg/L（50 ng/L）以下。GACでは鎖長が短いPFOAが先に破過するためPFOA指標管理が急所。",
    "relatedCardId": 3
  },
  {
    "no": 21,
    "name": "ベンゼン",
    "shortName": "ベンゼン",
    "group": "健康",
    "subGroup": "揮発性有機化合物（VOC）",
    "standard": "0.01 mg/L以下であること",
    "shortValue": "0.01 mg/L以下",
    "distractors": [
      "0.05 mg/L以下",
      "0.001 mg/L以下",
      "0.03 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "化学工業原料・石油成分に含まれる芳香族炭化水素で、白血病等の発がん性リスクから厳しく規制されている。",
    "peNote": "基準値0.01 mg/L以下。石油・燃料流出事故の汚染物質としても着目される。",
    "relatedCardId": null
  },
  {
    "no": 22,
    "name": "塩素酸",
    "shortName": "塩素酸",
    "group": "健康",
    "subGroup": "消毒副生成物（DBP）",
    "standard": "0.6 mg/L以下であること",
    "shortValue": "0.6 mg/L以下",
    "distractors": [
      "0.06 mg/L以下",
      "0.1 mg/L以下",
      "0.01 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "平成20年4月水質基準追加",
    "clue": "次亜塩素酸ナトリウムの高温・紫外線・長期貯蔵による自己分解で濃度が急増する消毒薬由来の副生成物。",
    "peNote": "頻出の消毒副生成物：0.6 mg/L以下（臭素酸0.01 mg/Lと桁を混同しない）。次亜の低温・遮光・短期更新・低塩素酸品が対策。",
    "relatedCardId": 8
  },
  {
    "no": 23,
    "name": "クロロ酢酸",
    "shortName": "クロロ酢酸",
    "group": "健康",
    "subGroup": "消毒副生成物（ハロ酢酸類）",
    "standard": "0.02 mg/L以下であること",
    "shortValue": "0.02 mg/L以下",
    "distractors": [
      "0.03 mg/L以下",
      "0.06 mg/L以下",
      "0.2 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "水中のフミン質等の有機物と塩素が反応して生成するハロ酢酸類（不揮発性・煮沸でも飛びにくい）のうち1塩素置換体。",
    "peNote": "ハロ酢酸類3物質はクロロ酢酸0.02、ジクロロ酢酸0.03、トリクロロ酢酸0.03 mg/L以下。煮沸除去しにくく前駆物質除去が基本。",
    "relatedCardId": 8
  },
  {
    "no": 24,
    "name": "クロロホルム",
    "shortName": "クロロホルム",
    "group": "健康",
    "subGroup": "消毒副生成物（トリハロメタン）",
    "standard": "0.06 mg/L以下であること",
    "shortValue": "0.06 mg/L以下",
    "distractors": [
      "0.1 mg/L以下",
      "0.03 mg/L以下",
      "0.09 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "",
    "clue": "トリハロメタン4物質の中で通常最も生成割合が多く、塩素と原水フミン質等との反応で生成する代表物質。",
    "peNote": "総トリハロメタン4成分の基準は覚え必須：クロロホルム0.06、ブロモジクロロメタン0.03、ジブロモクロロメタン0.1、ブロモホルム0.09（総量0.1）。",
    "relatedCardId": 8
  },
  {
    "no": 25,
    "name": "ジクロロ酢酸",
    "shortName": "ジクロロ酢酸",
    "group": "健康",
    "subGroup": "消毒副生成物（ハロ酢酸類）",
    "standard": "0.03 mg/L以下であること",
    "shortValue": "0.03 mg/L以下",
    "distractors": [
      "0.04 mg/L以下",
      "0.02 mg/L以下",
      "0.2 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "平成27年4月強化（0.04→0.03 mg/L）",
    "clue": "ハロ酢酸類の2塩素置換体で、平成27年4月の基準見直しによりトリクロロ酢酸と同値へ引き下げられた消毒副生成物。",
    "peNote": "ひっかけ注意：平成27年4月に0.04→0.03 mg/L以下へ強化済み。現在はジクロロ酢酸・トリクロロ酢酸とも0.03 mg/L以下。",
    "relatedCardId": 8
  },
  {
    "no": 26,
    "name": "ジブロモクロロメタン",
    "shortName": "ジブロモクロロメタン",
    "group": "健康",
    "subGroup": "消毒副生成物（トリハロメタン）",
    "standard": "0.1 mg/L以下であること",
    "shortValue": "0.1 mg/L以下",
    "distractors": [
      "0.03 mg/L以下",
      "0.06 mg/L以下",
      "0.09 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "臭化物イオンを含む原水を塩素処理した際に生成する臭素含有トリハロメタン（Br2・Cl1置換体）。",
    "peNote": "単体基準値（0.1 mg/L）が総トリハロメタン（0.1 mg/L）と同じで覚えやすい（THM4種の中で最大値）。",
    "relatedCardId": 8
  },
  {
    "no": 27,
    "name": "臭素酸",
    "shortName": "臭素酸",
    "group": "健康",
    "subGroup": "消毒副生成物（オゾン等）",
    "standard": "0.01 mg/L以下であること",
    "shortValue": "0.01 mg/L以下",
    "distractors": [
      "0.6 mg/L以下",
      "0.1 mg/L以下",
      "0.05 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "平成16年水質基準化",
    "clue": "原水中の臭化物イオンがオゾン処理により酸化されて生成（一部次亜液中不純物由来も）し、活性炭でも除去しにくい発がん性副生成物。",
    "peNote": "オゾン処理（Card #17）の絶対暗記数値：0.01 mg/L以下。臭化物イオン監視、オゾン注入率制御・pH制御・H2O2併用が対策。",
    "relatedCardId": 17
  },
  {
    "no": 28,
    "name": "総トリハロメタン",
    "shortName": "総トリハロメタン",
    "group": "健康",
    "subGroup": "消毒副生成物（トリハロメタン）",
    "standard": "クロロホルム、ジブロモクロロメタン、ブロモジクロロメタン及びブロモホルムのそれぞれの濃度の総和が0.1 mg/L以下であること",
    "shortValue": "0.1 mg/L以下",
    "distractors": [
      "0.06 mg/L以下",
      "0.3 mg/L以下",
      "0.01 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "",
    "clue": "クロロホルム・ブロモジクロロメタン・ジブロモクロロメタン・ブロモホルム4種の合計濃度で、配水滞留中にも増加する。",
    "peNote": "消毒副生成物の筆頭数値（0.1 mg/L以下）。前塩素から中間・後塩素への変更、オゾン＋BAC、滞留短縮が論文対策の鉄板。",
    "relatedCardId": 8
  },
  {
    "no": 29,
    "name": "トリクロロ酢酸",
    "shortName": "トリクロロ酢酸",
    "group": "健康",
    "subGroup": "消毒副生成物（ハロ酢酸類）",
    "standard": "0.03 mg/L以下であること",
    "shortValue": "0.03 mg/L以下",
    "distractors": [
      "0.2 mg/L以下",
      "0.06 mg/L以下",
      "0.1 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "平成27年4月大幅強化（0.2→0.03 mg/L）",
    "clue": "ハロ酢酸類の3塩素置換体で、平成27年4月に従来値の約1/7（0.2→0.03 mg/L）へ大幅に基準強化された物質。",
    "peNote": "超ひっかけ注意：旧基準0.2 mg/Lから平成27年4月に0.03 mg/L以下へ大幅強化済み。ジクロロ酢酸と同じ0.03 mg/L。",
    "relatedCardId": 8
  },
  {
    "no": 30,
    "name": "ブロモジクロロメタン",
    "shortName": "ブロモジクロロメタン",
    "group": "健康",
    "subGroup": "消毒副生成物（トリハロメタン）",
    "standard": "0.03 mg/L以下であること",
    "shortValue": "0.03 mg/L以下",
    "distractors": [
      "0.06 mg/L以下",
      "0.09 mg/L以下",
      "0.1 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "トリハロメタン4物質のうち臭素を1つ含み（Br1・Cl2）、4物質の中で最も低い基準値に設定されている物質。",
    "peNote": "THM4種で最も厳しい0.03 mg/L以下（他3種はクロロホルム0.06、ブロモホルム0.09、ジブロモクロロメタン0.1 mg/L以下）。",
    "relatedCardId": 8
  },
  {
    "no": 31,
    "name": "ブロモホルム",
    "shortName": "ブロモホルム",
    "group": "健康",
    "subGroup": "消毒副生成物（トリハロメタン）",
    "standard": "0.09 mg/L以下であること",
    "shortValue": "0.09 mg/L以下",
    "distractors": [
      "0.03 mg/L以下",
      "0.06 mg/L以下",
      "0.1 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "トリハロメタン4物質のうち3つすべてが臭素（CHBr3）で置換された化合物で、塩水遡上や高臭化物イオン原水で増加する。",
    "peNote": "基準値0.09 mg/L以下（単独ではジブロモクロロメタン0.1の次に大きいが、総THM 0.1以下も満たす必要がある）。",
    "relatedCardId": 8
  },
  {
    "no": 32,
    "name": "ホルムアルデヒド",
    "shortName": "ホルムアルデヒド",
    "group": "健康",
    "subGroup": "消毒副生成物・水質事故物質",
    "standard": "0.08 mg/L以下であること",
    "shortValue": "0.08 mg/L以下",
    "distractors": [
      "0.01 mg/L以下",
      "0.05 mg/L以下",
      "0.2 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "H24利根川水系事故（ヘキサメチレンテトラミン）契機に注目",
    "clue": "オゾン処理時の副生成物のほか、平成24年利根川水系水質事故のように塩素と反応する前駆物質流出で急増しうる物質。",
    "peNote": "浄水処理対応困難物質（ヘキサメチレンテトラミン等）が塩素と反応して生成する代表物質（Card #9：0.08 mg/L以下）。",
    "relatedCardId": 9
  },
  {
    "no": 33,
    "name": "亜鉛及びその化合物",
    "shortName": "亜鉛",
    "group": "生活上支障",
    "subGroup": "金属類（性状）",
    "standard": "亜鉛の量に関して、1.0 mg/L以下であること",
    "shortValue": "1.0 mg/L以下",
    "distractors": [
      "0.3 mg/L以下",
      "0.05 mg/L以下",
      "2.0 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "高濃度で金属味や白濁・泡立ちを生じ、亜鉛めっき鋼管の腐食等に伴って溶出することがある生活上支障項目。",
    "peNote": "基準値1.0 mg/L以下（銅も同じく1.0 mg/L以下、いずれも生活上支障項目）。",
    "relatedCardId": null
  },
  {
    "no": 34,
    "name": "アルミニウム及びその化合物",
    "shortName": "アルミニウム",
    "group": "生活上支障",
    "subGroup": "金属・浄水薬品関連（性状）",
    "standard": "アルミニウムの量に関して、0.2 mg/L以下であること",
    "shortValue": "0.2 mg/L以下",
    "distractors": [
      "0.1 mg/L以下",
      "0.3 mg/L以下",
      "0.05 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "水質管理目標設定項目（目標値）は 0.1 mg/L以下",
    "clue": "PAC等のアルミ系凝集剤を使用すると、高pH・低水温時や過不足注入時に浄水中に溶出・残留して白濁の原因となる。",
    "peNote": "超重要：水質基準は「0.2 mg/L以下」（※水質管理目標設定項目の目標値は「0.1 mg/L以下」）。高塩基度PACやPSI選定・pH管理で出題。",
    "relatedCardId": 11
  },
  {
    "no": 35,
    "name": "鉄及びその化合物",
    "shortName": "鉄",
    "group": "生活上支障",
    "subGroup": "金属・赤水関連（性状）",
    "standard": "鉄の量に関して、0.3 mg/L以下であること",
    "shortValue": "0.3 mg/L以下",
    "distractors": [
      "0.05 mg/L以下",
      "0.2 mg/L以下",
      "1.0 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "",
    "clue": "深井戸等の原水含有のほか未ライニング鋳鉄管・鋼管の腐食で生じ、洗濯物着色・金気臭・赤水の直接原因となる。",
    "peNote": "基準値0.3 mg/L以下（マンガン0.05 mg/Lの6倍）。酸化＋凝集沈殿ろ過や接触酸化、ライニング・管更新が対策。",
    "relatedCardId": 7
  },
  {
    "no": 36,
    "name": "銅及びその化合物",
    "shortName": "銅",
    "group": "生活上支障",
    "subGroup": "金属・給水管関連（性状）",
    "standard": "銅の量に関して、1.0 mg/L以下であること",
    "shortValue": "1.0 mg/L以下",
    "distractors": [
      "0.3 mg/L以下",
      "0.2 mg/L以下",
      "2.0 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "給湯配管等に銅管を用いた場合に金属味・青水（青い水）や浴槽の青い着色・孔食を引き起こす原因となる金属。",
    "peNote": "給水管種（Card #68）で青水・孔食とともに問われる数値（1.0 mg/L以下）。",
    "relatedCardId": 68
  },
  {
    "no": 37,
    "name": "ナトリウム及びその化合物",
    "shortName": "ナトリウム",
    "group": "生活上支障",
    "subGroup": "塩類（性状）",
    "standard": "ナトリウムの量に関して、200 mg/L以下であること",
    "shortValue": "200 mg/L以下",
    "distractors": [
      "50 mg/L以下",
      "300 mg/L以下",
      "500 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "渇水時の塩水遡上や沿岸部の地下水塩水化、次亜塩素酸Na多量注入等で上昇し、味覚への影響から規制される陽イオン。",
    "peNote": "塩化物イオンと同じ「200 mg/L以下」。健康ではなく味覚（生活上支障）項目に分類。",
    "relatedCardId": 5
  },
  {
    "no": 38,
    "name": "マンガン及びその化合物",
    "shortName": "マンガン",
    "group": "生活上支障",
    "subGroup": "金属・黒水関連（性状）",
    "standard": "マンガンの量に関して、0.05 mg/L以下であること",
    "shortValue": "0.05 mg/L以下",
    "distractors": [
      "0.01 mg/L以下",
      "0.3 mg/L以下",
      "0.2 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "水質管理目標設定項目（目標値）は 0.01 mg/L以下",
    "clue": "ダム底泥や深井戸の還元環境から溶出し、通常の急速砂ろ過では除去困難で配水管内付着後の黒水（黒い水）原因となる。",
    "peNote": "超重要：水質基準は「0.05 mg/L以下」（※管内黒水障害防止の水質管理目標設定項目の目標値は「0.01 mg/L以下」）。マンガン砂・生物接触・オゾンが対策。",
    "relatedCardId": 7
  },
  {
    "no": 39,
    "name": "塩化物イオン",
    "shortName": "塩化物イオン",
    "group": "生活上支障",
    "subGroup": "塩類・腐食指標（性状）",
    "standard": "200 mg/L以下であること",
    "shortValue": "200 mg/L以下",
    "distractors": [
      "100 mg/L以下",
      "300 mg/L以下",
      "500 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "塩味や金属管・給湯設備の腐食・孔食を促進し、海水遡上や下水・工場排水混入や次亜塩素酸Na注入でも増加する陰イオン。",
    "peNote": "ナトリウムと同じ「200 mg/L以下」。塩素消毒で増えやすいため注入量最適化や塩水遡上対策でも参照される。",
    "relatedCardId": 19
  },
  {
    "no": 40,
    "name": "カルシウム、マグネシウム等（硬度）",
    "shortName": "硬度（Ca・Mg等）",
    "group": "生活上支障",
    "subGroup": "一般性状",
    "standard": "300 mg/L以下であること",
    "shortValue": "300 mg/L以下",
    "distractors": [
      "100 mg/L以下",
      "200 mg/L以下",
      "500 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "水質管理目標設定項目（目標値：おいしい水・スケール防止）は 10〜100 mg/L",
    "clue": "過剰であると石けんの泡立ち低下、ボイラー・給湯器・膜設備のスケーリング、味覚悪化を引き起こす指標。",
    "peNote": "水質基準は「300 mg/L以下」（※水質管理目標設定項目の目標値は10〜100 mg/L）。Na200・Cl200 ＜ 硬度300 ＜ 蒸発残留物500 の順に大きくなる！",
    "relatedCardId": null
  },
  {
    "no": 41,
    "name": "蒸発残留物",
    "shortName": "蒸発残留物",
    "group": "生活上支障",
    "subGroup": "一般性状",
    "standard": "500 mg/L以下であること",
    "shortValue": "500 mg/L以下",
    "distractors": [
      "200 mg/L以下",
      "300 mg/L以下",
      "1000 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "水質管理目標設定項目（目標値）は 30〜200 mg/L",
    "clue": "水を蒸発乾固した後に残る溶解性塩類・有機物等の総量であり、味覚・白粉付着の指標として用いられる。",
    "peNote": "基準値500 mg/L以下（52項目中のmg/L数値として最大）。",
    "relatedCardId": null
  },
  {
    "no": 42,
    "name": "陰イオン界面活性剤",
    "shortName": "陰イオン界面活性剤",
    "group": "生活上支障",
    "subGroup": "界面活性剤・有機指標（性状）",
    "standard": "0.2 mg/L以下であること",
    "shortValue": "0.2 mg/L以下",
    "distractors": [
      "0.02 mg/L以下",
      "0.5 mg/L以下",
      "0.05 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "家庭・事業所の合成洗剤に由来し、水道水の発泡や異味臭の原因となり生活排水混入の指標にもなる物質群。",
    "peNote": "陰イオン界面活性剤「0.2 mg/L以下」に対し、非イオン界面活性剤（No.45）は1桁厳しい「0.02 mg/L以下」。混同注意！",
    "relatedCardId": null
  },
  {
    "no": 43,
    "name": "ジェオスミン",
    "shortName": "ジェオスミン",
    "group": "生活上支障",
    "subGroup": "かび臭物質（性状）",
    "standard": "0.00001 mg/L以下であること（10 ng/L以下）",
    "shortValue": "0.00001 mg/L（10 ng/L）以下",
    "distractors": [
      "0.00005 mg/L（50 ng/L）以下",
      "0.0001 mg/L（100 ng/L）以下",
      "0.001 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "",
    "clue": "藍藻類や放線菌が産生する土臭い・かび臭い原因物質（別名ジオズミン）。通常浄水で除去できず活性炭やオゾン＋BACを要する。",
    "peNote": "超頻出数値：0.00001 mg/L（10 ng/L）以下！PFOS/PFOA（50 ng/L）よりさらに1/5低い点と、生活上支障分類である点を確認。",
    "relatedCardId": 4
  },
  {
    "no": 44,
    "name": "2-メチルイソボルネオール（2-MIB）",
    "shortName": "2-MIB",
    "group": "生活上支障",
    "subGroup": "かび臭物質（性状）",
    "standard": "0.00001 mg/L以下であること（10 ng/L以下）",
    "shortValue": "0.00001 mg/L（10 ng/L）以下",
    "distractors": [
      "0.00005 mg/L（50 ng/L）以下",
      "0.0001 mg/L（100 ng/L）以下",
      "0.001 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "",
    "clue": "富栄養化したダム湖・河川等で夏期を中心に発生する墨汁・かび臭原因物質で、ジェオスミンよりさらに活性炭吸着しにくい面がある。",
    "peNote": "ジェオスミンと同じ「0.00001 mg/L（10 ng/L）以下」。R05 Ⅱ-2等で必記数値。",
    "relatedCardId": 4
  },
  {
    "no": 45,
    "name": "非イオン界面活性剤",
    "shortName": "非イオン界面活性剤",
    "group": "生活上支障",
    "subGroup": "界面活性剤・有機指標（性状）",
    "standard": "0.02 mg/L以下であること",
    "shortValue": "0.02 mg/L以下",
    "distractors": [
      "0.2 mg/L以下",
      "0.005 mg/L以下",
      "0.1 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "工業用・家庭用洗浄剤等に幅広く使われ、発泡性や異臭味の観点から陰イオン系より1桁低い基準に設定されている。",
    "peNote": "基準値0.02 mg/L以下（陰イオン界面活性剤0.2の1/10）。フェノール類（0.005 mg/L）とともに活性炭・オゾン処理で対応。",
    "relatedCardId": null
  },
  {
    "no": 46,
    "name": "フェノール類",
    "shortName": "フェノール類",
    "group": "生活上支障",
    "subGroup": "異臭味原因物質（性状）",
    "standard": "フェノールの量に換算して、0.005 mg/L以下であること",
    "shortValue": "0.005 mg/L以下",
    "distractors": [
      "0.05 mg/L以下",
      "0.001 mg/L以下",
      "0.02 mg/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "ごく微量でも塩素と反応して強い薬品臭（クロロフェノール臭）を生じるため厳しい基準値が設定されている有機物質。",
    "peNote": "基準値0.005 mg/L以下。塩素と反応すると閾値が極端に下がりカルキ臭苦情に直結するため、活性炭・オゾン等が有効。",
    "relatedCardId": 16
  },
  {
    "no": 47,
    "name": "有機物（全有機炭素（TOC）の量）",
    "shortName": "有機物（TOC）",
    "group": "生活上支障",
    "subGroup": "有機物指標（性状）",
    "standard": "3 mg/L以下であること",
    "shortValue": "3 mg/L以下",
    "distractors": [
      "5 mg/L以下",
      "10 mg/L以下",
      "1 mg/L以下"
    ],
    "highFreq": true,
    "revisionNote": "平成16年4月にKMnO4消費量（10 mg/L）からTOC 5 mg/L以下へ移行後、平成21年4月に3 mg/L以下へ強化",
    "clue": "トリハロメタン等の消毒副生成物前駆物質や管内生物膜（スライム）増殖源となる溶存有機物の包括的指標。",
    "peNote": "基準値「3 mg/L以下」（H16にKMnO4消費量10 mg/L→TOC 5 mg/L、H21に3 mg/Lへ強化）。凝集沈殿・オゾン＋BACでの有機物低減評価に使う。",
    "relatedCardId": 8
  },
  {
    "no": 48,
    "name": "pH値",
    "shortName": "pH値",
    "group": "生活上支障",
    "subGroup": "一般性状",
    "standard": "5.8以上8.6以下であること",
    "shortValue": "5.8以上8.6以下",
    "distractors": [
      "6.5以上8.0以下",
      "5.0以上9.0以下",
      "6.0以上8.5以下"
    ],
    "highFreq": true,
    "revisionNote": "水質管理目標設定項目（目標値：腐食防止等）は 7.5程度（中性付近）",
    "clue": "低すぎると金属管・モルタルライニングの腐食・鉛溶出を招き、高すぎると次亜塩素酸の消毒力低下や残留アルミ溶出が増す。",
    "peNote": "5.8〜8.6が法定基準（水質管理目標設定項目の目標値は7.5程度）。凝集処理最適pH（6.5〜7.5）やモルタル管初期通水時のpH上昇（Card #28）で頻出。",
    "relatedCardId": 11
  },
  {
    "no": 49,
    "name": "味",
    "shortName": "味",
    "group": "生活上支障",
    "subGroup": "官能検査（性状）",
    "standard": "異常でないこと",
    "shortValue": "異常でないこと",
    "distractors": [
      "5度以下であること",
      "2度以下であること",
      "検水1mL中0以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "塩味・金気・渋み・薬品味など需要者が飲用時に直接違和感・不快感を抱かないかを確かめる官能検査項目。",
    "peNote": "味・臭気はいずれも「異常でないこと」。ただし異臭味（かび臭）対策は活性炭・オゾン等で別途厳格に定量管理する。",
    "relatedCardId": null
  },
  {
    "no": 50,
    "name": "臭気",
    "shortName": "臭気",
    "group": "生活上支障",
    "subGroup": "官能検査（性状）",
    "standard": "異常でないこと",
    "shortValue": "異常でないこと",
    "distractors": [
      "臭気強度（TON）3以下",
      "5度以下であること",
      "10 ng/L以下"
    ],
    "highFreq": false,
    "revisionNote": "",
    "clue": "かび臭・カルキ臭・油臭・クロロフェノール臭など、機器分析だけでは捉えにくい不快臭の有無を確認する項目。",
    "peNote": "法定基準は「異常でないこと」（※水質管理目標設定項目では臭気強度TON 3以下；かび臭物質のジェオスミン・2-MIBは水質基準項目No.43・44で10 ng/L以下と別途規定）。",
    "relatedCardId": 4
  },
  {
    "no": 51,
    "name": "色度",
    "shortName": "色度",
    "group": "生活上支障",
    "subGroup": "外観・紫外線処理制約（性状）",
    "standard": "5度以下であること",
    "shortValue": "5度以下",
    "distractors": [
      "2度以下",
      "10度以下",
      "1度以下"
    ],
    "highFreq": true,
    "revisionNote": "",
    "clue": "主に原水中のフミン質（腐植物質）や鉄イオンの溶解により生じる着色指標で、紫外線処理設備の導入要件とも連動する。",
    "peNote": "基準値「5度以下」（濁度2度以下より数値が大きい！）。紫外線処理の適用条件も「色度5度以下・濁度2度以下・UVT75%超」。",
    "relatedCardId": 7
  },
  {
    "no": 52,
    "name": "濁度",
    "shortName": "濁度",
    "group": "生活上支障",
    "subGroup": "外観・病原微生物制御（性状）",
    "standard": "2度以下であること",
    "shortValue": "2度以下",
    "distractors": [
      "5度以下",
      "0.1度以下",
      "1度以下"
    ],
    "highFreq": true,
    "revisionNote": "クリプト対策ろ過池出口は 0.1度以下（対策指針）",
    "clue": "懸濁物質・赤水・凝集フロック流出等を示す最重要指標で、高濁度では塩素消毒効果が阻害され外観不適となる。",
    "peNote": "最頻出の混同注意：水質基準（給水栓）は「2度以下」、クリプト対策ろ過池出口は「0.1度以下」、紫外線処理対象水も「2度以下」！",
    "relatedCardId": 2
  }
];

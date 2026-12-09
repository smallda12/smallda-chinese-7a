// 國文 1 上專用互動 SVG 與語文實驗室（L01～L10＋語一～語二）
export function mountChineseSim(el, type) {
  const fn = {
    "c01-rhetoric": (c) => renderTabsSim(c, "✨ 《夏夜》修辭與節奏實驗室", [
      { label: "擬人（轉化）", title: "把自然萬物當成「人」來寫", quote: "撒了滿天的珍珠和一枚又大又亮的銀幣……小雞們都在溫暖的窩裡睡著了。", exp: "賦予夜風、星星、月亮與植物人的動作與情感，營造溫柔童話感。" },
      { label: "譬喻（暗喻）", title: "把星星比喻為珍珠、月亮比喻為銀幣", quote: "天空變成了一座大黑板？在《夏夜》中：撒了滿天的珍珠（星星）和一枚又大又亮的銀幣（月亮）。", exp: "用珍珠的光澤與銀幣的圓亮，寫出夏夜天空閃耀的靜謐之美。" },
      { label: "類疊與結構", title: "「來了！來了！」打造由熱鬧轉為靜謐的節奏", quote: "前段「來了！來了！」充滿期待感；後段反覆「只有……還醒著」帶出萬籟俱寂的夜。", exp: "類疊詞語強化節奏感，全詩呈現「黃昏熱鬧 → 夜幕降臨 → 靜謐安詳」的層次。" },
    ]),
    "c02-metaphor": (c) => renderTabsSim(c, "🦪 《生之歌選》藉事說理對照實驗室", [
      { label: "一顆珍珠", title: "沙礫磨練成珍珠，點字法照亮盲人世界", quote: "路易斯．勃萊爾雖然雙眼失明，卻把人生的痛苦轉化成發明的動力，創製點字法。", exp: "以蚌殼包容沙礫孕育珍珠為喻，說明面對挫折時正向思考與化阻力為助力的生命智慧。" },
      { label: "手的故事", title: "一雙手可以自私握緊，也可以伸出助人", quote: "生命的可貴不在擁有多少，而在於我們願意伸出手去溫暖、幫助他人。", exp: "透過雙手能做出的選擇，傳達樂於助人與主動付出的生命價值。" },
    ]),
    "c03-sensory": (c) => renderTabsSim(c, "🍧 《吃冰的滋味》感官摹寫與映襯", [
      { label: "視覺＋味覺", title: "色彩繽紛與清涼甘甜", quote: "紅豆、綠豆、粉圓、仙草鋪在晶瑩碎冰上，淋上黑糖水，入口即化。", exp: "同時調動視覺色彩與味覺甜香，讓讀者彷彿親口吃到。" },
      { label: "聽覺摹寫", title: "刨冰機的「卡拉卡拉」聲與蟬鳴", quote: "夏日午後蟬聲唧唧，刨冰機轉動發出清脆的碎冰聲。", exp: "聲音描寫最能喚起夏日的懷舊氛圍。" },
      { label: "今昔映襯", title: "古早冰品 vs 現代進口冰品", quote: "過去材料純樸卻充滿人情與期待；現代冰品精緻多樣卻少了那份單純感動。", exp: "透過今昔對比（映襯修辭），凸顯作者對童年鄉土的懷念。" },
    ]),
    "c04-punct": (c) => renderTabsSim(c, "✒️ 十四種標點符號辨析實驗室", [
      { label: "分號（；）", title: "區隔並列的複句", quote: "吃冰是夏天的享受；賞雪是冬天的樂趣。", exp: "當前後兩個分句結構相當、意思並列或對比，且分句內部已用逗號時，中間用分號「；」。" },
      { label: "書名號", title: "《書名／報刊》與〈篇名〉", quote: "《國語日報》／《論語》〈學而篇〉。", exp: "書名、報紙、雜誌、樂曲、電影、軟體名稱用《》；書中的單篇文章或篇章用〈〉。" },
      { label: "夾注號", title: "（）或 —— 補充說明", quote: "胡適（字適之）提倡白話文運動。", exp: "在行文中插入補充解釋、年代或字號時，使用夾注號，不影響原句主幹。" },
      { label: "專名號與引號", title: "人名地名底線與「引述語」", quote: "孔子說：「三人行，必有我師焉。」", exp: "引用他人話語、特別強調或反諷詞語用「」（單引號）；引號內再引號用『』。" },
    ]),
    "c05-irony": (c) => renderTabsSim(c, "🕰️ 《差不多先生傳》反諷與誇飾拆解", [
      { label: "反諷修辭", title: "表面稱讚，實則批評", quote: "他死後大家稱他「圓通大師」——其實是諷刺他凡事敷衍不講求精確。", exp: "「差不多」看似隨和，結果買錯糖、寫錯字、請錯獸醫丟了性命，強烈批判敷衍文化。" },
      { label: "誇飾修辭", title: "把後果推到極致", quote: "十字寫成千字、白糖買成紅糖、請牛醫來治人病，最後一命嗚呼。", exp: "用誇張戲劇化的情節，讓讀者笑中帶淚並深刻反省「精確負責」的重要。" },
    ]),
    "c06-analects": (c) => renderTabsSim(c, "📜 《論語選》古今詞義轉換器", [
      { label: "學而時習之", title: "「說」通「悅」；「慍」＝ 怨恨生氣", quote: "學而時習之，不亦說乎？有朋自遠方來，不亦樂乎？人不知而不慍，不亦君子乎？", exp: "時常溫習所學、與朋友切磋、別人不了解自己也不怨恨，展現君子的內在修養。" },
      { label: "三人行", title: "「師」＝ 效法或警惕的對象；「焉」＝ 句末助詞", quote: "三人行，必有我師焉。擇其善者而從之，其不善者而改之。", exp: "看到他人優點就學習效法，看到他人缺點就反省自己是否也有相同毛病。" },
      { label: "終身行之", title: "「一言」＝ 一個字；「恕」＝ 推己及人", quote: "其恕乎！己所不欲，勿施於人。", exp: "「其」表猜測語氣（大概、可能）；自己不想要的，不要強加在別人身上，即同理心。" },
    ]),
    "c07-climax": (c) => renderTabsSim(c, "🧹 《那默默的一群》層遞與排比實驗室", [
      { label: "層遞修辭", title: "由大到小或由近到遠依序推進", quote: "從地球→國家→城市→街道→默默守護清潔的無名英雄。", exp: "像鏡頭拉近（或推遠）一樣逐層推進，讓焦點精準落在清道夫身上。" },
      { label: "排比與借代", title: "「白衣戰士」「無名英雄」增強氣勢", quote: "他們沒有華麗的衣裳，卻用雙手擦亮城市的清晨。", exp: "透過整齊句式讚揚各行各業默默奉獻者的敬業精神。" },
    ]),
    "c08-strategy": (c) => renderTabsSim(c, "🧭 閱讀策略與資料檢索工作台", [
      { label: "預測與推論", title: "讀標題猜內容，從線索推隱藏意思", quote: "看到標題與插圖先預測主題，讀文本時結合前後文線索推論作者沒明說的態度。", exp: "會考長文閱讀題最常考「推論作者立場」與「因果關係」。" },
      { label: "摘要與檢索", title: "刪除枝節留主幹，善用關鍵字檢索", quote: "六何法（人時地事因效）抓文章主旨；查資料則要用「精準關鍵字」並核對來源。", exp: "分辨工具書（字典、百科全書）與數位資料庫的適用情境與可信度。" },
    ]),
    "c09-shenfu": (c) => renderTabsSim(c, "🦟 《兒時記趣》物外之趣想像轉換器", [
      { label: "觀蚊如鶴", title: "夏蚊成雷 → 私擬作群鶴舞空", quote: "心之所向，則或千或百，果然鶴也。", exp: "把令人厭煩的蚊子想像成仙鶴飛舞，全靠「想像力」與「專注力」。" },
      { label: "叢草為林", title: "以叢草為林，以蟲蟻為獸", quote: "神遊其中，怡然自得——小視角看大世界。", exp: "蹲下來貼近草叢觀察，小土塊成丘壑，展現純真童心與物外之趣。" },
      { label: "龐然大物", title: "癩蝦蟆登場：拔山倒樹而來", quote: "忽有龐然大物，拔山倒樹而來，蓋一癩蝦蟆也。", exp: "視覺比例尺縮放后的誇張描寫，最後「鞭數十，驅之別院」展現不殺生的童心。" },
    ]),
    "c10-paperboat": (c) => renderTabsSim(c, "⛵ 《紙船印象》借物抒情與映襯", [
      { label: "借物抒情", title: "紙船 ＝ 母親的愛與童年記憶", quote: "母親在雨天為孩子摺出一艘艘載滿期待與關愛的紙船。", exp: "透過具體的「紙船」承載抽象的母愛與懷念，情感真摯動人。" },
      { label: "映襯對比", title: "紙船雖小、雖易沉沒，記憶卻歷久彌新", quote: "各色紙船各有姿態，有的剛下水就翻覆，有的卻能航行遠方。", exp: "紙船的短暫存在與母愛的永恆形成強烈對比。" },
    ]),
    "c11-rainy": (c) => renderTabsSim(c, "☔ 《下雨天，真好》今昔對比與串聯", [
      { label: "童年之雨", title: "溫馨、熱鬧、充滿安全感", quote: "屋簷滴水、母親在旁陪伴、不用上學的開心與吹笛唱歌。", exp: "作者以「有母親在身邊」作為雨天快樂的真正核心。" },
      { label: "長大之雨", title: "思念與淡淡感傷", quote: "如今在異鄉聽雨，少了母親的身影，雨聲成了思鄉的催淚曲。", exp: "同一場雨，因「年紀與陪伴者改變」而產生截然不同的情感轉折。" },
    ]),
    "c12-lantern": (c) => renderTabsSim(c, "🏮 《鬧元宵》動靜態描寫與民俗", [
      { label: "動態描寫", title: "舞龍舞獅、踩高蹺與人潮沸騰", quote: "鑼鼓喧天、火樹銀花，街頭擠滿看花燈的人群。", exp: "運用動詞與聽覺擬聲詞，寫出元宵夜「鬧」的熱烈氣氛。" },
      { label: "靜態與團圓", title: "湯圓熱氣與親情暖意", quote: "一碗圓滾滾的湯圓，象徵新的一年圓滿團聚。", exp: "由街頭熱鬧收束回家庭餐桌的溫暖，動靜對比讓文章更有餘韻。" },
    ]),
  }[type];
  if (!fn) return false;
  fn(el);
  return true;
}

function renderTabsSim(el, title, items) {
  let idx = 0;
  function draw() {
    const it = items[idx];
    el.innerHTML = `
      <div class="diagram-panel">
        <div class="diagram-head">
          <div class="diagram-title">${title}</div>
          <div class="diagram-controls">
            ${items.map((x, i) => `<button class="sim-btn ${i === idx ? "active" : ""}" data-i="${i}">${x.label}</button>`).join("")}
          </div>
        </div>
        <div class="diagram-body">
          <div class="svg-stage">
            <svg viewBox="0 0 360 170" aria-label="${title}">
              <rect width="360" height="170" rx="14" fill="#f0f9ff" />
              <text x="180" y="38" text-anchor="middle" font-size="14.5" font-weight="800" fill="#0369a1">${it.title}</text>
              <rect x="20" y="54" width="320" height="96" rx="10" fill="#ffffff" stroke="#bae6fd" stroke-width="1.5" />
              <foreignObject x="30" y="64" width="300" height="78">
                <div xmlns="http://www.w3.org/1999/xhtml" style="font-size:13px;line-height:1.5;color:#0f172a;font-family:sans-serif;text-align:center;display:flex;align-items:center;justify-content:center;height:100%;">
                  「${it.quote}」
                </div>
              </foreignObject>
            </svg>
          </div>
          <div class="info-readout">
            <p><strong>賞析重點</strong>：${it.exp}</p>
            <p class="muted">💡 試著切換上方不同標籤，比較修辭、文意或詞義的細微差別！</p>
          </div>
        </div>
      </div>`;
    el.querySelectorAll("[data-i]").forEach((b) => b.addEventListener("click", () => { idx = Number(b.dataset.i); draw(); }));
  }
  draw();
}

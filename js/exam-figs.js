// 國文 1 上素養閱讀與語文常識專用原創 SVG 圖表
export function getChineseExamSvg(type) {
  const map = {
    "reading-chart": `
      <svg viewBox="0 0 360 130" style="max-width:360px;width:100%;display:block;margin:8px 0;" aria-label="閱讀策略四步驟圖">
        <rect width="360" height="130" rx="10" fill="#f8fafc" stroke="#cbd5e1" />
        <rect x="16" y="42" width="74" height="44" rx="8" fill="#0284c7" />
        <text x="53" y="69" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">1.預測</text>
        <rect x="100" y="42" width="74" height="44" rx="8" fill="#059669" />
        <text x="137" y="69" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">2.推論</text>
        <rect x="184" y="42" width="74" height="44" rx="8" fill="#d97706" />
        <text x="221" y="69" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">3.摘要</text>
        <rect x="268" y="42" width="76" height="44" rx="8" fill="#7c3aed" />
        <text x="306" y="69" text-anchor="middle" font-size="13" font-weight="800" fill="#ffffff">4.檢索</text>
      </svg>`,
  };
  return map[type] || "";
}

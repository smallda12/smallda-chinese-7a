// 國文 1 上互動模擬器與會考向量配圖路由
import { mountChineseSim } from "./sims-chinese.js";
import { mountKitSim } from "./sims-kit.js";
import { getChineseExamSvg } from "./exam-figs.js";

export function mountSimulator(container, type) {
  if (!container) return;
  if (mountChineseSim(container, type)) return;
  mountKitSim(container, type);
}

export function getExamSvg(type) {
  return getChineseExamSvg(type);
}

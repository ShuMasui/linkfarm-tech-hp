/* 記事本文の Before/After（src/components/BeforeAfter.astro）

   境目の位置は <input type="range"> が持つ（ドラッグもキー操作もこれが受ける）。
   ここでは、その値を CSS 変数 --pos に写し、data-ready を付けて
   「2枚を縦に並べた表示」から「重ねて見比べる表示」へ切り替える。
   スクリプトが動かなければ、2枚は縦に並んだまま見える。 */

function setup(root: HTMLElement): void {
  const range = root.querySelector<HTMLInputElement>('.beforeafter__range');
  if (!range) return;

  const syncPosition = () => root.style.setProperty('--pos', `${range.value}%`);
  range.addEventListener('input', syncPosition);
  syncPosition();
  root.dataset.ready = '';
}

export function initBeforeAfter(): void {
  document.querySelectorAll<HTMLElement>('[data-beforeafter]').forEach(setup);
}

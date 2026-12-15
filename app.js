// 공개해도 되는 값만 있습니다 (프로젝트 주소 + 공개용 publishable 키). 관리자 비밀 키는 절대 넣지 않습니다.
const SB_URL = 'https://wpcernkqbhbthehpminy.supabase.co';
const SB_KEY = 'sb_publishable_Mm6DNnSI0Yy2Dc610mO-dg_AQHIsLUa';

async function rpc(fn, args) {
  const r = await fetch(SB_URL + '/rest/v1/rpc/' + fn, {
    method: 'POST',
    headers: { apikey: SB_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(args || {})
  });
  const t = await r.text();
  const j = t ? JSON.parse(t) : null;
  if (!r.ok) throw new Error((j && j.message) || '오류가 났어요');
  return j;
}
// 사진 창고(스토리지) 관리인 호출: 비밀번호 확인 뒤 사진을 올리거나, 1시간만 열리는 사진 주소를 받아 옴
async function media(body) {
  const r = await fetch(SB_URL + '/functions/v1/blog-media', {
    method: 'POST',
    headers: { apikey: SB_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  const j = await r.json().catch(() => null);
  if (!r.ok) throw new Error((j && j.error) || '사진 처리 중 오류가 났어요');
  return j;
}
// 화면에 필요한 사진 주소를 한 번에 모아서 요청 (같은 순간 요청을 묶음)
function mediaUrl(kind, pw, id) {
  const q = mediaUrl.q || (mediaUrl.q = {});
  const box = q[kind] || (q[kind] = { ids: [], waits: [] });
  return new Promise(res => {
    box.ids.push(id); box.waits.push(res);
    if (box.t) return;
    box.t = setTimeout(async () => {
      const ids = box.ids, waits = box.waits; delete q[kind];
      let urls = {};
      try { urls = (await media({ action: 'sign', kind, pw, ids })).urls || {}; } catch (e) {}
      ids.forEach((x, i) => waits[i](urls[x] || null));
    }, 20);
  });
}
const goodSrc = s => typeof s === 'string' && (s.startsWith('data:image/') || s.startsWith(SB_URL + '/storage/v1/'));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = d => { const x = new Date(d); return `${x.getFullYear()}. ${x.getMonth() + 1}. ${x.getDate()}. ${String(x.getHours()).padStart(2, '0')}:${String(x.getMinutes()).padStart(2, '0')}`; };
const $ = s => document.querySelector(s);

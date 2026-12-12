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
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmt = d => { const x = new Date(d); return `${x.getFullYear()}. ${x.getMonth() + 1}. ${x.getDate()}. ${String(x.getHours()).padStart(2, '0')}:${String(x.getMinutes()).padStart(2, '0')}`; };
const $ = s => document.querySelector(s);

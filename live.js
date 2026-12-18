/* =========================================================
   Supabase 接続設定（スマホ用ページ・iPad用スライドの共通）
   URL と KEY が空なら、通信なしで今まで通り動きます。
   KEY は publishable key（sb_publishable_…）か anon key。
   ※ service_role / secret key は絶対に入れないこと
   ========================================================= */
window.LIVE = (() => {
  const URL_ = 'https://uxvcxtnkhtxsudqydedq.supabase.co';
  const KEY  = 'sb_publishable__nHvSASLgYP5MD0Mvf3EIA_T4U5FcCS';

  const enabled = !!(URL_ && KEY);
  function headers(extra){
    const h = { apikey: KEY, 'Content-Type': 'application/json' };
    if (KEY.startsWith('eyJ')) h.Authorization = 'Bearer ' + KEY;
    return Object.assign(h, extra || {});
  }
  async function req(path, opt = {}){
    const r = await fetch(URL_ + '/rest/v1/' + path, { ...opt, headers: headers(opt.headers), cache: 'no-store' });
    if (!r.ok) throw new Error(r.status + ' ' + await r.text());
    const t = await r.text();
    return t ? JSON.parse(t) : null;
  }
  return {
    enabled,
    upsert(table, rows, conflict){
      return req(`${table}?on_conflict=${conflict}`, { method: 'POST', headers: { Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(rows) });
    },
    select(table, query){ return req(`${table}?${query}`); },
    del(table, query){ return req(`${table}?${query}`, { method: 'DELETE', headers: { Prefer: 'return=minimal' } }); },
  };
})();

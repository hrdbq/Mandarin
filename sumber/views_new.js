/* ---------- 6-section app views (Home, Learn, Vocabulary, Practice, Progress, Profile) ---------- */
let vocLv=+store.get('hsk.voclv',0);if(!(vocLv>=0&&vocLv<=4))vocLv=0;
let vocShowAll=false,vocWriteWord=null;
let pracLv=+store.get('hsk.praclv',1);if(!(pracLv>=1&&pracLv<=4))pracLv=1;
let pracWriteMode='mine';
let themePref=store.get('hsk.theme','system');
function applyTheme(t,noSave){
  themePref=t||'system';
  if(!noSave)store.set('hsk.theme',themePref);
  if(themePref==='light'||themePref==='dark')document.documentElement.setAttribute('data-theme',themePref);
  else document.documentElement.removeAttribute('data-theme');
}
applyTheme(themePref,true);

function totalAllWords(){return [1,2,3,4].reduce((s,L)=>s+LVD[L].words.length,0)}
function totalKnownWords(){return [1,2,3,4].reduce((s,L)=>s+knownCount(L),0)}

let loginTab='login',showPass=false;
function vLogin(){
  if(typeof syncState!=='undefined'&&syncState.user){
    return '<div class="max-w-md mx-auto mt-6 p-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)]">'
      +'<div class="text-xs font-bold uppercase tracking-wider text-[var(--good)]">Sudah Masuk</div>'
      +'<h2 class="mt-1 mb-2">Akun Terhubung</h2>'
      +'<p class="text-sm text-[var(--muted)] mb-4">Login sebagai <b class="text-[var(--ink)]">'+esc(syncState.user.email||'')+'</b>. Progres &amp; Hafalan otomatis tersinkron ke cloud.</p>'
      +'<div class="flex flex-wrap gap-2">'
      +'<a href="#home" class="px-4 py-2 rounded-lg text-sm font-semibold bg-[var(--accent)] text-[var(--accent-ink)] no-underline">Ke Home</a>'
      +'<a href="#profile" class="px-4 py-2 rounded-lg text-sm font-semibold border border-[var(--line-strong)] text-[var(--ink)] no-underline">Pengaturan Sync</a>'
      +'</div></div>';
  }
  const tabs=[['login','Masuk'],['signup','Daftar Akun'],['magic','Magic Link']];
  return '<div class="w-full max-w-md mx-auto p-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)]">'
    +'<div class="flex items-center gap-2.5 mb-4">'
    +'<span class="w-10 h-10 rounded-xl grid place-items-center bg-[var(--accent-soft)] text-[var(--accent)] font-bold hz text-xl">汉</span>'
    +'<div><h2 class="m-0 text-lg">Akun Belajar HSK</h2><p class="text-xs text-[var(--muted)] m-0">Sinkronkan hafalan &amp; flashcards di laptop dan HP</p></div></div>'
    +'<div class="grid grid-cols-3 gap-1 p-1 rounded-xl bg-[var(--surface-alt)] mb-4">'
    +tabs.map(t=>'<button type="button" class="py-1.5 rounded-lg text-xs font-semibold border-0 cursor-pointer '
      +(loginTab===t[0]?'bg-[var(--surface)] text-[var(--ink)] shadow-xs':'bg-transparent text-[var(--muted)]')
      +'" data-act="loginTab" data-v="'+t[0]+'">'+t[1]+'</button>').join('')
    +'</div>'
    +'<form id="auth-form" class="flex flex-col gap-3">'
    +'<div><label for="sb-email" class="block text-xs font-semibold mb-1">Email</label>'
    +'<input id="sb-email" type="email" required autocomplete="email" placeholder="nama@email.com" class="w-full px-3 py-2.5 rounded-xl text-sm border border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink)]"></div>'
    +(loginTab!=='magic'
      ?'<div><label for="sb-pass" class="block text-xs font-semibold mb-1">Password</label>'
        +'<div class="relative"><input id="sb-pass" type="'+(showPass?'text':'password')+'" required autocomplete="'+(loginTab==='signup'?'new-password':'current-password')+'" placeholder="'+(loginTab==='signup'?'Minimal 6 karakter':'Masukkan password')+'" class="w-full px-3 py-2.5 pr-16 rounded-xl text-sm border border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink)]">'
        +'<button type="button" class="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-semibold px-2 py-1 rounded-md border-0 bg-transparent text-[var(--muted)] cursor-pointer" data-act="togglePass">'+(showPass?'Tutup':'Lihat')+'</button></div></div>'
      :'<p class="text-xs text-[var(--muted)] m-0">Kami akan mengirim link sekali klik ke emailmu untuk masuk tanpa password.</p>')
    +(typeof syncState!=='undefined'&&syncState.msg?'<div class="p-2.5 rounded-lg text-xs bg-[var(--surface-alt)] text-[var(--ink)]">'+esc(syncState.msg)+'</div>':'')
    +'<button type="submit" class="w-full py-2.5 rounded-xl text-sm font-bold bg-[var(--accent)] text-[var(--accent-ink)] border-0 cursor-pointer mt-1"'+(typeof syncState!=='undefined'&&syncState.busy?' disabled':'')+'>'
    +(typeof syncState!=='undefined'&&syncState.busy?'Memproses...':(loginTab==='login'?'Masuk':loginTab==='signup'?'Daftar Sekarang':'Kirim Magic Link'))+'</button>'
    +'</form>'
    +'<div class="mt-4 pt-3 border-t border-[var(--line)] flex justify-between items-center text-xs text-[var(--muted)]">'
    +'<span>Belajar HSK · HSK 1–4</span>'
    +'<span>Cloud Sync Supabase</span>'
    +'</div></div>';
}

function vHome(){
  const tot=totalAllWords(),kn=totalKnownWords(),pct=tot?Math.round(kn/tot*100):0;
  let h='<section class="pagehead"><h1 class="hz" style="font-size:clamp(1.9rem,6vw,2.6rem)">汉语 Belajar HSK</h1>'
    +'<p class="lead">Dashboard belajar harian. Pantau progres kosakata, lanjutkan materi terstruktur, atau latihan cepat setiap hari.</p></section>';

  h+='<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-5">'
    +'<div class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)]">'
    +'<div class="text-xs text-[var(--muted)]">Total Kosakata Hafal</div>'
    +'<div class="text-2xl font-bold mt-1">'+kn.toLocaleString('id-ID')+' <span class="text-sm font-normal text-[var(--muted)]">/ '+tot.toLocaleString('id-ID')+'</span></div>'
    +'<div class="meter mt-2"><i style="width:'+pct+'%"></i></div></div>'
    +'<div class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)]">'
    +'<div class="text-xs text-[var(--muted)]">Hafalan Pribadi</div>'
    +'<div class="text-2xl font-bold mt-1">'+mine.length+' <span class="text-sm font-normal text-[var(--muted)]">kata</span></div>'
    +'<div class="text-xs text-[var(--muted)] mt-2">Siap untuk flashcard &amp; latihan tulis</div></div>'
    +'<div class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] flex flex-col justify-between">'
    +'<div class="text-xs text-[var(--muted)]">Aksi Cepat Hari Ini</div>'
    +'<div class="flex flex-wrap gap-2 mt-2">'
    +'<a href="#learn" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-[var(--accent-ink)] no-underline">Lanjut Belajar</a>'
    +'<a href="#practice" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--line-strong)] text-[var(--ink)] no-underline">Latihan</a>'
    +'</div></div></div>';

  h+='<h3 class="text-sm font-bold text-[var(--muted)] uppercase tracking-wider mb-2">Ringkasan Level HSK 1–4</h3><div class="hub">';
  [1,2,3,4].forEach(L=>{
    const t=LVD[L].words.length,k=knownCount(L);
    h+='<a class="hubc" href="#hsk'+L+'"><span class="g">'+['一','二','三','四'][L-1]+'</span><div><h3>HSK '+L+'</h3><p>'+lvTitle(L)+'</p><p>'+k+' / '+t.toLocaleString('id-ID')+' hafal · '+Math.ceil(t/size)+' paket</p></div></a>';
  });
  h+='</div>';

  h+='<div class="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">'
    +'<a href="#vocabulary-flashcards" class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] no-underline text-[var(--ink)] hover:border-[var(--accent)] transition-colors">'
    +'<div class="font-bold text-sm">Flashcards &amp; Daftar Kosakata</div>'
    +'<div class="text-xs text-[var(--muted)] mt-1">Cari seluruh 3.096 kosakata HSK 1–4 atau ulas kartu Hafalan pribadimu.</div></a>'
    +'<a href="#progress" class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] no-underline text-[var(--ink)] hover:border-[var(--accent)] transition-colors">'
    +'<div class="font-bold text-sm">Statistik &amp; Perkembangan</div>'
    +'<div class="text-xs text-[var(--muted)] mt-1">Lihat rincian penguasaan tiap level HSK dan karakter yang dipelajari.</div></a>'
    +'</div>';
  return h;
}

function vLearn(){
  let h='<section class="pagehead"><h2>Learn · Materi &amp; Learning Path</h2>'
    +'<p class="lead">Ikuti alur belajar bertahap: mulai dari dasar nada &amp; pinyin, lalu lanjut ke paket kosakata HSK 1 sampai HSK 4.</p></section>';

  h+='<h3 class="text-sm font-bold text-[var(--muted)] uppercase tracking-wider mb-2">1. Fondasi (Pengenalan)</h3>'
    +'<div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6">'
    +[['#pengenalan','始','Cara Belajar','Panduan alur 5 langkah'],['#pengenalan-nada','声','Nada (4 Tone)','Latih dengar & beda nada'],['#pengenalan-pinyin','拼','Pinyin','Konsonan, vokal & aturan'],['#pengenalan-tulis','笔','Tulis Hanzi','Guratan dasar & grid']]
    .map(x=>'<a href="'+x[0]+'" class="p-3 rounded-xl border border-[var(--line)] bg-[var(--surface)] no-underline text-[var(--ink)] hover:border-[var(--accent)] transition-colors">'
      +'<div class="hz text-xl text-[var(--accent)] font-bold">'+x[1]+'</div>'
      +'<div class="font-bold text-sm mt-1">'+x[2]+'</div>'
      +'<div class="text-xs text-[var(--muted)] mt-0.5">'+x[3]+'</div></a>').join('')
    +'</div>';

  h+='<h3 class="text-sm font-bold text-[var(--muted)] uppercase tracking-wider mb-2">2. Jalur Belajar HSK 1–4</h3><div class="flex flex-col gap-3">';
  [1,2,3,4].forEach(L=>{
    const t=LVD[L].words.length,k=knownCount(L),pct=t?Math.round(k/t*100):0,pkN=Math.ceil(t/size);
    h+='<div class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)]">'
      +'<div class="flex flex-wrap items-center justify-between gap-2">'
      +'<div class="flex items-center gap-3"><span class="g" style="width:40px;height:40px;display:grid;place-items:center;border-radius:10px;background:var(--accent-soft);color:var(--accent);font-family:var(--f-hanzi);font-size:1.25rem;font-weight:700">'+['一','二','三','四'][L-1]+'</span>'
      +'<div><div class="font-bold text-base">HSK '+L+' · '+lvTitle(L)+'</div>'
      +'<div class="text-xs text-[var(--muted)]">'+k+' / '+t.toLocaleString('id-ID')+' kata hafal ('+pct+'%) · '+pkN+' paket belajar</div></div></div>'
      +'<div class="flex flex-wrap gap-2">'
      +'<a href="#hsk'+L+'" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-[var(--accent-ink)] no-underline">Buka Paket</a>'
      +'<a href="#hsk'+L+'-pola" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--line-strong)] text-[var(--ink)] no-underline">Pola Kalimat</a>'
      +'</div></div>'
      +'<div class="meter mt-3"><i style="width:'+pct+'%"></i></div></div>';
  });
  h+='</div>';
  return h;
}

function vocTabs(cur){
  return '<nav class="subtabs" aria-label="Vocabulary">'
    +[['','Daftar HSK 1–4','daftar'],['-hafalan','Hafalan Saya','hafalan'],['-flashcards','Flashcards','flashcards']]
    .map(t=>'<a href="#vocabulary'+t[0]+'"'+(cur===t[2]?' aria-current="page"':'')+'>'+t[1]+'</a>').join('')+'</nav>';
}
function vocListHtml(L){
  const q=dl.q.trim().toLowerCase(),qn=q.replace(/ /g,'');
  const levels=L===0?[1,2,3,4]:[L];
  const items=[];
  levels.forEach(lv=>LVD[lv].words.forEach(w=>{
    if(dl.tp&&w.tp!==dl.tp)return;
    if(q&&w.hz.indexOf(q)<0&&w.py.toLowerCase().replace(/ /g,'').indexOf(qn)<0&&w.id.toLowerCase().indexOf(q)<0)return;
    items.push({w,L:lv});
  }));
  if(!items.length)return '<div class="empty">Tidak ada kata yang cocok.</div>';
  const limit=(!vocShowAll&&!q&&!dl.tp&&items.length>100)?100:items.length;
  const shown=items.slice(0,limit);
  let h='<p class="note">'+items.length.toLocaleString('id-ID')+' kata'+(limit<items.length?' (menampilkan '+limit+' pertama)':'')+'</p>';
  h+=shown.map(({w,L:lv})=>{
    const e=findEx(w),isk=known.has(w.k),ism=hasMine(w);
    return '<details class="drow"><summary><span class="hz">'+hzTone(w.hz,w.py)+'</span>'
      +'<span><b class="pinyin">'+py(w.py)+'</b>'+(L===0?' <span class="pos" style="font-size:.72rem;padding:1px 6px">HSK '+lv+'</span>':'')+'<br><span class="muted">'+esc(w.id)+'</span></span>'
      +'<span class="kdot'+(isk?' on':'')+'" title="'+(isk?'Hafal':'Belum hafal')+'"></span></summary>'
      +'<div class="ex2"><div class="meta">'+spkBtn(w.hz)+(w.pos?'<span class="pos">'+esc(w.pos)+'</span>':'')+'<span class="pos">'+TOPIC[w.tp]+'</span></div>'
      +(e?'<div class="flex items-center gap-1.5">'+spkBtn(e[0])+'<div class="hz" style="font-size:1.25rem">'+hzTone(e[0],e[1],w.hz)+'</div></div><div class="pinyin">'+py(e[1])+'</div><div class="muted">'+esc(e[2])+'</div>':'<div class="muted">Contoh kalimat belum tersedia.</div>')
      +'<div class="flex flex-wrap gap-2 mt-2.5 pt-2 border-t border-[var(--line)]">'
      +'<button type="button" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border '+(isk?'bg-[var(--good-soft)] text-[var(--good)] border-[var(--good)]':'bg-transparent text-[var(--ink)] border-[var(--line-strong)]')+'" data-act="togKnown" data-v="'+esc(w.k)+'">'+(isk?'✓ Sudah Hafal':'Tandai Hafal')+'</button>'
      +'<button type="button" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border '+(ism?'bg-[var(--accent-soft)] text-[var(--accent)] border-[var(--accent)]':'bg-transparent text-[var(--ink)] border-[var(--line-strong)]')+'" data-act="togMineVoc" data-v="'+esc(w.hz+'|'+w.py)+'">'+(ism?'✓ Di Hafalan Saya':'+ Hafalan Saya')+'</button>'
      +'<button type="button" class="px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer border border-[var(--line-strong)] bg-transparent text-[var(--ink)] hover:border-[var(--accent)]" data-act="vocWrite" data-v="'+lv+'|'+esc(w.hz+'|'+w.py)+'">Tulis Hanzi</button>'
      +'</div></div></details>';
  }).join('');
  if(limit<items.length){
    h+='<div class="mt-3 text-center"><button type="button" class="px-4 py-2 rounded-xl text-xs font-semibold border border-[var(--line-strong)] bg-[var(--surface)] text-[var(--ink)] cursor-pointer" data-act="vocMore">Tampilkan semua ('+items.length.toLocaleString('id-ID')+' kata)</button></div>';
  }
  return h;
}
function vVocabulary(r){
  const sub=r.sub||'daftar';
  let h='<section class="pagehead"><h2>Vocabulary · Kosakata &amp; Flashcards</h2>'
    +'<p class="muted">Jelajahi seluruh kosakata HSK 1–4 berdasarkan level atau tema, simpan ke Hafalan, dan latih dengan flashcard.</p></section>'+vocTabs(sub);
  if(sub==='hafalan')return h+vMineList();
  if(sub==='flashcards')return h+vFlash();
  if(sub==='tulis'){
    if(!vocWriteWord)return h+'<div class="empty">Pilih kata di <a href="#vocabulary">Daftar HSK 1–4</a> lalu klik <b>Tulis Hanzi</b> untuk berlatih menulis.</div>';
    if(pad.src!=='voc:'+vocWriteWord.k){pad.list=chars([vocWriteWord]);pad.i=0;pad.strokes=[];pad.src='voc:'+vocWriteWord.k}
    return h+'<div class="mb-3"><a href="#vocabulary" class="text-xs font-semibold text-[var(--accent)] no-underline">← Kembali ke Daftar Kosakata</a></div>'
      +'<div class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] mb-3 flex items-center justify-between gap-3">'
      +'<div><div class="hz text-2xl font-bold">'+hzTone(vocWriteWord.hz,vocWriteWord.py)+'</div>'
      +'<div class="pinyin text-sm">'+py(vocWriteWord.py)+'</div>'
      +'<div class="text-xs text-[var(--muted)]">'+esc(vocWriteWord.id)+'</div></div>'
      +spkBtn(vocWriteWord.hz)+'</div>'
      +(pad.list.length?padHtml():'<div class="empty">Tidak ada karakter hanzi untuk kata ini.</div>');
  }
  const lvlPool=vocLv===0?[1,2,3,4].flatMap(L=>LVD[L].words):LVD[vocLv].words;
  h+='<div class="flex flex-wrap items-center justify-between gap-2 mb-3">'
    +'<div class="flex flex-wrap gap-1.5">'
    +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border '
      +(vocLv===0?'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]':'bg-[var(--surface)] text-[var(--ink)] border-[var(--line-strong)]')
      +'" data-act="vocLv" data-v="0">Semua ('+totalAllWords().toLocaleString('id-ID')+')</button>'
    +[1,2,3,4].map(L=>'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border '
      +(vocLv===L?'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]':'bg-[var(--surface)] text-[var(--ink)] border-[var(--line-strong)]')
      +'" data-act="vocLv" data-v="'+L+'">HSK '+L+' ('+LVD[L].words.length+')</button>').join('')
    +'</div>'
    +(vocLv>0?'<a href="#hsk'+vocLv+'-daftar" class="text-xs text-[var(--accent)] no-underline">Buka di halaman HSK '+vocLv+' →</a>':'')
    +'</div>';
  h+='<div class="searchrow"><input id="sear" type="search" placeholder="Cari hanzi, pinyin, atau arti'+(vocLv===0?' di HSK 1–4':' di HSK '+vocLv)+'..." value="'+esc(dl.q)+'"></div>';
  h+='<div class="chips" style="margin-bottom:14px"><button type="button" class="chip'+(dl.tp===''?' on':'')+'" data-act="dlTp" data-v="">Semua Tema</button>'
    +TORD.filter(k=>lvlPool.some(w=>w.tp===k)).map(k=>'<button type="button" class="chip'+(dl.tp===k?' on':'')+'" data-act="dlTp" data-v="'+k+'">'+TOPIC[k]+'</button>').join('')
    +'</div><div id="dlist">'+vocListHtml(vocLv)+'</div>';
  return h;
}

function pracTabs(cur){
  return '<nav class="subtabs" aria-label="Practice">'
    +[['','Kuis Kosakata','kuis'],['-nada','Latihan Nada','nada'],['-tulis','Latihan Tulis','tulis']]
    .map(t=>'<a href="#practice'+t[0]+'"'+(cur===t[2]?' aria-current="page"':'')+'>'+t[1]+'</a>').join('')+'</nav>';
}
function startPracQuiz(L,onlyUnknown){
  const pool=LVD[L].words;
  let cands=onlyUnknown?pool.filter(w=>!known.has(w.k)):pool;
  if(!cands.length)cands=pool;
  const pick=shuffle(cands).slice(0,Math.min(10,cands.length));
  mqStart(L,{words:pick});
}
function vPractice(r){
  const sub=r.sub||'kuis';
  let h='<section class="pagehead"><h2>Practice · Latihan &amp; Evaluasi</h2>'
    +'<p class="muted">Uji penguasaan kosakata, pendengaran nada, dan penulisan hanzi.</p></section>'+pracTabs(sub);
  if(sub==='nada'){
    if(!nq.cur)nqNew();
    return h+vNada().replace(/<section class="pagehead">.*?<\/section>/,'');
  }
  if(sub==='tulis'){
    h+='<div class="flex flex-wrap gap-2 mb-3">'
      +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border '+(pracWriteMode==='mine'?'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]':'bg-[var(--surface)] text-[var(--ink)] border-[var(--line-strong)]')+'" data-act="pracWMode" data-v="mine">Dari Hafalan Saya ('+mine.length+')</button>'
      +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border '+(pracWriteMode==='basic'?'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]':'bg-[var(--surface)] text-[var(--ink)] border-[var(--line-strong)]')+'" data-act="pracWMode" data-v="basic">Guratan Dasar Hanzi</button>'
      +'</div>';
    if(pracWriteMode==='basic')return h+vTulisIntro().replace(/<section class="pagehead">.*?<\/section>/,'');
    return h+vMineWrite();
  }
  h+='<div class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] mb-4">'
    +'<div class="text-xs font-bold text-[var(--muted)] uppercase tracking-wider mb-2">Pilih Level Kuis (10 Soal Acak)</div>'
    +'<div class="flex flex-wrap items-center gap-2">'
    +[1,2,3,4].map(L=>'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border '
      +(pracLv===L?'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]':'bg-transparent text-[var(--ink)] border-[var(--line-strong)]')
      +'" data-act="pracLv" data-v="'+L+'">HSK '+L+'</button>').join('')
    +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--line-strong)] bg-transparent text-[var(--ink)] cursor-pointer ml-auto" data-act="pracNew">Acak Soal Baru</button>'
    +'</div></div>';
  if(!mq.qs.length||mq.L!==pracLv)startPracQuiz(pracLv,true);
  return h+vMq(pracLv);
}

function vProgress(){
  const tot=totalAllWords(),kn=totalKnownWords(),pct=tot?Math.round(kn/tot*100):0;
  const chCount=Object.keys(chd||{}).length;
  let h='<section class="pagehead"><h2>Progress · Statistik &amp; Perkembangan</h2>'
    +'<p class="lead">Pantau pencapaian hafalan kosakata di seluruh level HSK 1–4 dan latihan pribadimu.</p></section>';

  h+='<div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">'
    +[['Total Hafal',kn.toLocaleString('id-ID')+' / '+tot.toLocaleString('id-ID'),pct+'% selesai'],
      ['Hafalan Pribadi',String(mine.length),'kata ditambahkan'],
      ['Karakter Dipelajari',String(chCount),'karakter unik'],
      ['Ukuran Paket',size+' kata','per sesi belajar']]
    .map(c=>'<div class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)]">'
      +'<div class="text-xs text-[var(--muted)]">'+c[0]+'</div>'
      +'<div class="text-xl font-bold mt-1">'+c[1]+'</div>'
      +'<div class="text-xs text-[var(--muted)] mt-1">'+c[2]+'</div></div>').join('')
    +'</div>';

  h+='<div class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] mb-4">'
    +'<h3 class="text-sm font-bold mb-3">Perkembangan per Level</h3><div class="flex flex-col gap-3">';
  [1,2,3,4].forEach(L=>{
    const t=LVD[L].words.length,k=knownCount(L),p=t?Math.round(k/t*100):0;
    h+='<div><div class="flex justify-between text-xs mb-1"><span class="font-semibold">HSK '+L+' · '+lvTitle(L)+'</span><span class="text-[var(--muted)]">'+k+' / '+t.toLocaleString('id-ID')+' ('+p+'%)</span></div>'
      +'<div class="meter"><i style="width:'+p+'%"></i></div></div>';
  });
  h+='</div></div>';
  return h;
}

function vProfile(){
  let h='<section class="pagehead"><h2>Profile · Pengaturan &amp; Preferensi</h2>'
    +'<p class="lead">Atur preferensi belajar, tema tampilan, dan backup data progresmu.</p></section>';

  h+='<div class="flex flex-col gap-4">';

  h+='<section class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)]">'
    +'<h3 class="text-sm font-bold m-0">Tema Tampilan</h3>'
    +'<p class="text-xs text-[var(--muted)] mt-1 mb-3">Pilih mode terang, gelap, atau ikuti pengaturan sistem perangkatmu.</p>'
    +'<div class="flex flex-wrap gap-2">'
    +[['system','Ikuti Sistem'],['light','Terang'],['dark','Gelap']].map(t=>'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border '
      +(themePref===t[0]?'bg-[var(--accent)] text-[var(--accent-ink)] border-[var(--accent)]':'bg-transparent text-[var(--ink)] border-[var(--line-strong)]')
      +'" data-act="setTheme" data-v="'+t[0]+'">'+t[1]+'</button>').join('')
    +'</div></section>';

  h+='<section class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)]">'
    +'<h3 class="text-sm font-bold m-0">Preferensi Belajar</h3>'
    +'<div class="mt-3"><div class="text-xs text-[var(--muted)] mb-1.5">Jumlah kata per paket (HSK 1–4)</div>'
    +chips(size,'size',[[4,'4 kata'],[6,'6 kata'],[8,'8 kata'],[10,'10 kata'],[12,'12 kata']])+'</div>'
    +'<div class="mt-4"><div class="text-xs text-[var(--muted)] mb-1.5">Jumlah kata per grup (Hafalan Saya)</div>'
    +chips(msize,'setMsize',[[5,'5 kata'],[10,'10 kata'],[15,'15 kata'],[20,'20 kata']])+'</div>'
    +'</section>';

  h+='<section class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)]">'
    +'<h3 class="text-sm font-bold m-0">Cloud Sync (Supabase)</h3>';
  if(typeof syncState!=='undefined'&&syncState.user){
    h+='<p class="text-xs text-[var(--muted)] mt-1 mb-3">Terhubung sebagai <b class="text-[var(--ink)]">'+esc(syncState.user.email||'')+'</b>'+(syncState.lastSync?' · Terakhir sync '+esc(syncState.lastSync):'')+'. Progres otomatis tersinkron antar-perangkat.</p>'
      +'<div class="flex flex-wrap gap-2">'
      +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-[var(--accent-ink)] border-0 cursor-pointer" data-act="sbSync"'+(syncState.busy?' disabled':'')+'>Sync Sekarang</button>'
      +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--line-strong)] bg-transparent text-[var(--ink)] cursor-pointer" data-act="sbLogout">Keluar</button>'
      +'</div>';
  }else{
    h+='<p class="text-xs text-[var(--muted)] mt-1 mb-3">Masuk dengan akun untuk menyinkronkan kata hafalan &amp; flashcards otomatis antara laptop dan HP.</p>'
      +'<div class="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2.5">'
      +'<input id="sb-email" type="email" placeholder="Email" class="px-3 py-2 rounded-lg text-xs border border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink)]">'
      +'<input id="sb-pass" type="password" placeholder="Password (opsional untuk Magic Link)" class="px-3 py-2 rounded-lg text-xs border border-[var(--line-strong)] bg-[var(--bg)] text-[var(--ink)]">'
      +'</div><div class="flex flex-wrap gap-2">'
      +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-[var(--accent-ink)] border-0 cursor-pointer" data-act="sbLogin">Masuk</button>'
      +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--line-strong)] bg-transparent text-[var(--ink)] cursor-pointer" data-act="sbSignup">Daftar</button>'
      +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--line-strong)] bg-transparent text-[var(--ink)] cursor-pointer" data-act="sbMagic">Kirim Magic Link</button>'
      +'</div>';
  }
  if(typeof syncState!=='undefined'&&syncState.msg)h+='<p class="text-xs text-[var(--muted)] mt-2 mb-0">'+esc(syncState.msg)+'</p>';
  h+='</section>';

  h+='<section class="p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">'
    +'<div><h3 class="text-sm font-bold m-0">Backup &amp; Pulihkan Progres</h3><p class="text-xs text-[var(--muted)] mt-1 mb-0">Simpan kata hafalan, daftar Hafalan pribadi, dan pengaturan ke file JSON agar aman saat ganti browser atau perangkat.</p></div>'
    +'<div class="flex flex-wrap items-center gap-2 shrink-0">'
    +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--line-strong)] bg-transparent text-[var(--ink)] cursor-pointer hover:bg-[var(--accent-soft)]" data-act="expProg">Export JSON</button>'
    +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-[var(--accent-ink)] border-0 cursor-pointer hover:opacity-90" data-act="impProg">Import JSON</button>'
    +'<input type="file" id="impfile" accept=".json,application/json" class="hidden">'
    +'</div></section><p id="backup-msg" class="text-xs text-[var(--muted)] m-0 min-h-[1em]"></p>';

  h+='</div>';
  return h;
}

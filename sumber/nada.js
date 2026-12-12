function tonePath(t){
  if(!t.pts)return '<circle cx="60" cy="42" r="5" fill="var(--t0)"/><circle cx="76" cy="46" r="3" fill="var(--t0)" opacity=".6"/>';
  const p=t.pts.split(' ').pop().split(',');
  return '<polyline points="'+t.pts+'" fill="none" stroke="var(--t'+t.n+')" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="var(--t'+t.n+')"/>';
}
function nqNew(){const q=TQ[Math.floor(Math.random()*TQ.length)];nq.cur=q;nq.res=null}
function vNada(){
  let h='<section class="blk"><h2>Nada</h2><p class="lead">Mandarin punya empat nada dan satu nada netral. Satu suku kata yang sama bisa berubah arti total hanya karena nadanya berbeda.</p><div class="tones">';
  TONES.forEach(function(t){
    h+='<div class="tone"><svg viewBox="0 0 120 70" role="img" aria-label="Kontur '+t.nama+'"><g stroke="var(--grid)" stroke-width="1">'+[12,24,36,48,60].map(function(y){return '<line x1="4" x2="116" y1="'+y+'" y2="'+y+'"/>'}).join('')+'</g>'+tonePath(t)+'</svg>'
     +'<div><div class="big t'+t.n+'">'+t.nama+'</div><div class="muted">'+t.desk+'</div><div class="row" style="margin-top:6px"><span class="pinyin t'+t.n+'" style="font-size:1.2rem">'+t.ex[0]+'</span><span class="hz" style="font-size:1.4rem">'+t.ex[1]+'</span><span class="muted">'+t.ex[2]+'</span>'+spkBtn(t.ex[1])+'</div></div></div>';
  });
  h+='</div>';
  h+='<h2 style="margin-top:8px">Tebak nada</h2><p class="lead">Dengarkan satu suku kata, lalu pilih nadanya. Kualitas suara bergantung pada perangkatmu.</p>';
  if(!TTS){h+='<div class="empty">Perangkat atau browser ini tidak menyediakan suara. Latihan dengar tidak tersedia, tetapi kamu tetap bisa mempelajari kontur nada di atas.</div>'}
  else{
    if(!nq.cur)nqNew();
    h+='<div class="qbox">'+spkBtn(nq.cur[0],' style="width:64px;height:64px"')+'<p class="muted">Skor '+nq.score+' / '+nq.total+'</p></div><div class="opts" style="grid-template-columns:repeat(2,1fr)">';
    [1,2,3,4].forEach(function(n){
      let cls='';if(nq.res){if(n===nq.cur[1])cls=' ok';else if(n===nq.res.pick)cls=' no'}
      h+='<button class="opt'+cls+'" data-act="nqAns" data-v="'+n+'"'+(nq.res?' disabled':'')+'><span class="t'+n+'" style="font-weight:700">Nada '+n+'</span></button>';
    });
    h+='</div>';
    if(nq.res)h+='<div class="fb '+(nq.res.ok?'ok':'no')+'"><b>'+(nq.res.ok?'Benar':'Belum tepat')+'</b><span><span class="hz" style="font-size:1.3rem">'+nq.cur[0]+'</span> adalah nada '+nq.cur[1]+'.</span></div><div class="row"><button class="btn primary" data-act="nqNext">Berikutnya</button></div>';
    else h+='<div class="row"><button class="btn" data-act="nqRepeat">Putar lagi</button></div>';
  }
  h+='<h2 style="margin-top:8px">Perubahan nada</h2><div class="sandhi">'
   +'<div><b>Dua nada 3 berurutan</b><p class="muted">Yang pertama dibaca nada 2. 你好 ditulis <span class="pinyin"><span class="t3">nǐ</span> <span class="t3">hǎo</span></span>, dibaca <span class="pinyin"><span class="t2">ní</span> <span class="t3">hǎo</span></span>.</p></div>'
   +'<div><b>不 (bù)</b><p class="muted">Sebelum nada 4 berubah jadi <span class="pinyin t2">bú</span>: 不是 <span class="pinyin"><span class="t2">bú</span> <span class="t4">shì</span></span>, 不客气 <span class="pinyin"><span class="t2">bú</span> <span class="t4">kè</span> <span class="t0">qi</span></span>.</p></div>'
   +'<div><b>一 (yī)</b><p class="muted">Sebelum nada 4 jadi <span class="pinyin t2">yí</span> (一个 <span class="pinyin"><span class="t2">yí</span> <span class="t0">ge</span></span>). Sebelum nada 1, 2, atau 3 jadi <span class="pinyin t4">yì</span> (一天 <span class="pinyin"><span class="t4">yì</span> <span class="t1">tiān</span></span>).</p></div></div>'
   +'<p class="note">Pinyin di aplikasi ini sudah memakai perubahan 不 dan 一. Perubahan dua nada 3 tidak ditulis, sesuai kebiasaan umum.</p></section>';
  return h;
}



/* ---------- views ---------- */
const lvTitle=L=>L<=3?LV[L-1].judul:'Menuju Menengah';
const STD={1:'Daftar HSK 1 mengikuti standar baru (300 kata) dari ringkasan Outline Resmi Desember 2025 oleh GoEast Mandarin. Materimu yang berisi 150 kata setara standar lama (HSK 2.0). Cek kembali di chinesetest.cn sebelum ujian.',2:'Daftar HSK 2 mengikuti standar baru: 200 kata resmi di atas HSK 1 (kumulatif 500). Di sini tampil 200 entri, sama dengan daftar resmi: 过 (guò dan guo) dan 花 (menghabiskan dan bunga) dihitung sebagai dua entri masing-masing. Empat entri tambahan (2级-Extra) berupa pemakaian baru kata HSK 1 dan tidak dimasukkan.',3:'Daftar HSK 3 mengikuti standar baru: 500 kata resmi di atas HSK 2 (kumulatif 1.000). Di sini tampil 500 entri, sama dengan daftar resmi: 得 dé dan 得 děi dihitung sebagai dua entri. Tujuh entri tambahan (3级-Extra) berupa pemakaian baru kata level sebelumnya dan tidak dimasukkan.',4:'<b>Daftar HSK 4 berasal dari file daftar kata yang kamu kirim</b> (sumber: file gabungan HSK 3.0 Level 4). Di sini tampil 1584 entri. 12 kata yang muncul dua kali digabung, dan beberapa entri yang bukan kata dilewati. 217 dari entri ini juga ada di HSK 1–3, jadi sekitar 1367 di antaranya kata baru di level ini. Jumlah itu lebih banyak dari sekitar 1.000 kata baru pada standar HSK 4, jadi sebagian entri kemungkinan berasal dari level di atasnya atau tambahan dari sumber file, bukan dari daftar resmi. Arti dan contoh kalimat sebagian besar saya tulis sendiri dan daftarnya belum saya cocokkan dengan Outline resmi, jadi cek kembali di chinesetest.cn sebelum ujian. Pinyin yang keliru di file saya betulkan, dan arti yang salah (misalnya 兴奋, 辛苦, dan 陪) juga saya perbaiki.'};
function subtabs(L,cur){
  return '<nav class="subtabs" aria-label="Bagian HSK '+L+'">'+[['','Paket belajar','paket'],['-daftar','Daftar kata','daftar'],['-pola','Pola kalimat','pola']].map(t=>'<a href="#hsk'+L+t[0]+'"'+(cur===t[2]?' aria-current="page"':'')+'>'+t[1]+'</a>').join('')+'</nav>';
}
function vBeranda(){
  let h='<section class="pagehead"><h1 class="hz" style="font-size:clamp(2rem,7vw,2.8rem)">汉语 HSK 1–4</h1><p class="lead">Belajar Mandarin bertahap. Mulai dari pengenalan nada dan pinyin, lalu masuk ke tiap level. Setiap level dipecah menjadi paket kecil yang bisa kamu atur ukurannya.</p></section><div class="hub">';
  h+='<a class="hubc" href="#pengenalan"><span class="g">始</span><div><h3>Pengenalan</h3><p>Cara belajar, nada, pinyin, dan dasar menulis Hanzi.</p></div></a>';
  h+='<a class="hubc" href="#hafalan"><span class="g">记</span><div><h3>Hafalan</h3><p>Kata hafalanmu sendiri: tambah, latihan menulis, dan flashcard.</p><p>'+mine.length+' kata</p></div></a>';
  [1,2,3,4].forEach(L=>{const t=LVD[L].words.length,k=knownCount(L);h+='<a class="hubc" href="#hsk'+L+'"><span class="g">'+['一','二','三','四'][L-1]+'</span><div><h3>HSK '+L+'</h3><p>'+lvTitle(L)+'</p><p>'+k+' / '+t+' kata hafal · '+Math.ceil(t/size)+' paket</p></div></a>'});
  return h+'</div><p class="banner"><b>Soal standar.</b> HSK sedang berganti dari standar lama (150 / 300 / 600 kata) ke standar baru (300 / 500 / 1.000 kata kumulatif untuk level 1 sampai 3). HSK 1 sampai 3 di sini memakai daftar baru dari ringkasan Outline Resmi Desember 2025. HSK 4 memakai 2.084 entri dari daftar kata inti dan tambahan resmi.</p>'
    +'<section class="mt-5 p-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">'
    +'<div><h3 class="text-sm font-bold m-0">Backup &amp; Pulihkan Progres</h3><p class="text-xs text-[var(--muted)] mt-1 mb-0">Simpan kata hafalan, daftar Hafalan pribadi, dan pengaturan ke file JSON agar aman saat ganti browser atau perangkat.</p></div>'
    +'<div class="flex flex-wrap items-center gap-2 shrink-0">'
    +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold border border-[var(--line-strong)] bg-transparent text-[var(--ink)] cursor-pointer hover:bg-[var(--accent-soft)]" data-act="expProg">Export JSON</button>'
    +'<button type="button" class="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--accent)] text-[var(--accent-ink)] border-0 cursor-pointer hover:opacity-90" data-act="impProg">Import JSON</button>'
    +'<input type="file" id="impfile" accept=".json,application/json" class="hidden">'
    +'</div></section><p id="backup-msg" class="text-xs text-[var(--muted)] mt-2 min-h-[1em]"></p>';
}
function vCara(){
  let h='<section class="pagehead"><div class="crumb"><span>Pengenalan</span></div><h2>Cara belajar</h2><p class="lead">Urutan yang disarankan, lalu gambaran tiga level.</p></section>';
  h+='<ol class="steps"><li><span><b>Nada dan pinyin dulu.</b> Buka dua tab di sebelah kanan sampai kamu bisa membedakan mā, má, mǎ, mà.</span></li><li><span><b>Satu paket per hari.</b> Kenalan, dengar, tulis, lihat pemakaian, lalu latihan.</span></li><li><span><b>Ulangi yang belum hafal.</b> Kata yang salah di latihan otomatis ditandai belum hafal.</span></li><li><span><b>Pakai pola kalimat.</b> Setelah satu topik, buka tab Pola kalimat di levelnya.</span></li></ol>';
  h+='<h3>Tiga level</h3><div class="levels">'+LV.map(L=>'<article class="lvl"><div class="lvl-head"><div class="lvl-n" aria-hidden="true">'+['一','二','三'][L.n-1]+'</div><div style="min-width:0"><h3>HSK '+L.n+' · '+L.judul+'</h3><p class="muted">'+L.intro+'</p></div></div><div class="cols"><div><h3 class="sm">Struktur kalimat</h3><ul>'+L.kalimat.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div><div><h3 class="sm">Topik percakapan</h3><ul>'+L.topik.map(x=>'<li>'+esc(x)+'</li>').join('')+'</ul></div></div><div class="row"><a class="btn primary" href="#hsk'+L.n+'">Buka HSK '+L.n+'</a></div></article>').join('')+'</div>';
  h+='<h3>Rekap jumlah kata</h3><div class="tbl"><table><thead><tr><th>Parameter</th><th>HSK 1</th><th>HSK 2</th><th>HSK 3</th></tr></thead><tbody><tr><td>Standar lama (materimu)</td><td>150 kata</td><td>300 kata</td><td>600 kata</td></tr><tr><td>Standar baru 2026</td><td>300 kata</td><td>500 kata</td><td>1.000 kata</td></tr><tr><td>Fokus</td><td>Survival</td><td>Rutinitas &amp; sosial</td><td>Mandiri &amp; opini</td></tr></tbody></table></div>';
  h+='<p class="note">Angka standar baru berasal dari ringkasan pihak ketiga (That\'s Mandarin, HSKLord, GoEast Mandarin). Sumber-sumber itu juga tidak sepakat soal tanggal peralihan ujian, jadi cek jadwalnya di situs resmi chinesetest.cn.</p>';
  return h;
}
function vPinyin(){
  const tile=a=>'<div class="itile"><span class="a">'+a[0]+'</span><span class="hz">'+hzTone(a[1],a[2])+'</span><span class="pinyin">'+py(a[2])+'</span><small>'+esc(a[3])+'</small>'+spkBtn(a[1],' style="width:32px;height:32px"')+'</div>';
  return '<section class="pagehead"><div class="crumb"><span>Pengenalan</span></div><h2>Pinyin</h2><p class="lead">Pinyin adalah tulisan latin untuk bunyi Mandarin. Ketuk speaker untuk mendengar contoh kata. Padanan bunyi di bawah hanya perkiraan, jadi andalkan telinga.</p></section><h3>Inisial (konsonan awal)</h3><div class="itiles" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">'+INIT.map(tile).join('')+'</div><h3>Final (bunyi akhir)</h3><div class="itiles" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">'+FIN.map(tile).join('')+'</div><p class="note">Pasangan yang paling sering tertukar: b/p, d/t, g/k (tanpa vs dengan hembusan), j/q/x (lidah rata) dan zh/ch/sh (lidah melengkung).</p>';
}
function vTulisIntro(){
  if(!pad.list.length||pad.src!=='basic'){pad.list=BASIC;pad.i=0;pad.strokes=[];pad.src='basic'}
  return '<section class="pagehead"><div class="crumb"><span>Pengenalan</span></div><h2>Dasar menulis Hanzi</h2><p class="lead">Hanzi dibangun dari beberapa goresan dasar. Kenali bentuknya, pelajari aturan urutannya, lalu coba menulis.</p></section><h3>Goresan dasar</h3><div class="strokes">'+STK.map(s=>'<div class="stroke"><div class="field"><div class="hz">'+s[2]+'</div></div><div><b>'+s[0]+' <span class="pinyin">'+esc(s[1])+'</span></b><span class="muted">'+s[3]+'</span></div></div>').join('')+'</div><h3>Aturan urutan</h3><ol class="rules"><li>Atas lebih dulu, lalu bawah (三).</li><li>Kiri lebih dulu, lalu kanan (们).</li><li>Mendatar sebelum menurun saat berpotongan (十).</li><li>Miring kiri sebelum miring kanan (人).</li><li>Tengah sebelum sisi yang simetris (小).</li><li>Luar sebelum dalam (月).</li><li>Penutup kotak ditulis terakhir (国).</li></ol><h3>Coba menulis</h3>'+padHtml();
}
function vLevel(r){
  const L=r.L,D=LVD[L],P=pkgs(L),tot=D.words.length,kn=knownCount(L);
  let h='<section class="pagehead"><div class="crumb"><a href="#beranda">Beranda</a><span>/</span><span>HSK '+L+'</span></div><h2>HSK '+L+' · '+lvTitle(L)+'</h2><div class="facts">'+(D.own?'<span>Kata inti dari daftarmu <b>'+tot+'</b></span><span>Standar baru HSK 4 sekitar <b>1.000</b> kata baru, kumulatif <b>'+D.cum.toLocaleString('id-ID')+'</b></span>':'<span>Kata baru di level ini <b>'+tot+'</b> dari <b>'+D.target.toLocaleString('id-ID')+'</b> pada daftar resmi</span><span>Kumulatif standar baru <b>'+D.cum.toLocaleString('id-ID')+'</b></span>')+'<span>Hafal <b>'+kn+'</b></span><span>Paket <b>'+P.length+'</b></span></div><div class="meter"><i style="width:'+Math.round(kn/tot*100)+'%"></i></div></section>';
  h+='<p class="banner">'+STD[L]+'</p>'+subtabs(L,r.sub);
  if(r.sub==='paket'){
    h+='<div class="row split"><span class="muted">Kata per paket</span>'+chips(size,'size',[[4,'4'],[6,'6'],[8,'8'],[10,'10'],[12,'12']])+'</div><div class="pkgs">';
    P.forEach(p=>{const k=p.words.filter(w=>known.has(w.k)).length;h+='<a class="pkg'+(k===p.words.length?' done':'')+'" href="#hsk'+L+'-p'+p.n+'"><div class="pn"><span>Paket '+p.n+'</span><span class="muted" style="font-weight:400;font-size:.85rem">'+k+'/'+p.words.length+'</span></div><div class="muted" style="font-size:.88rem">'+esc(p.topic)+'</div><div class="prev">'+p.words.slice(0,5).map(w=>'<span>'+esc(w.hz)+'</span>').join('')+(p.words.length>5?'<span class="muted">…</span>':'')+'</div><div class="meter"><i style="width:'+Math.round(k/p.words.length*100)+'%"></i></div></a>'});
    h+='</div>';
  }else if(r.sub==='daftar'){
    const tps=TORD.filter(t=>D.words.some(w=>w.tp===t));
    h+='<input id="sear" class="sear" type="search" placeholder="Cari hanzi, pinyin, atau arti" value="'+esc(dl.q)+'" aria-label="Cari kata">'+(tps.length>1?'<div class="chips"><button class="chip'+(dl.tp===''?' on':'')+'" data-act="dlTp" data-v="">Semua</button>'+tps.map(t=>'<button class="chip'+(dl.tp===t?' on':'')+'" data-act="dlTp" data-v="'+t+'">'+TOPIC[t]+'</button>').join('')+'</div>':'')+'<div id="dlist" class="wlist2">'+dlistHtml(L)+'</div>';
  }else{
    h+=patHtml(L);
  }
  return h;
}
function dlistHtml(L){
  const q=dl.q.trim().toLowerCase();
  const ws=LVD[L].words.filter(w=>(!dl.tp||w.tp===dl.tp)&&(!q||w.hz.indexOf(q)>=0||w.py.toLowerCase().replace(/ /g,'').indexOf(q.replace(/ /g,''))>=0||w.id.toLowerCase().indexOf(q)>=0));
  if(!ws.length)return '<div class="empty">Tidak ada kata yang cocok.</div>';
  return '<p class="note">'+ws.length+' kata</p>'+ws.map(w=>{const e=findEx(w);return '<details class="drow"><summary><span class="hz">'+hzTone(w.hz,w.py)+'</span><span><b class="pinyin">'+py(w.py)+'</b><br><span class="muted">'+esc(w.id)+'</span></span><span class="kdot'+(known.has(w.k)?' on':'')+'" title="'+(known.has(w.k)?'Hafal':'Belum hafal')+'"></span></summary><div class="ex2"><div class="meta">'+(w.pos?'<span class="pos">'+esc(w.pos)+'</span>':'')+'<span class="pos">'+TOPIC[w.tp]+'</span>'+spkBtn(w.hz,' style="width:32px;height:32px"')+'</div>'+(e?'<div class="hz" style="font-size:1.25rem">'+hzTone(e[0],e[1],w.hz)+'</div><div class="pinyin">'+py(e[1])+'</div><div class="muted">'+esc(e[2])+'</div>':'<div class="muted">Contoh kalimat belum tersedia.</div>')+'</div></details>'}).join('');
}
function patHtml(L){
  const list=PAT.filter(p=>p.lv===L);
  if(!list.length)return '<div class="empty">Pola kalimat untuk HSK '+L+' belum tersedia.</div>';
  return '<div class="wlist2">'+list.map((p,k)=>'<details class="pat"'+(k===0?' open':'')+'><summary><span class="lvtag">HSK '+p.lv+'</span><span>'+esc(p.judul)+'</span></summary><div class="body"><div class="formula">'+esc(p.rumus)+'</div><p>'+esc(p.info)+'</p>'+p.ex.map(e=>'<div class="ex"><div class="txt"><div class="hz">'+hzTone(e[0],e[1])+'</div><div class="pinyin">'+py(e[1])+'</div><div class="muted">'+esc(e[2])+'</div></div>'+spkBtn(e[0])+'</div>').join('')+'</div></details>').join('')+'</div>';
}
function wordRow(w){
  return '<div class="wrow"><div class="field tile"><div class="hz'+hzc(w.hz)+'">'+hzTone(w.hz,w.py)+'</div></div><div style="min-width:0"><div class="pinyin">'+py(w.py)+'</div><div class="meta"><span>'+esc(w.id)+'</span>'+(w.pos?'<span class="pos">'+esc(w.pos)+'</span>':'')+'<span>'+toneChips(w.py)+'</span></div></div>'+spkBtn(w.hz)+'</div>';
}
function vPkg(r){
  const L=r.L,P=pkgs(L),pk=P[r.n-1];
  if(!pk)return '<div class="empty">Paket tidak ditemukan. <a href="#hsk'+L+'">Kembali ke daftar paket</a>.</div>';
  const key=L+'-'+r.n+'-'+size;if(ps.key!==key){ps.key=key;ps.step=0}
  let h='<section class="pagehead"><div class="crumb"><a href="#hsk'+L+'">HSK '+L+'</a><span>/</span><span>Paket '+pk.n+' dari '+P.length+'</span></div><h2>Paket '+pk.n+' · '+esc(pk.topic)+'</h2><p class="muted">'+pk.words.length+' kata</p></section><div class="steps5" role="group" aria-label="Langkah">'+STEPS.map((s,i)=>'<button class="'+(i===ps.step?'on':'')+'" data-act="step" data-v="'+i+'"><i>'+(i+1)+'</i>'+s+'</button>').join('')+'</div>';
  const st=ps.step;
  if(st===0){
    h+='<p class="lead">Perhatikan bentuk, bunyi, dan nada. Warna pinyin menunjukkan nada: merah nada 1, kuning nada 2, hijau nada 3, biru nada 4.</p><div class="wlist2">'+pk.words.map(wordRow).join('')+'</div>';
  }else if(st===1){
    h+='<p class="lead">Dengarkan, lalu ucapkan keras-keras sebanyak tiga kali. Ulangi kalimat contohnya juga.</p>'+(TTS?'<div class="row"><button class="btn primary" data-act="playpk">Putar semua kata</button></div>':'<div class="empty">Browser ini tidak menyediakan suara. Pakai pinyin dan baca sendiri.</div>')+'<div class="wlist2">'+pk.words.map(w=>{const e=findEx(w);return '<div class="wrow"><div class="field tile"><div class="hz'+hzc(w.hz)+'">'+hzTone(w.hz,w.py)+'</div></div><div style="min-width:0"><div class="pinyin">'+py(w.py)+'</div>'+(e?'<div class="muted">'+hzTone(e[0],e[1])+'</div>':'')+'</div><div class="row">'+spkBtn(w.hz)+(e?spkBtn(e[0],' style="background:var(--accent-soft)"'):'')+'</div></div>'}).join('')+'</div>';
  }else if(st===2){
    const cs=chars(pk.words);
    if(pad.src!==key){pad.list=cs;pad.i=0;pad.strokes=[];pad.src=key}
    h+='<p class="lead">Tulis di atas bayangan, goresan demi goresan, dengan jari atau stylus. Matikan bayangan untuk menguji ingatanmu. Urutan goresan ada di Pengenalan, tab Tulis Hanzi.</p>'+(cs.length?padHtml():'<div class="empty">Tidak ada karakter.</div>');
  }else if(st===3){
    h+='<p class="lead">Lihat kata dalam kalimat. Bagian yang disorot adalah kata di paket ini.</p><div class="wlist2">'+pk.words.map(w=>{const e=findEx(w);return '<div class="use"><div class="head"><span class="hz">'+hzTone(w.hz,w.py)+'</span><span class="pinyin">'+py(w.py)+'</span><span class="muted">'+esc(w.id)+'</span></div>'+(e?'<div class="ex" style="border:0;padding:0"><div class="txt"><div class="hz" style="font-size:1.35rem">'+hzTone(e[0],e[1],w.hz)+'</div><div class="pinyin">'+py(e[1])+'</div><div class="muted">'+esc(e[2])+'</div></div>'+spkBtn(e[0])+'</div>':'<div class="muted">Contoh kalimat belum tersedia.</div>')+'</div>'}).join('')+'</div><p class="note">Pola kalimat lengkap ada di <a href="#hsk'+L+'-pola">tab Pola kalimat HSK '+L+'</a>.</p>';
  }else{
    if(mq.key!==key)mqStart(L,pk);
    h+=vMq(L,pk,P.length);
  }
  const prev=st>0?'<button class="btn" data-act="step" data-v="'+(st-1)+'">Sebelumnya</button>':'<span></span>';
  const next=st<4?'<button class="btn primary" data-act="step" data-v="'+(st+1)+'">Lanjut: '+STEPS[st+1]+'</button>':'';
  return h+'<div class="nav3" style="margin-top:6px">'+prev+next+'</div>';
}
function vMq(L,pk,total){
  if(mq.done){
    const pct=Math.round(mq.score/mq.qs.length*100);
    return '<div class="qbox"><div class="score">'+mq.score+' / '+mq.qs.length+'</div><p class="muted">'+pct+'% benar. Kata yang benar ditandai hafal.</p></div>'+(mq.wrong.length?'<h3>Perlu diulang</h3><div class="wlist2">'+mq.wrong.map(wordRow).join('')+'</div>':'')+'<div class="row"><button class="btn primary" data-act="mqRestart">Ulangi latihan</button>'+(pk.n<total?'<a class="btn" href="#hsk'+L+'-p'+(pk.n+1)+'">Paket berikutnya</a>':'<a class="btn" href="#hsk'+L+'">Semua paket</a>')+'</div>';
  }
  const q=mq.qs[mq.idx],w=q.w,hzq=q.type==='id-hz';
  let h='<div><div class="meter-l"><span>Soal '+(mq.idx+1)+' dari '+mq.qs.length+'</span><span>Benar '+mq.score+'</span></div><div class="meter"><i style="width:'+Math.round(mq.idx/mq.qs.length*100)+'%"></i></div></div><div class="qbox">'+(hzq?'<div class="qid">'+esc(w.id)+'</div><p class="muted">Pilih Hanzi yang tepat</p>':'<div class="qhz">'+esc(w.hz)+'</div><p class="muted">Apa artinya?</p>')+'</div><div class="opts">';
  q.opts.forEach((o,k)=>{let c='';if(mq.ans!==null){if(o.hz===w.hz)c=' ok';else if(k===mq.ans)c=' no'}h+='<button class="opt'+(hzq?' hzopt':'')+c+'" data-act="mqAns" data-v="'+k+'"'+(mq.ans!==null?' disabled':'')+'>'+esc(hzq?o.hz:o.id)+'</button>'});
  h+='</div>';
  if(mq.ans!==null){const ok=q.opts[mq.ans].hz===w.hz;h+='<div class="fb '+(ok?'ok':'no')+'"><b>'+(ok?'Benar':'Belum tepat')+'</b><span><span class="hz" style="font-size:1.3rem">'+hzTone(w.hz,w.py)+'</span> · <span class="pinyin">'+py(w.py)+'</span> · '+esc(w.id)+'</span></div><div class="row"><button class="btn primary" data-act="mqNext">'+(mq.idx+1<mq.qs.length?'Soal berikutnya':'Lihat hasil')+'</button>'+spkBtn(w.hz)+'</div>'}
  return h;
}


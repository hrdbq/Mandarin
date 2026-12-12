/* ---------- static content ---------- */
const INIT=[['b','爸','bà','p tanpa hembusan, seperti p pada "spa"'],['p','朋','péng','p dengan hembusan napas kuat'],['m','妈','mā','seperti m'],['f','飞','fēi','seperti f'],['d','大','dà','t tanpa hembusan'],['t','他','tā','t dengan hembusan'],['n','你','nǐ','seperti n'],['l','来','lái','seperti l'],['g','个','gè','k tanpa hembusan'],['k','看','kàn','k dengan hembusan'],['h','好','hǎo','h kasar dari tenggorokan'],['j','家','jiā','mirip "dy" lembut, lidah rata'],['q','去','qù','mirip "ch" lembut dengan hembusan'],['x','学','xué','mirip "sy" lembut'],['zh','中','zhōng','"j" dengan ujung lidah melengkung ke belakang'],['ch','吃','chī','"c" dengan lidah melengkung dan hembusan'],['sh','是','shì','"sy" dengan lidah melengkung'],['r','热','rè','antara r dan "zh", lidah melengkung'],['z','在','zài','"ts" tanpa hembusan'],['c','菜','cài','"ts" dengan hembusan'],['s','三','sān','seperti s']];
const FIN=[['a','妈','mā','seperti a'],['o','我','wǒ','bunyi "uo"'],['e','喝','hē','mirip "uh", mulut tidak bulat'],['i','你','nǐ','seperti i'],['u','书','shū','seperti u'],['ü','去','qù','bibir bulat, bunyikan "i"'],['ai','来','lái','seperti "ai"'],['ei','谁','shéi','seperti "ei"'],['ao','好','hǎo','seperti "au"'],['ou','都','dōu','seperti "ou"'],['an','看','kàn','seperti "an"'],['en','们','men','seperti "en" (e pendek)'],['ang','上','shàng','seperti "ang"'],['eng','朋','péng','seperti "eng" (e pendek)'],['ong','中','zhōng','seperti "ung"']];
const STK=[['横','héng','一','garis datar, kiri ke kanan'],['竖','shù','丨','garis tegak, atas ke bawah'],['撇','piě','丿','miring ke kiri bawah'],['捺','nà','乀','miring ke kanan bawah'],['点','diǎn','丶','titik pendek'],['折','zhé','乛','garis patah'],['钩','gōu','亅','tegak dengan kait']];
const BASIC=[['一','yī','satu'],['二','èr','dua'],['三','sān','tiga'],['十','shí','sepuluh'],['人','rén','orang'],['大','dà','besar'],['小','xiǎo','kecil'],['八','bā','delapan'],['口','kǒu','mulut'],['日','rì','hari, matahari'],['月','yuè','bulan'],['中','zhōng','tengah']].map(a=>({c:a[0],py:a[1],id:a[2]}));
const nq={cur:null,res:null,score:0,total:0};
const dl={q:'',tp:''};
const ps={key:'',step:0};
const STEPS=['Kenalan','Dengar','Tulis','Pakai','Latihan'];
const hzc=h=>Array.from(h).length>2?' s':'';
const toneChips=p=>p.split(' ').map(s=>{const t=toneOf(s);return '<span class="tchip t'+t+'" title="Nada '+(t||'netral')+'">'+(t||'·')+'</span>'}).join('');

/* ---------- reused (nada) ---------- */
%%NADA%%

/* ---------- views ---------- */
const STD='Daftar HSK 1 mengikuti standar baru (300 kata) dari ringkasan Outline Resmi Desember 2025 oleh GoEast Mandarin. Materimu yang berisi 150 kata setara standar lama (HSK 2.0). Cek kembali di chinesetest.cn sebelum ujian.';
function subtabs(L,cur){
  return '<nav class="subtabs" aria-label="Bagian HSK '+L+'">'+[['','Paket belajar','paket'],['-daftar','Daftar kata','daftar'],['-pola','Pola kalimat','pola']].map(t=>'<a href="#hsk'+L+t[0]+'"'+(cur===t[2]?' aria-current="page"':'')+'>'+t[1]+'</a>').join('')+'</nav>';
}
function vBeranda(){
  let h='<section class="pagehead"><h1 class="hz" style="font-size:clamp(2rem,7vw,2.8rem)">汉语 HSK 1–3</h1><p class="lead">Belajar Mandarin bertahap. Mulai dari pengenalan nada dan pinyin, lalu masuk ke tiap level. Setiap level dipecah menjadi paket kecil yang bisa kamu atur ukurannya.</p></section><div class="hub">';
  h+='<a class="hubc" href="#pengenalan"><span class="g">始</span><div><h3>Pengenalan</h3><p>Cara belajar, nada, pinyin, dan dasar menulis Hanzi.</p></div></a>';
  [1,2,3].forEach(L=>{const t=LVD[L].words.length,k=knownCount(L);h+='<a class="hubc" href="#hsk'+L+'"><span class="g">'+['一','二','三'][L-1]+'</span><div><h3>HSK '+L+'</h3><p>'+LV[L-1].judul+'</p><p>'+k+' / '+t+' kata hafal · '+Math.ceil(t/size)+' paket</p></div></a>'});
  return h+'</div><p class="banner"><b>Soal standar.</b> HSK sedang berganti dari standar lama (150 / 300 / 600 kata) ke standar baru (300 / 500 / 1.000 kata kumulatif untuk level 1 sampai 3). HSK 1 di sini sudah memakai daftar baru. HSK 2 dan 3 masih berisi kata pilihan sampai daftar resminya dimuat.</p>';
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
  const tile=a=>'<div class="itile"><span class="a">'+a[0]+'</span><span class="hz">'+a[1]+'</span><span class="pinyin">'+py(a[2])+'</span><small>'+esc(a[3])+'</small>'+spkBtn(a[1],' style="width:32px;height:32px"')+'</div>';
  return '<section class="pagehead"><div class="crumb"><span>Pengenalan</span></div><h2>Pinyin</h2><p class="lead">Pinyin adalah tulisan latin untuk bunyi Mandarin. Ketuk speaker untuk mendengar contoh kata. Padanan bunyi di bawah hanya perkiraan, jadi andalkan telinga.</p></section><h3>Inisial (konsonan awal)</h3><div class="itiles" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">'+INIT.map(tile).join('')+'</div><h3>Final (bunyi akhir)</h3><div class="itiles" style="grid-template-columns:repeat(auto-fill,minmax(150px,1fr))">'+FIN.map(tile).join('')+'</div><p class="note">Pasangan yang paling sering tertukar: b/p, d/t, g/k (tanpa vs dengan hembusan), j/q/x (lidah rata) dan zh/ch/sh (lidah melengkung).</p>';
}
function vTulisIntro(){
  if(!pad.list.length||pad.src!=='basic'){pad.list=BASIC;pad.i=0;pad.strokes=[];pad.src='basic'}
  return '<section class="pagehead"><div class="crumb"><span>Pengenalan</span></div><h2>Dasar menulis Hanzi</h2><p class="lead">Hanzi dibangun dari beberapa goresan dasar. Kenali bentuknya, pelajari aturan urutannya, lalu coba menulis.</p></section><h3>Goresan dasar</h3><div class="strokes">'+STK.map(s=>'<div class="stroke"><div class="field"><div class="hz">'+s[2]+'</div></div><div><b>'+s[0]+' <span class="pinyin">'+esc(s[1])+'</span></b><span class="muted">'+s[3]+'</span></div></div>').join('')+'</div><h3>Aturan urutan</h3><ol class="rules"><li>Atas lebih dulu, lalu bawah (三).</li><li>Kiri lebih dulu, lalu kanan (们).</li><li>Mendatar sebelum menurun saat berpotongan (十).</li><li>Miring kiri sebelum miring kanan (人).</li><li>Tengah sebelum sisi yang simetris (小).</li><li>Luar sebelum dalam (月).</li><li>Penutup kotak ditulis terakhir (国).</li></ol><h3>Coba menulis</h3>'+padHtml();
}
function vLevel(r){
  const L=r.L,D=LVD[L],P=pkgs(L),tot=D.words.length,kn=knownCount(L);
  let h='<section class="pagehead"><div class="crumb"><a href="#beranda">Beranda</a><span>/</span><span>HSK '+L+'</span></div><h2>HSK '+L+' · '+LV[L-1].judul+'</h2><div class="facts"><span>Kata di aplikasi <b>'+tot+'</b> dari target <b>'+D.target.toLocaleString('id-ID')+'</b></span><span>Hafal <b>'+kn+'</b></span><span>Paket <b>'+P.length+'</b></span></div><div class="meter"><i style="width:'+Math.round(kn/tot*100)+'%"></i></div></section>';
  h+='<p class="banner">'+(D.full?STD:'<b>Daftar resmi HSK '+L+' belum dimuat.</b> Yang tersedia baru '+tot+' kata pilihan dari target '+D.target.toLocaleString('id-ID')+'. Paket, latihan, dan menulis tetap bisa dipakai untuk kata-kata ini.')+'</p>'+subtabs(L,r.sub);
  if(r.sub==='paket'){
    h+='<div class="row split"><span class="muted">Kata per paket</span>'+chips(size,'size',[[4,'4'],[6,'6'],[8,'8'],[10,'10'],[12,'12']])+'</div><div class="pkgs">';
    P.forEach(p=>{const k=p.words.filter(w=>known.has(w.hz)).length;h+='<a class="pkg'+(k===p.words.length?' done':'')+'" href="#hsk'+L+'-p'+p.n+'"><div class="pn"><span>Paket '+p.n+'</span><span class="muted" style="font-weight:400;font-size:.85rem">'+k+'/'+p.words.length+'</span></div><div class="muted" style="font-size:.88rem">'+esc(p.topic)+'</div><div class="prev">'+p.words.slice(0,5).map(w=>'<span>'+esc(w.hz)+'</span>').join('')+(p.words.length>5?'<span class="muted">…</span>':'')+'</div><div class="meter"><i style="width:'+Math.round(k/p.words.length*100)+'%"></i></div></a>'});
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
  return '<p class="note">'+ws.length+' kata</p>'+ws.map(w=>{const e=findEx(w);return '<details class="drow"><summary><span class="hz">'+esc(w.hz)+'</span><span><b class="pinyin">'+py(w.py)+'</b><br><span class="muted">'+esc(w.id)+'</span></span><span class="kdot'+(known.has(w.hz)?' on':'')+'" title="'+(known.has(w.hz)?'Hafal':'Belum hafal')+'"></span></summary><div class="ex2"><div class="meta">'+(w.pos?'<span class="pos">'+esc(w.pos)+'</span>':'')+'<span class="pos">'+TOPIC[w.tp]+'</span>'+spkBtn(w.hz,' style="width:32px;height:32px"')+'</div>'+(e?'<div class="hz" style="font-size:1.25rem">'+hlEx(e[0],w.hz)+'</div><div class="pinyin">'+py(e[1])+'</div><div class="muted">'+esc(e[2])+'</div>':'<div class="muted">Contoh kalimat belum tersedia.</div>')+'</div></details>'}).join('');
}
function patHtml(L){
  const list=PAT.filter(p=>p.lv===L);
  return '<div class="wlist2">'+list.map((p,k)=>'<details class="pat"'+(k===0?' open':'')+'><summary><span class="lvtag">HSK '+p.lv+'</span><span>'+esc(p.judul)+'</span></summary><div class="body"><div class="formula">'+esc(p.rumus)+'</div><p>'+esc(p.info)+'</p>'+p.ex.map(e=>'<div class="ex"><div class="txt"><div class="hz">'+esc(e[0])+'</div><div class="pinyin">'+py(e[1])+'</div><div class="muted">'+esc(e[2])+'</div></div>'+spkBtn(e[0])+'</div>').join('')+'</div></details>').join('')+'</div>';
}
function wordRow(w){
  return '<div class="wrow"><div class="field tile"><div class="hz'+hzc(w.hz)+'">'+esc(w.hz)+'</div></div><div style="min-width:0"><div class="pinyin">'+py(w.py)+'</div><div class="meta"><span>'+esc(w.id)+'</span>'+(w.pos?'<span class="pos">'+esc(w.pos)+'</span>':'')+'<span>'+toneChips(w.py)+'</span></div></div>'+spkBtn(w.hz)+'</div>';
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
    h+='<p class="lead">Dengarkan, lalu ucapkan keras-keras sebanyak tiga kali. Ulangi kalimat contohnya juga.</p>'+(TTS?'<div class="row"><button class="btn primary" data-act="playpk">Putar semua kata</button></div>':'<div class="empty">Browser ini tidak menyediakan suara. Pakai pinyin dan baca sendiri.</div>')+'<div class="wlist2">'+pk.words.map(w=>{const e=findEx(w);return '<div class="wrow"><div class="field tile"><div class="hz'+hzc(w.hz)+'">'+esc(w.hz)+'</div></div><div style="min-width:0"><div class="pinyin">'+py(w.py)+'</div>'+(e?'<div class="muted">'+esc(e[0])+'</div>':'')+'</div><div class="row">'+spkBtn(w.hz)+(e?spkBtn(e[0],' style="background:var(--accent-soft)"'):'')+'</div></div>'}).join('')+'</div>';
  }else if(st===2){
    const cs=chars(pk.words);
    if(pad.src!==key){pad.list=cs;pad.i=0;pad.strokes=[];pad.src=key}
    h+='<p class="lead">Tulis di atas bayangan, goresan demi goresan, dengan jari atau stylus. Matikan bayangan untuk menguji ingatanmu. Urutan goresan ada di Pengenalan, tab Tulis Hanzi.</p>'+(cs.length?padHtml():'<div class="empty">Tidak ada karakter.</div>');
  }else if(st===3){
    h+='<p class="lead">Lihat kata dalam kalimat. Bagian yang disorot adalah kata di paket ini.</p><div class="wlist2">'+pk.words.map(w=>{const e=findEx(w);return '<div class="use"><div class="head"><span class="hz">'+esc(w.hz)+'</span><span class="pinyin">'+py(w.py)+'</span><span class="muted">'+esc(w.id)+'</span></div>'+(e?'<div class="ex" style="border:0;padding:0"><div class="txt"><div class="hz" style="font-size:1.35rem">'+hlEx(e[0],w.hz)+'</div><div class="pinyin">'+py(e[1])+'</div><div class="muted">'+esc(e[2])+'</div></div>'+spkBtn(e[0])+'</div>':'<div class="muted">Contoh kalimat belum tersedia.</div>')+'</div>'}).join('')+'</div><p class="note">Pola kalimat lengkap ada di <a href="#hsk'+L+'-pola">tab Pola kalimat HSK '+L+'</a>.</p>';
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
  if(mq.ans!==null){const ok=q.opts[mq.ans].hz===w.hz;h+='<div class="fb '+(ok?'ok':'no')+'"><b>'+(ok?'Benar':'Belum tepat')+'</b><span><span class="hz" style="font-size:1.3rem">'+esc(w.hz)+'</span> · <span class="pinyin">'+py(w.py)+'</span> · '+esc(w.id)+'</span></div><div class="row"><button class="btn primary" data-act="mqNext">'+(mq.idx+1<mq.qs.length?'Soal berikutnya':'Lihat hasil')+'</button>'+spkBtn(w.hz)+'</div>'}
  return h;
}

/* ---------- router ---------- */
function parse(){
  const h=(location.hash||'').replace('#','');let m;
  if((m=h.match(/^hsk([123])(?:-(daftar|pola|p(\d+)))?$/)))return {g:'hsk'+m[1],L:+m[1],sub:m[2]?(m[3]?'pkg':m[2]):'paket',n:m[3]?+m[3]:0};
  if((m=h.match(/^pengenalan(?:-(nada|pinyin|tulis))?$/)))return {g:'pengenalan',sub:m[1]||'cara'};
  return {g:'beranda'};
}
function pengTabs(cur){return '<nav class="subtabs" aria-label="Pengenalan">'+[['','Cara belajar','cara'],['-nada','Nada','nada'],['-pinyin','Pinyin','pinyin'],['-tulis','Tulis Hanzi','tulis']].map(t=>'<a href="#pengenalan'+t[0]+'"'+(cur===t[2]?' aria-current="page"':'')+'>'+t[1]+'</a>').join('')+'</nav>'}
function render(){
  const r=parse();let h;
  if(r.g==='beranda')h=vBeranda();
  else if(r.g==='pengenalan'){h=pengTabs(r.sub)+({cara:vCara,nada:vNada,pinyin:vPinyin,tulis:vTulisIntro}[r.sub])()}
  else h=r.sub==='pkg'?vPkg(r):vLevel(r);
  $('#view').innerHTML=h;
  document.querySelectorAll('[data-r]').forEach(a=>{if(a.dataset.r===r.g)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $('#count').textContent=known.size+' kata hafal';
  document.title='Belajar HSK';
  if($('#pad'))mountPad();
}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});
window.addEventListener('resize',()=>{if($('#pad'))mountPad()});

/* ---------- actions ---------- */
function curPk(){const r=parse();return pkgs(r.L)[r.n-1]}
const ACT={
  say:b=>speak(b.dataset.t),
  size:(b,v)=>{size=+v;store.set('hsk.size',size);render()},
  step:(b,v)=>{ps.step=+v;render();window.scrollTo(0,0)},
  dlTp:(b,v)=>{dl.tp=v;render()},
  playpk:()=>{const ws=curPk().words;let k=0;(function s(){if(k>=ws.length)return;const t=ws[k++].hz;speak(t,()=>setTimeout(s,500))})()},
  padPick:(b,v)=>{pad.i=+v;pad.strokes=[];render()},
  padGhost:()=>{pad.ghost=!pad.ghost;render()},
  padUndo:()=>{pad.strokes.pop();render()},
  padClear:()=>{pad.strokes=[];render()},
  mqAns:(b,v)=>{if(mq.ans!==null)return;const q=mq.qs[mq.idx];mq.ans=+v;if(q.opts[mq.ans].hz===q.w.hz){mq.score++;known.add(q.w.hz)}else{mq.wrong.push(q.w);known.delete(q.w.hz)}saveKnown();render()},
  mqNext:()=>{mq.idx++;mq.ans=null;if(mq.idx>=mq.qs.length)mq.done=true;render()},
  mqRestart:()=>{const r=parse();mqStart(r.L,curPk());render()},
  nqAns:(b,v)=>{if(nq.res)return;const n=+v;nq.total++;const ok=n===nq.cur[1];if(ok)nq.score++;nq.res={ok,pick:n};render()},
  nqNext:()=>{nqNew();render();speak(nq.cur[0])},
  nqRepeat:()=>speak(nq.cur[0])
};
$('#view').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=ACT[b.dataset.act];if(a)a(b,b.dataset.v)});
$('#view').addEventListener('input',e=>{if(e.target.id==='sear'){dl.q=e.target.value;const r=parse(),el=$('#dlist');if(el)el.innerHTML=dlistHtml(r.L)}});
render();

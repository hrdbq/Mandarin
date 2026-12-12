
/* ---------- hafalan: kata yang kamu masukkan sendiri ---------- */
let mine=store.get('hsk.mine',[]);if(!Array.isArray(mine))mine=[];
const saveMine=()=>store.set('hsk.mine',mine);
const mui={q:'',sel:0,del:'',hw:'',sug:[]};
const fc={sig:'',q:[],flip:false,mode:'hz',ok:0,miss:0,total:0,done:false};
const HANRE=/[一-鿿]/;
const mkey=w=>'m:'+w.hz+'|'+w.py;
const hasMine=w=>mine.some(m=>m.k===mkey(w));
const spy=s=>String(s).toLowerCase().replace(/u:/g,'v').normalize('NFD').replace(/u\u0308/g,'v').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');
let ALLW=null;
function allWords(){
  if(ALLW)return ALLW;
  ALLW=[];const seen=new Set();
  [1,2,3,4].forEach(L=>LVD[L].words.forEach(w=>{const id=w.hz+'|'+w.py;if(seen.has(id))return;seen.add(id);ALLW.push({w,L,s:spy(w.py)})}));
  return ALLW;
}
const hanOnly=q=>Array.from(q).filter(c=>HANRE.test(c)).join('');
function msearch(q){
  q=q.trim();if(!q)return [];
  const A=allWords();
  if(HANRE.test(q)){
    const hz=hanOnly(q);
    return A.filter(x=>x.w.hz===hz).concat(A.filter(x=>x.w.hz!==hz&&x.w.hz.indexOf(hz)>=0)).slice(0,10);
  }
  const s=spy(q);if(!s)return [];
  return A.filter(x=>x.s===s).concat(A.filter(x=>x.s!==s&&x.s.indexOf(s)===0)).slice(0,10);
}
function suggHtml(){
  const q=mui.q.trim();
  if(!q){mui.sug=[];return '<p class="muted note">Ketik hanzi (misalnya 学习) atau pinyin (misalnya xuexi atau xué xí). Tanda nada boleh dikosongkan.</p>'}
  const r=msearch(q);mui.sug=r;let h='';
  if(r.length)h+='<div class="sugl">'+r.map((x,i)=>{const have=hasMine(x.w);return '<button class="sug'+(have?' have':'')+'" data-act="mAdd" data-v="'+i+'"'+(have?' disabled':'')+'><span class="hz">'+esc(x.w.hz)+'</span><span><b class="pinyin">'+py(x.w.py)+'</b><br><span class="muted">'+esc(x.w.id)+'</span></span><span class="sg">'+(have?'Sudah ada':'Tambah')+'</span></button>'}).join('')+'</div>';
  if(HANRE.test(q)){
    const hz=hanOnly(q);
    if(!r.some(x=>x.w.hz===hz))h+='<div class="custom"><p class="note">'+esc(hz)+' belum ada di daftar HSK 1–4. Kamu tetap bisa menambahkannya sendiri.</p><input id="cpy" class="sear" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Pinyin, mis. xué xí (boleh kosong)" aria-label="Pinyin"><input id="cid" class="sear" type="text" autocomplete="off" placeholder="Arti (boleh kosong)" aria-label="Arti"><button class="btn primary" data-act="mAddC">Tambah '+esc(hz)+'</button></div>';
  }else if(!r.length)h+='<p class="muted note">Tidak ada kata dengan pinyin itu di daftar HSK 1–4. Coba ketik hanzinya.</p>';
  return h;
}
function addMine(m){
  if(mine.some(x=>x.k===m.k))return;
  mine.unshift(m);saveMine();mui.q='';render();
  const i=$('#addq');if(i)i.focus();
}
function hafTabs(cur){return '<nav class="subtabs" aria-label="Hafalan">'+[['','Daftar','daftar'],['-kartu','Flashcard','kartu'],['-tulis','Tulis','tulis']].map(t=>'<a href="#hafalan'+t[0]+'"'+(cur===t[2]?' aria-current="page"':'')+'>'+t[1]+'</a>').join('')+'</nav>'}
function vHafalan(r){
  return '<section class="pagehead"><h2>Hafalan</h2><p class="muted">Masukkan sendiri kata yang sudah kamu hafal. Tiap kata otomatis menjadi flashcard dan bisa dipakai untuk latihan menulis hanzi.</p></section>'+hafTabs(r.sub)+(r.sub==='daftar'?vMineList():r.sub==='kartu'?vFlash():vMineWrite());
}
function vMineList(){
  let h='<div class="addbox"><label class="lbl" for="addq">Tambah kata</label><input id="addq" class="sear" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ketik hanzi atau pinyin" value="'+esc(mui.q)+'"><div id="sugg">'+suggHtml()+'</div></div>';
  if(!mine.length)return h+'<div class="empty">Belum ada kata. Ketik hanzi atau pinyin di atas, lalu pilih kata yang muncul.</div>';
  return h+'<div class="row split"><b>'+mine.length+' kata</b><span class="muted note">Klik kata untuk latihan menulis</span></div><div class="mgrid">'+mine.map((m,i)=>'<a class="mcard" href="#hafalan-tulis" data-act="mOpen" data-v="'+i+'"><span class="hz">'+esc(m.hz)+'</span><span class="pinyin">'+py(m.py||'')+'</span><span class="muted">'+esc(m.id||'')+'</span></a>').join('')+'</div>';
}
function vMineWrite(){
  if(!mine.length)return '<div class="empty">Belum ada kata. Tambahkan dulu di <a href="#hafalan">Daftar</a>.</div>';
  if(mui.sel>=mine.length||mui.sel<0)mui.sel=0;
  const m=mine[mui.sel],key='m-'+m.k;
  if(pad.src!==key){pad.src=key;pad.list=chars([{hz:m.hz,py:m.py||'',id:m.id||''}]);pad.i=0;pad.strokes=[]}
  if(!pad.list.length)return '<div class="empty">Kata ini tidak berisi hanzi.</div>';
  let h='<div class="wpick" role="group" aria-label="Pilih kata">'+mine.map((x,i)=>'<button class="'+(i===mui.sel?'on':'')+'" data-act="mSel" data-v="'+i+'" aria-label="Kata '+esc(x.hz)+'">'+esc(x.hz)+'</button>').join('')+'</div>';
  h+='<div class="row split"><div><span class="hz" style="font-size:1.6rem">'+esc(m.hz)+'</span> <span class="pinyin">'+py(m.py||'')+'</span><div class="muted">'+esc(m.id||'')+'</div></div><div class="row"><button class="btn" data-act="mStep" data-v="-1" aria-label="Kata sebelumnya">Sebelumnya</button><button class="btn" data-act="mStep" data-v="1" aria-label="Kata berikutnya">Berikutnya</button></div></div>';
  h+=padHtml();
  h+='<div class="row"><button class="btn'+(mui.hw==='anim'?' primary':'')+'" data-act="mHw" data-v="anim">Lihat urutan goresan</button><button class="btn'+(mui.hw==='quiz'?' primary':'')+'" data-act="mHw" data-v="quiz">Tes urutan goresan</button>'+(mui.hw?'<button class="btn" data-act="mHw" data-v="">Tutup</button>':'')+'</div>';
  if(mui.hw)h+='<div class="hwbox"><div id="hw" class="hwc"></div><p class="note" id="hwmsg">Memuat urutan goresan…</p></div>';
  if(m.ex)h+='<div class="use"><div class="ex" style="border:0;padding:0"><div class="txt"><div class="hz">'+hlEx(m.ex[0],m.hz)+'</div><div class="pinyin">'+py(m.ex[1])+'</div><div class="muted">'+esc(m.ex[2])+'</div></div>'+spkBtn(m.ex[0])+'</div></div>';
  h+=mui.del===m.k?'<div class="row"><span>Hapus '+esc(m.hz)+' dari daftar hafalan?</span><button class="btn warn" data-act="mDelYes">Ya, hapus</button><button class="btn" data-act="mDelNo">Batal</button></div>':'<div class="row"><button class="btn" data-act="mDel">Hapus dari daftar</button></div>';
  return h;
}
let hwLib=0;const hwQ=[];
function loadHW(cb){
  if(window.HanziWriter){cb(true);return}
  if(hwLib===3){cb(false);return}
  hwQ.push(cb);if(hwLib===1)return;hwLib=1;
  const done=ok=>{if(hwLib!==1)return;hwLib=ok?2:3;hwQ.splice(0).forEach(f=>f(ok))};
  try{
    const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/hanzi-writer@3.5.0/dist/hanzi-writer.min.js';
    s.onload=()=>done(!!window.HanziWriter);s.onerror=()=>done(false);document.head.appendChild(s);
    setTimeout(()=>done(false),8000);
  }catch(e){done(false)}
}
function mountHW(){
  const box=$('#hw');if(!box)return;
  const cur=pad.list[pad.i];if(!cur)return;
  const mode=mui.hw;
  loadHW(ok=>{
    const msg=$('#hwmsg');if($('#hw')!==box||!msg)return;
    if(!ok){msg.textContent='Animasi urutan goresan tidak bisa dimuat di sini. Latihan menulis di atas tetap bisa dipakai.';return}
    try{
      const st=getComputedStyle(document.documentElement);
      const w=Math.max(180,Math.min(300,($('#pad')?$('#pad').clientWidth:300)));
      const wr=HanziWriter.create(box,cur.c,{width:w,height:w,padding:10,showOutline:true,strokeColor:st.getPropertyValue('--ink').trim()||'#000',outlineColor:st.getPropertyValue('--line-strong').trim()||'#aaa',radicalColor:st.getPropertyValue('--accent').trim()||'#0a0',strokeAnimationSpeed:1.2,delayBetweenStrokes:250,onLoadCharDataError:()=>{msg.textContent='Data goresan untuk karakter ini tidak bisa dimuat.'}});
      if(mode==='quiz'){msg.textContent='Tulis goresan satu per satu dengan jarimu, sesuai urutan yang benar.';wr.quiz({onComplete:()=>{msg.textContent='Selesai. Urutan goresanmu benar.'}})}
      else{msg.textContent='Perhatikan urutan goresannya. Pilih karakter lain di atas untuk melihat karakter berikutnya.';wr.animateCharacter()}
    }catch(e){msg.textContent='Animasi urutan goresan tidak bisa dijalankan di sini.'}
  });
}
function fcStart(sig){
  fc.sig=sig;fc.q=shuffle(mine.map(m=>m.k));fc.flip=false;fc.ok=0;fc.miss=0;fc.total=mine.length;fc.done=false;
}
function vFlash(){
  if(!mine.length)return '<div class="empty">Belum ada kartu. Tambahkan kata di <a href="#hafalan">Daftar</a>, dan kartunya otomatis muncul di sini.</div>';
  const sig=mine.map(m=>m.k).join(',');if(fc.sig!==sig)fcStart(sig);
  let h=chips(fc.mode,'fcMode',[['hz','Depan: hanzi'],['id','Depan: arti']]);
  if(fc.done)return h+'<div class="qbox"><div class="score">'+fc.total+' kartu selesai</div><p class="muted">'+(fc.miss?'Kamu sempat lupa '+fc.miss+' kali dan mengulangnya sampai ingat.':'Semua kartu langsung kamu ingat.')+'</p><div class="row"><button class="btn primary" data-act="fcAgain">Ulangi dari awal</button></div></div>';
  const m=mine.find(x=>x.k===fc.q[0]);
  const front=fc.mode==='hz'?'<span class="fh">'+esc(m.hz)+'</span>':'<span class="fi">'+esc(m.id||'(arti belum diisi)')+'</span>';
  const back=fc.mode==='hz'?'<span class="pinyin fp">'+py(m.py||'')+'</span><span class="fi">'+esc(m.id||'(arti belum diisi)')+'</span>':'<span class="fh">'+esc(m.hz)+'</span><span class="pinyin fp">'+py(m.py||'')+'</span>';
  h+='<p class="note">Sisa '+fc.q.length+' dari '+fc.total+' kartu</p><button class="fcard" data-act="fcFlip" aria-label="Balik kartu">'+(fc.flip?back:front)+(fc.flip&&m.ex?'<span class="muted fe">'+esc(m.ex[0])+'</span>':'')+'<span class="muted note">'+(fc.flip?'Jawaban':'Ketuk untuk membalik')+'</span></button>';
  h+='<div class="row">'+spkBtn(m.hz)+(fc.flip?'<button class="btn warn" data-act="fcLupa">Lupa</button><button class="btn primary" data-act="fcIngat">Ingat</button>':'<button class="btn primary" data-act="fcFlip">Balik kartu</button>')+'</div>';
  return h;
}
Object.assign(ACT,{
  mAdd:(b,v)=>{const x=mui.sug[+v];if(x)addMine({k:mkey(x.w),hz:x.w.hz,py:x.w.py,id:x.w.id,ex:x.w.ex,L:x.L});if(x){known.add(x.w.k);saveKnown();$('#count').textContent=known.size+' kata hafal'}},
  mAddC:()=>{const hz=hanOnly(mui.q);if(!hz)return;const p=($('#cpy')||{value:''}).value.trim(),i=($('#cid')||{value:''}).value.trim();addMine({k:'u:'+hz,hz,py:p,id:i,ex:null,L:0})},
  mOpen:(b,v)=>{mui.sel=+v;mui.del='';mui.hw=''},
  mSel:(b,v)=>{mui.sel=+v;mui.del='';mui.hw='';render()},
  mStep:(b,v)=>{mui.sel=(mui.sel+ +v+mine.length)%mine.length;mui.del='';mui.hw='';render()},
  mHw:(b,v)=>{mui.hw=v;render()},
  mDel:()=>{mui.del=mine[mui.sel].k;render()},
  mDelNo:()=>{mui.del='';render()},
  mDelYes:()=>{mine.splice(mui.sel,1);saveMine();mui.del='';mui.hw='';pad.src='';if(mui.sel>=mine.length)mui.sel=Math.max(0,mine.length-1);render()},
  fcMode:(b,v)=>{fc.mode=v;fc.flip=false;render()},
  fcFlip:()=>{fc.flip=!fc.flip;render()},
  fcIngat:()=>{fc.q.shift();fc.ok++;fc.flip=false;if(!fc.q.length)fc.done=true;render()},
  fcLupa:()=>{fc.q.push(fc.q.shift());fc.miss++;fc.flip=false;render()},
  fcAgain:()=>{fcStart(fc.sig);render()}
});
$('#view').addEventListener('input',e=>{if(e.target.id==='addq'){mui.q=e.target.value;const el=$('#sugg');if(el)el.innerHTML=suggHtml()}});
$('#view').addEventListener('keydown',e=>{
  if(e.target.id==='addq'&&e.key==='Enter'&&!e.isComposing){
    e.preventDefault();
    const x=mui.sug.find(s=>!hasMine(s.w));
    if(x)ACT.mAdd(null,String(mui.sug.indexOf(x)));
  }
});

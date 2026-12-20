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
  if(!q){mui.sug=[];mui.sidx=-1;return '<p class="muted note">Ketik hanzi (misalnya 学习) atau pinyin (misalnya xuexi atau xué xí). Tanda nada boleh dikosongkan.</p>'}
  const r=msearch(q);mui.sug=r;mui.sidx=r.findIndex(x=>!hasMine(x.w));let h='';
  if(r.length&&hasMine(r[0].w))h+='<p class="note dupn" role="status"><b>'+esc(r[0].w.hz)+'</b> sudah ada di daftarmu, jadi tidak ditambahkan lagi.</p>';
  if(r.length)h+='<div class="sugl" role="listbox">'+r.map((x,i)=>{const have=hasMine(x.w),sel=i===mui.sidx;return '<button class="sug'+(have?' have':'')+(sel?' sel':'')+'" data-act="mAdd" data-v="'+i+'"'+(have?' disabled':'')+(sel?' aria-selected="true"':'')+'><span class="hz">'+esc(x.w.hz)+'</span><span><b class="pinyin">'+py(x.w.py)+'</b><br><span class="muted">'+esc(x.w.id)+'</span></span><span class="sg">'+(have?'Sudah ada':'Tambah')+'</span></button>'}).join('')+'</div>';
  if(HANRE.test(q)){
    const hz=hanOnly(q);
    if(!r.some(x=>x.w.hz===hz))h+='<div class="custom"><p class="note">'+esc(hz)+' belum ada di daftar HSK 1–4. Kamu tetap bisa menambahkannya sendiri.</p><input id="cpy" class="sear" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Pinyin, mis. xué xí (boleh kosong)" aria-label="Pinyin"><input id="cid" class="sear" type="text" autocomplete="off" placeholder="Arti (boleh kosong)" aria-label="Arti"><button class="btn primary" data-act="mAddC">Tambah '+esc(hz)+'</button></div>';
  }else if(!r.length)h+='<p class="muted note">Tidak ada kata dengan pinyin itu di daftar HSK 1–4. Coba ketik hanzinya.</p>';
  return h;
}
function addMine(m){
  if(mine.some(x=>x.k===m.k))return;
  mine.push(m);saveMine();mui.q='';render();autoGen(m);
  const i=$('#addq');if(i)i.focus();
}
function hafTabs(cur){return '<nav class="subtabs" aria-label="Hafalan">'+[['','Daftar','daftar'],['-kartu','Flashcard','kartu'],['-tulis','Tulis','tulis']].map(t=>'<a href="#hafalan'+t[0]+'"'+(cur===t[2]?' aria-current="page"':'')+'>'+t[1]+'</a>').join('')+'</nav>'}
function vHafalan(r){
  return '<section class="pagehead"><h2>Hafalan</h2><p class="muted">Masukkan sendiri kata yang sudah kamu hafal. Tiap kata otomatis menjadi flashcard dan bisa dipakai untuk latihan menulis hanzi.</p></section>'+hafTabs(r.sub)+(r.sub==='daftar'?vMineList():r.sub==='kartu'?vFlash():vMineWrite());
}
const pyToneKey=s=>String(s||'').trim().toLowerCase().replace(/\s+/g,'');
function mineHomStats(){
  const byBase=new Map(),byTone=new Map();
  mine.forEach((m,i)=>{
    const b=spy(m.py||''),t=pyToneKey(m.py||'');
    if(b){if(!byBase.has(b))byBase.set(b,[]);byBase.get(b).push(i)}
    if(t){if(!byTone.has(t))byTone.set(t,[]);byTone.get(t).push(i)}
  });
  return {byBase,byTone};
}
function mineHomFor(idx,hs){
  const m=mine[idx];if(!m)return {same:[],diff:[]};
  const b=spy(m.py||''),t=pyToneKey(m.py||'');
  const baseList=(b&&hs.byBase.get(b))||[];
  const same=[],diff=[];
  baseList.forEach(j=>{
    if(j===idx)return;
    const jt=pyToneKey(mine[j].py||'');
    if(t&&jt===t)same.push(j);else diff.push(j);
  });
  return {same,diff};
}
function homListHtml(idx,hs,act){
  const {same,diff}=mineHomFor(idx,hs);
  if(!same.length&&!diff.length)return '';
  const m=mine[idx],tp=String(m.py||'').trim(),bp=spy(m.py||'');
  const chip=j=>{const x=mine[j];return '<button type="button" class="homitem" data-act="'+act+'" data-v="'+j+'"><span class="hz">'+hzTone(x.hz,x.py)+'</span><span><b class="pinyin">'+py(x.py||'')+'</b><span class="muted"> · '+esc(x.id||'(tanpa arti)')+'</span></span></button>'};
  let h='<div class="homsec">';
  if(same.length)h+='<div class="homlbl">Nada sama (<b>'+py(tp)+'</b> · '+(same.length+1)+' kata termasuk ini):</div><div class="homlist">'+same.map(chip).join('')+'</div>';
  if(diff.length)h+='<div class="homlbl">Bunyi sama, nada berbeda (<b>'+esc(bp)+'</b> · '+diff.length+' kata lain):</div><div class="homlist">'+diff.map(chip).join('')+'</div>';
  return h+'</div>';
}
function mcardHtml(m,i,hs){
  const b=spy(m.py||''),t=pyToneKey(m.py||''),pt=String(m.py||'').trim();
  const nBase=b&&hs?((hs.byBase.get(b)||[]).length):0;
  const nTone=t&&hs?((hs.byTone.get(t)||[]).length):0;
  let badge='';
  if(nTone>1&&nBase>nTone)badge='<span class="mbadge">'+nTone+'× '+esc(pt)+' · +'+(nBase-nTone)+' nada lain</span>';
  else if(nTone>1)badge='<span class="mbadge">'+nTone+'× '+esc(pt)+' (nada sama)</span>';
  else if(nBase>1)badge='<span class="mbadge diff">'+nBase+'× '+esc(b)+' (beda nada)</span>';
  const inner='<span class="mno">'+(i+1)+'</span><span class="hz">'+hzTone(m.hz,m.py)+'</span><span class="pinyin">'+py(m.py||'')+'</span><span class="muted">'+esc(m.id||'')+'</span>'+badge;
  if(!mui.ord)return '<button type="button" class="mcard" data-act="mDetail" data-v="'+i+'">'+inner+'</button>';
  let opts='';for(let g=0;g<grpN();g++)opts+='<option value="'+g+'"'+(g===grpOf(i)?' selected':'')+'>Hari '+(g+1)+'</option>';
  return '<div class="mcard ord">'+inner+'<div class="row mctl"><button class="btn" data-act="mMove" data-v="'+i+'|-1" aria-label="Geser '+esc(m.hz)+' ke atas"'+(i===0?' disabled':'')+'>↑</button><button class="btn" data-act="mMove" data-v="'+i+'|1" aria-label="Geser '+esc(m.hz)+' ke bawah"'+(i===mine.length-1?' disabled':'')+'>↓</button><select class="msel" data-i="'+i+'" aria-label="Pindahkan '+esc(m.hz)+' ke hari">'+opts+'</select></div></div>';
}
function mDetailHtml(hs){
  if(!(mui.detail>=0&&mui.detail<mine.length))return '';
  const i=mui.detail,m=mine[i];
  let h='<div class="mdlg-bg" data-act="mDetailClose"></div><div class="mdlg" role="dialog" aria-modal="true" aria-label="Detail kata '+esc(m.hz)+'">';
  h+='<div class="row split"><div class="row">'+spkBtn(m.hz)+'<div><div class="hz" style="font-size:2rem;line-height:1.15">'+hzTone(m.hz,m.py)+'</div><div class="pinyin">'+py(m.py||'')+'</div></div></div><button type="button" class="btn" data-act="mDetailClose" aria-label="Tutup">Tutup</button></div>';
  h+='<div class="muted" style="font-size:1rem">'+(m.id?esc(m.id):'<i>Belum ada arti</i>')+'</div>';
  if(m.ex)h+='<div class="use"><div class="ex" style="border:0;padding:0"><div class="txt"><div class="flex items-center gap-1.5">'+spkBtn(m.ex[0])+'<div class="hz">'+hzSp(m.ex[0],m.ex[1],m.hz)+'</div></div><div class="pinyin">'+py(m.ex[1])+'</div><div class="muted">'+esc(m.ex[2])+'</div></div></div></div>';
  h+=homListHtml(i,hs,'mDetail');
  h+='<div class="row split" style="gap:8px;margin-top:4px"><a class="btn primary" href="#hafalan-tulis" data-act="mOpen" data-v="'+i+'">Latihan menulis</a>';
  h+=mui.detailDel===m.k?'<div class="row"><button type="button" class="btn warn" data-act="mDetailDelYes">Ya, hapus</button><button type="button" class="btn" data-act="mDetailDelNo">Batal</button></div>':'<button type="button" class="btn" data-act="mDetailDel">Hapus</button>';
  h+='</div></div>';
  return h;
}
function vMineList(){
  let h='<div class="addbox"><label class="lbl" for="addq">Tambah kata</label><input id="addq" class="sear" type="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ketik hanzi atau pinyin" value="'+esc(mui.q)+'"><div id="sugg">'+suggHtml()+'</div></div>';
  if(!mine.length)return h+'<div class="empty">Belum ada kata. Ketik hanzi atau pinyin di atas, lalu pilih kata yang muncul.</div>';
  const hs=mineHomStats();
  const homGroups=Array.from(hs.byBase.entries()).filter(([,arr])=>arr.length>1).sort((a,b)=>b[1].length-a[1].length||a[0].localeCompare(b[0]));
  if(mui.hom&&mui.hom!=='__all__'&&!homGroups.some(([b])=>b===mui.hom))mui.hom='';
  h+='<div class="msetup"><div class="row split"><b>'+mine.length+' kata dalam '+grpN()+' hari</b><button class="btn'+(mui.ord?' primary':'')+'" data-act="mOrd" aria-pressed="'+!!mui.ord+'">'+(mui.ord?'Selesai mengatur':'Atur urutan')+'</button></div>';
  h+='<div class="row"><span class="muted note">Kata per hari</span>'+chips(msize,'mSize',[5,10,15,20].map(n=>[n,String(n)]))+'<label class="muted note">Lainnya <input id="msz" class="sear" type="number" min="1" max="50" value="'+msize+'" aria-label="Jumlah kata per hari" style="width:4.5rem"></label></div>';
  if(homGroups.length){
    h+='<div class="hombar"><span class="muted note">Bunyi sama ('+homGroups.length+' bunyi):</span><button type="button" class="chip'+(mui.hom==='__all__'?' on':'')+'" data-act="mHom" data-v="__all__">Semua</button>';
    h+=homGroups.map(([b,arr])=>'<button type="button" class="chip'+(mui.hom===b?' on':'')+'" data-act="mHom" data-v="'+esc(b)+'">'+esc(b)+' ('+arr.length+')</button>').join('');
    if(mui.hom)h+='<button type="button" class="chip" data-act="mHom" data-v="">Kembali ke hari</button>';
    h+='</div>';
  }
  h+='<p class="muted note">Kata baru masuk di akhir. '+(mui.ord?'Geser kata dengan tombol panah, atau pilih hari tujuannya. Kata di batas hari akan ikut bergeser ke hari sebelah.':'Klik kata untuk lihat detail, bunyi sama, atau pilih latihan menulis.')+'</p></div>';
  if(mui.hom){
    const show=mui.hom==='__all__'?homGroups:homGroups.filter(([b])=>b===mui.hom);
    show.forEach(([b,arr])=>{
      const byT=new Map();
      arr.forEach(idx=>{const t=pyToneKey(mine[idx].py||'')||b;if(!byT.has(t))byT.set(t,[]);byT.get(t).push(idx)});
      h+='<section class="mgroup"><div class="row split"><h3>Bunyi <span class="pinyin">'+esc(b)+'</span> <span class="muted note">'+arr.length+' kata · '+byT.size+' nada</span></h3></div>';
      byT.forEach((idxs,t)=>{
        const lbl=mine[idxs[0]].py?py(mine[idxs[0]].py):esc(t);
        h+='<div class="homtone"><div class="muted note" style="margin-bottom:6px"><b>'+lbl+'</b> · '+idxs.length+' kata'+(idxs.length>1?' (nada sama, tulisan/arti berbeda)':'')+'</div><div class="mgrid">'+idxs.map(idx=>mcardHtml(mine[idx],idx,hs)).join('')+'</div></div>';
      });
      h+='</section>';
    });
  }else{
    for(let g=0;g<grpN();g++){
      const a=g*msize,b=Math.min(mine.length,a+msize);
      h+='<section class="mgroup"><div class="row split"><h3>Hari '+(g+1)+' <span class="muted note">kata '+(a+1)+'–'+b+'</span></h3><div class="row"><a class="btn" href="#hafalan-kartu" data-act="mGrpCard" data-v="'+g+'">Flashcard</a><a class="btn" href="#hafalan-tulis" data-act="mOpen" data-v="'+a+'">Tulis</a></div></div><div class="mgrid">'+mine.slice(a,b).map((m,j)=>mcardHtml(m,a+j,hs)).join('')+'</div></section>';
    }
  }
  return h;
}
function syncDetailModal(){
  let root=$('#mdlg-root');
  const r=parse(),onList=(r.g==='hafalan'&&r.sub==='daftar')||(r.g==='vocabulary'&&r.sub==='hafalan');
  if(!onList||!(mui.detail>=0&&mui.detail<mine.length)){
    if(root)root.innerHTML='';
    return;
  }
  if(!root){
    root=document.createElement('div');
    root.id='mdlg-root';
    root.addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=ACT[b.dataset.act];if(a)a(b,b.dataset.v)});
    document.body.appendChild(root);
  }
  root.innerHTML=mDetailHtml(mineHomStats());
}
function vMineWrite(){
  if(!mine.length)return '<div class="empty">Belum ada kata. Tambahkan dulu di <a href="#hafalan">Daftar</a>.</div>';
  if(mui.sel>=mine.length||mui.sel<0)mui.sel=0;
  const m=mine[mui.sel],key='m-'+m.k;
  if(pad.src!==key){pad.src=key;pad.list=chars([{hz:m.hz,py:m.py||'',id:m.id||''}]);pad.i=0;pad.strokes=[]}
  if(!pad.list.length)return '<div class="empty">Kata ini tidak berisi hanzi.</div>';
  const gi=grpOf(mui.sel),ga=gi*msize,gb=Math.min(mine.length,ga+msize);
  let gopts='';for(let g=0;g<grpN();g++)gopts+='<option value="'+g+'"'+(g===gi?' selected':'')+'>Hari '+(g+1)+'</option>';
  let h='<div class="row"><label class="muted note" for="tgrp">Hari</label><select id="tgrp" class="msel">'+gopts+'</select><span class="muted note">kata '+(ga+1)+'–'+gb+' dari '+mine.length+'</span></div>';
  h+='<div class="wpick" role="group" aria-label="Pilih kata">'+mine.slice(ga,gb).map((x,j)=>{const i=ga+j;return '<button class="'+(i===mui.sel?'on':'')+'" data-act="mSel" data-v="'+i+'" aria-label="Kata '+esc(x.hz)+'">'+esc(x.hz)+'</button>'}).join('')+'</div>';
  h+='<div class="row split"><div><span class="hz" style="font-size:1.6rem">'+hzSp(m.hz,m.py,'')+'</span> <span class="pinyin">'+py(m.py||'')+'</span><div class="muted">'+esc(m.id||'')+'</div></div><div class="row"><button class="btn" data-act="mStep" data-v="-1" aria-label="Kata sebelumnya">Sebelumnya</button><button class="btn" data-act="mStep" data-v="1" aria-label="Kata berikutnya">Berikutnya</button></div></div>';
  h+=padHtml();
  h+='<div class="row"><button class="btn'+(mui.hw==='anim'?' primary':'')+'" data-act="mHw" data-v="anim">Lihat urutan goresan</button><button class="btn'+(mui.hw==='quiz'?' primary':'')+'" data-act="mHw" data-v="quiz">Tes urutan goresan</button>'+(mui.hw?'<button class="btn" data-act="mHw" data-v="">Tutup</button>':'')+'</div>';
  if(mui.hw)h+='<div class="hwbox"><div id="hw" class="hwc"></div><p class="note" id="hwmsg">Memuat urutan goresan…</p></div>';
  if(m.ex)h+='<div class="use"><div class="ex" style="border:0;padding:0"><div class="txt"><div class="flex items-center gap-1.5">'+spkBtn(m.ex[0])+'<div class="hz">'+hzSp(m.ex[0],m.ex[1],m.hz)+'</div></div><div class="pinyin">'+py(m.ex[1])+'</div><div class="muted">'+esc(m.ex[2])+'</div></div></div></div>';
  h+='<section class="exs"><h3>Contoh kalimat HSK 1–6</h3><div id="exbox">'+exsHtml(m)+'</div></section>';
  h+=homListHtml(mui.sel,mineHomStats(),'mSel');
  h+='<div id="chp">'+chpHtml()+'</div>';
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
let fcSrc=store.get('hsk.fcsrc','mine'),fcNonce=0,fcDeck=[];
function fcResolveDeck(){
  if(fcSrc==='mine')return mine;
  if(fcSrc.indexOf('lv:')===0){
    const L=+fcSrc.slice(3);
    return shuffle(LVD[L].words).slice(0,20).map(w=>({k:w.k,hz:w.hz,py:w.py,id:w.id,ex:w.ex}));
  }
  if(fcSrc.indexOf('tp:')===0){
    const tp=fcSrc.slice(3);
    const pool=[1,2,3,4].flatMap(L=>LVD[L].words.filter(w=>w.tp===tp));
    return shuffle(pool).slice(0,20).map(w=>({k:w.k,hz:w.hz,py:w.py,id:w.id,ex:w.ex}));
  }
  return mine;
}
function fcStart(sig){
  if(fcSrc==='mine'){
    if(mui.grp>=grpN())mui.grp=-1;
    fcDeck=deckOf();
  }else{
    fcDeck=fcResolveDeck();
  }
  fc.sig=sig;fc.q=shuffle(fcDeck.map(m=>m.k));fc.flip=false;fc.ok=0;fc.miss=0;fc.total=fcDeck.length;fc.done=false;
}
function vFlash(){
  if(fcSrc==='mine'&&!mine.length)fcSrc='tp:mak';
  let sopts='<option value="mine"'+(fcSrc==='mine'?' selected':'')+'>Hafalan Saya ('+mine.length+')</option>'
    +'<optgroup label="Berdasarkan Level">'
    +[1,2,3,4].map(L=>'<option value="lv:'+L+'"'+(fcSrc==='lv:'+L?' selected':'')+'>HSK '+L+' (20 kartu acak)</option>').join('')
    +'</optgroup><optgroup label="Berdasarkan Tema (HSK 1–4)">'
    +TORD.map(k=>'<option value="tp:'+k+'"'+(fcSrc==='tp:'+k?' selected':'')+'>Tema: '+TOPIC[k]+'</option>').join('')
    +'</optgroup>';
  let h='<div class="flex flex-wrap items-center gap-2 mb-2"><label class="muted note" for="fcsrc">Sumber kartu</label><select id="fcsrc" class="msel">'+sopts+'</select>';
  if(fcSrc!=='mine')h+='<button type="button" class="px-2.5 py-1 rounded-lg text-xs font-semibold border border-[var(--line-strong)] bg-transparent text-[var(--ink)] cursor-pointer" data-act="fcShuffle">Acak 20 kartu baru</button>';
  h+='</div>';
  if(fcSrc==='mine'){
    if(!mine.length)return h+'<div class="empty">Belum ada kartu di Hafalan Saya. Pilih sumber Level/Tema di atas, atau tambahkan kata di Hafalan Saya.</div>';
    if(mui.grp>=grpN())mui.grp=-1;
    let fopts='<option value="-1"'+(mui.grp<0?' selected':'')+'>Semua kata ('+mine.length+')</option>';
    for(let g=0;g<grpN();g++)fopts+='<option value="'+g+'"'+(g===mui.grp?' selected':'')+'>Hari '+(g+1)+' (kata '+(g*msize+1)+'–'+Math.min(mine.length,(g+1)*msize)+')</option>';
    h+='<div class="row"><label class="muted note" for="fgrp">Grup</label><select id="fgrp" class="msel">'+fopts+'</select></div>';
  }
  const sig=fcSrc==='mine'?('mine:'+mui.grp+':'+deckOf().map(m=>m.k).join(',')):(fcSrc+':'+fcNonce);
  if(fc.sig!==sig)fcStart(sig);
  h+=chips(fc.mode,'fcMode',[['hz','Depan: hanzi'],['id','Depan: arti']]);
  if(!fcDeck.length)return h+'<div class="empty">Tidak ada kartu pada pilihan ini.</div>';
  if(fc.done)return h+'<div class="qbox"><div class="score">'+fc.total+' kartu selesai</div><p class="muted">'+(fc.miss?'Kamu sempat lupa '+fc.miss+' kali dan mengulangnya sampai ingat.':'Semua kartu langsung kamu ingat.')+'</p><div class="row"><button class="btn primary" data-act="fcAgain">Ulangi dari awal</button>'+(fcSrc!=='mine'?'<button class="btn" data-act="fcShuffle">Acak 20 kartu baru</button>':'')+'</div></div>';
  const m=fcDeck.find(x=>x.k===fc.q[0])||fcDeck[0];
  const front=fc.mode==='hz'?'<span class="fh">'+esc(m.hz)+'</span>':'<span class="fi">'+esc(m.id||'(arti belum diisi)')+'</span>';
  const back=fc.mode==='hz'?'<span class="pinyin fp">'+py(m.py||'')+'</span><span class="fi">'+esc(m.id||'(arti belum diisi)')+'</span>':'<span class="fh">'+esc(m.hz)+'</span><span class="pinyin fp">'+py(m.py||'')+'</span>';
  h+='<p class="note">Sisa '+fc.q.length+' dari '+fc.total+' kartu</p><button class="fcard" data-act="fcFlip" aria-label="Balik kartu">'+(fc.flip?back:front)+(fc.flip&&m.ex?'<span class="muted fe">'+hzTone(m.ex[0],m.ex[1])+'</span>':'')+'<span class="muted note">'+(fc.flip?'Jawaban':'Ketuk untuk membalik')+'</span></button>';
  h+='<div class="row">'+spkBtn(m.hz)+(fc.flip?'<button class="btn warn" data-act="fcLupa">Lupa</button><button class="btn primary" data-act="fcIngat">Ingat</button>':'<button class="btn primary" data-act="fcFlip">Balik kartu</button>')+'</div>';
  return h;
}

/* ---------- contoh kalimat HSK 1-6 (lewat Claude) dan arti per hanzi ---------- */
let exs=store.get('hsk.exs',{});if(!exs||typeof exs!=='object')exs={};
let chd=store.get('hsk.chars',{});if(!chd||typeof chd!=='object')chd={};
const gen={avail:undefined,st:{},stop:false,chain:Promise.resolve()};
let chinfo=null,SMP;
async function getSample(){
  if(SMP!==undefined)return SMP;
  try{SMP=(window.claude&&typeof window.claude.use==='function')?await window.claude.use('sample'):null}catch(e){SMP=null}
  gen.avail=!!SMP;return SMP;
}
const syl=t=>String(t).replace(/[.,?!;:，。？！、]/g,' ').split(/\s+/).filter(Boolean);
function hzSp(hz,pys,target){
  const cs=Array.from(hz),sy=pys?syl(pys):[],han=cs.filter(c=>HANRE.test(c)).length,ok=sy.length===han;
  const hit=new Array(cs.length).fill(false);
  if(target){const t=Array.from(target);for(let i=0;i+t.length<=cs.length;i++){let m=true;for(let j=0;j<t.length;j++)if(cs[i+j]!==t[j]){m=false;break}if(m){for(let j=0;j<t.length;j++)hit[i+j]=true;i+=t.length-1}}}
  let k=0;
  return cs.map((c,i)=>{if(!HANRE.test(c))return esc(c);const sy1=ok?sy[k]:'';k++;return '<button class="hzc'+(hit[i]?' t':'')+(ok?' t'+toneOf(sy1):'')+'" data-act="hzInfo" data-v="'+esc(c+'|'+sy1)+'" aria-label="Arti hanzi '+esc(c)+'">'+esc(c)+'</button>'}).join('');
}
let CHL=null;
function charInfo(c){
  if(!CHL){CHL={};[1,2,3,4].forEach(L=>LVD[L].words.forEach(w=>{if(Array.from(w.hz).length===1&&!CHL[w.hz])CHL[w.hz]={py:w.py,id:w.id}}))}
  return CHL[c]||chd[c]||null;
}
function chpHtml(){
  if(!chinfo)return '';
  const c=chinfo.c,inf=charInfo(c),s=chinfo.s||(inf&&inf.py)||'';
  const w=mine[mui.sel],part=w&&w.hz.indexOf(c)>=0?w:null;
  const others=allWords().filter(x=>Array.from(x.w.hz).length>1&&x.w.hz.indexOf(c)>=0&&(!part||x.w.hz!==part.hz)).slice(0,6);
  let h='<div class="chpanel" role="dialog" aria-label="Arti hanzi '+esc(c)+'"><button class="icon chx" data-act="hzClose" aria-label="Tutup">×</button><div class="chrow"><span class="hz chbig">'+esc(c)+'</span><div><div class="pinyin">'+(s?py(s):'')+'</div><div>'+(inf?esc(inf.id):'<span class="muted">Arti hanzi ini sendiri belum ada di daftar.</span>')+'</div></div>'+spkBtn(c)+'</div>';
  if(!inf&&gen.avail&&!gen.denied)h+='<div class="row"><button class="btn" data-act="hzAsk"'+(chinfo.busy?' disabled':'')+'>'+(chinfo.busy?'Mencari arti…':'Cari arti dengan Claude')+'</button></div>';
  if(chinfo.err)h+='<p class="note muted">'+esc(chinfo.err)+'</p>';
  if(part)h+='<p class="note"><b>Dalam kata '+esc(part.hz)+'</b>'+(part.py?' ('+esc(part.py)+')':'')+': '+esc(part.id||'')+'</p>';
  if(others.length)h+='<div class="note muted">Kata lain dengan '+esc(c)+'</div><div class="chws">'+others.map(x=>'<span class="chw"><span class="hz">'+esc(x.w.hz)+'</span> <span class="muted">'+esc(x.w.id.split(/[;,]/)[0])+'</span></span>').join('')+'</div>';
  return h+'</div>';
}
const setChp=()=>{const el=$('#chp');if(el)el.innerHTML=chpHtml()};
function exsHtml(m){
  const list=exs[m.k],st=gen.st[m.k];
  let h='';
  if(list&&list.length)h+='<div class="exl">'+list.map(e=>'<div class="exr"><span class="lvb">HSK '+e.lv+'</span><div class="txt"><div class="flex items-center gap-1.5">'+spkBtn(e.hz)+'<div class="hz">'+hzSp(e.hz,e.py,m.hz)+'</div></div><div class="pinyin">'+py(e.py)+'</div><div class="muted">'+esc(e.id)+'</div></div></div>').join('')+'</div><p class="note muted">Klik hanzi mana pun untuk melihat artinya. Kalimat ditulis oleh Claude dan belum dicek penutur asli.</p>';
  if(st==='run')return h+'<p class="note">Claude sedang menulis contoh kalimat. Biasanya perlu setengah menit.</p>';
  if(st&&st.indexOf('err:')===0){
    const code=st.slice(4);
    h+='<p class="note muted">'+(code==='not_granted'?'Izin untuk memakai Claude ditolak, jadi contoh kalimat tidak bisa dibuat.':code==='rate_limited'?'Terlalu banyak permintaan. Coba lagi sebentar lagi.':code==='bad'?'Hasil dari Claude kurang rapi. Coba buat ulang.':'Contoh kalimat belum berhasil dibuat.')+'</p>';
  }
  if(gen.avail===false)return h+(list?'':'<p class="note muted">Contoh kalimat HSK 1–6 hanya bisa dibuat saat halaman dibuka di Claude.</p>');
  if(gen.denied&&!list)return h;
  return h+'<div class="row"><button class="btn'+(list?'':' primary')+'" data-act="exGen">'+(list?'Buat ulang contoh':'Buat contoh kalimat HSK 1–6')+'</button></div>';
}
function refreshEx(k){const w=mine[mui.sel];const el=$('#exbox');if(el&&w&&w.k===k)el.innerHTML=exsHtml(w)}
function exPrompt(m){
  return 'Kamu membantu pelajar Indonesia belajar bahasa Mandarin.\nKata target: "'+m.hz+'" (pinyin: '+(m.py||'belum diisi')+'; arti: '+(m.id||'belum diisi')+').\n\n'
  +'Tulis 6 kalimat contoh yang memuat kata target persis seperti tertulis, satu untuk tiap level HSK 1 sampai 6. Makin tinggi levelnya, kalimat makin panjang dan tata bahasa serta kosakatanya makin maju (HSK 1 sangat sederhana, HSK 6 kompleks dan agak formal). Kosakata selain kata target sebaiknya tidak melebihi level kalimatnya. Jika kata target sendiri tergolong sulit, tetap buat kalimat level rendah sesederhana mungkin.\n'
  +'Aturan pinyin kalimat: huruf pertama kapital, tiap suku kata dipisah spasi, tanda nada ditulis, tanda baca ASCII menempel pada suku kata sebelumnya, dan jumlah suku kata sama dengan jumlah hanzi. Terjemahan dalam Bahasa Indonesia yang wajar.\n'
  +'Lalu daftar semua hanzi unik yang muncul pada kata target dan keenam kalimat: pinyin satu suku kata dan arti Bahasa Indonesia singkat dari hanzi itu sendiri sebagai karakter.\n'
  +'Balas HANYA dengan JSON, tanpa teks lain, bentuknya: {"sentences":[{"lv":1,"hz":"...","py":"...","id":"..."}],"chars":[{"c":"学","py":"xué","id":"belajar"}]}';
}
function exClean(m,d){
  const out=[];
  (d&&Array.isArray(d.sentences)?d.sentences:[]).forEach(e=>{
    if(!e||typeof e.hz!=='string'||typeof e.py!=='string'||typeof e.id!=='string')return;
    const lv=Math.round(+e.lv);if(!(lv>=1&&lv<=6))return;
    if(e.hz.indexOf(m.hz)<0)return;
    const han=Array.from(e.hz).filter(c=>HANRE.test(c)).length;
    if(syl(e.py).length!==han)return;
    if(out.some(o=>o.lv===lv))return;
    out.push({lv,hz:e.hz,py:e.py.trim(),id:e.id.trim()});
  });
  out.sort((a,b)=>a.lv-b.lv);
  return out;
}
async function genEx(m){
  const smp=await getSample();
  if(!smp){gen.avail=false;refreshEx(m.k);return}
  gen.st[m.k]='run';refreshEx(m.k);
  try{
    const d=await smp.json(exPrompt(m),{modelTier:'default'});
    const list=exClean(m,d);
    if(list.length<3)throw {code:'bad'};
    exs[m.k]=list;store.set('hsk.exs',exs);
    (d.chars||[]).forEach(x=>{if(x&&typeof x.c==='string'&&Array.from(x.c).length===1&&HANRE.test(x.c)&&typeof x.id==='string'&&x.id&&!charInfo(x.c))chd[x.c]={py:String(x.py||''),id:x.id}});
    store.set('hsk.chars',chd);
    delete gen.st[m.k];
  }catch(e){
    const code=(e&&e.code)||'x';
    gen.st[m.k]='err:'+code;
    if(code==='not_granted')gen.denied=true;
  }
  refreshEx(m.k);
}
function autoGen(m){
  if(gen.denied||gen.avail===false||exs[m.k])return;
  gen.chain=gen.chain.then(()=>(gen.denied||exs[m.k])?null:genEx(m)).catch(()=>{});
}
setTimeout(()=>{getSample().then(()=>{const el=$('#exbox'),w=mine[mui.sel];if(el&&w)el.innerHTML=exsHtml(w)})},0);
function setMsize(n){n=Math.round(n);if(!(n>=1&&n<=50))return render();msize=n;store.set('hsk.msize',n);mui.grp=-1;if(mui.sel>=mine.length)mui.sel=0;render()}
function moveToDay(i,d){reorder(()=>{const it=mine.splice(i,1)[0];mine.splice(Math.min((d+1)*msize-1,mine.length),0,it)});render()}
Object.assign(ACT,{
  mAdd:(b,v)=>{const x=mui.sug[+v];if(!x)return;known.add(x.w.k);saveKnown();addMine({k:mkey(x.w),hz:x.w.hz,py:x.w.py,id:x.w.id,ex:x.w.ex,L:x.L})},
  mAddC:()=>{const hz=hanOnly(mui.q);if(!hz)return;const p=($('#cpy')||{value:''}).value.trim(),i=($('#cid')||{value:''}).value.trim();addMine({k:'u:'+hz,hz,py:p,id:i,ex:null,L:0})},
  mOrd:()=>{mui.ord=!mui.ord;render()},
  mSize:(b,v)=>{setMsize(+v)},
  mMove:(b,v)=>{const [i,d]=v.split('|').map(Number),j=i+d;if(j<0||j>=mine.length)return;reorder(()=>{const t=mine[i];mine[i]=mine[j];mine[j]=t});render()},
  mGrpCard:(b,v)=>{mui.grp=+v},
  mHom:(b,v)=>{mui.hom=mui.hom===v&&v!==''?'':v;mui.detail=-1;mui.detailDel='';syncDetailModal();render()},
  mDetail:(b,v)=>{mui.detail=+v;mui.detailDel='';syncDetailModal()},
  mDetailClose:()=>{mui.detail=-1;mui.detailDel='';syncDetailModal()},
  mDetailDel:()=>{if(mui.detail>=0&&mui.detail<mine.length){mui.detailDel=mine[mui.detail].k;syncDetailModal()}},
  mDetailDelNo:()=>{mui.detailDel='';syncDetailModal()},
  mDetailDelYes:()=>{const dm=mine[mui.detail];if(dm){delete exs[dm.k];store.set('hsk.exs',exs)}mine.splice(mui.detail,1);saveMine();mui.detail=-1;mui.detailDel='';if(mui.sel>=mine.length)mui.sel=Math.max(0,mine.length-1);syncDetailModal();render()},
  mOpen:(b,v)=>{chinfo=null;mui.detail=-1;mui.detailDel='';mui.sel=+v;mui.del='';mui.hw='';syncDetailModal()},
  mSel:(b,v)=>{chinfo=null;mui.sel=+v;mui.del='';mui.hw='';render()},
  mStep:(b,v)=>{chinfo=null;mui.sel=(mui.sel+ +v+mine.length)%mine.length;mui.del='';mui.hw='';render()},
  mHw:(b,v)=>{mui.hw=v;render()},
  mDel:()=>{mui.del=mine[mui.sel].k;render()},
  mDelNo:()=>{mui.del='';render()},
  mDelYes:()=>{const dm=mine[mui.sel];if(dm){delete exs[dm.k];store.set('hsk.exs',exs)}mine.splice(mui.sel,1);saveMine();chinfo=null;mui.del='';mui.hw='';pad.src='';if(mui.sel>=mine.length)mui.sel=Math.max(0,mine.length-1);render()},
  fcMode:(b,v)=>{fc.mode=v;fc.flip=false;render()},
  fcFlip:()=>{fc.flip=!fc.flip;render()},
  fcIngat:()=>{fc.q.shift();fc.ok++;fc.flip=false;if(!fc.q.length)fc.done=true;render()},
  fcLupa:()=>{fc.q.push(fc.q.shift());fc.miss++;fc.flip=false;render()},
  fcAgain:()=>{fcStart(fc.sig);render()},
  fcShuffle:()=>{fcNonce++;render()},
  hzInfo:(b,v)=>{const i=v.indexOf('|');chinfo={c:v.slice(0,i),s:v.slice(i+1)};setChp()},
  hzClose:()=>{chinfo=null;setChp()},
  hzAsk:async()=>{
    if(!chinfo||chinfo.busy)return;const c=chinfo.c;chinfo.busy=true;chinfo.err='';setChp();
    try{
      const smp=await getSample();if(!smp)throw {code:'na'};
      const d=await smp.json('Beri pinyin (satu suku kata, pembacaan paling umum) dan arti singkat Bahasa Indonesia dari hanzi tunggal "'+c+'" sebagai karakter. Balas HANYA JSON: {"py":"...","id":"..."}',{modelTier:'quick'});
      if(d&&typeof d.id==='string'&&d.id){chd[c]={py:String(d.py||''),id:d.id};store.set('hsk.chars',chd)}else throw {code:'bad'};
      if(chinfo&&chinfo.c===c)chinfo.busy=false;
    }catch(e){if(chinfo&&chinfo.c===c){chinfo.busy=false;chinfo.err=(e&&e.code==='not_granted')?'Izin untuk memakai Claude ditolak.':'Arti belum berhasil dicari.'}}
    setChp();
  },
  exGen:()=>{const m=mine[mui.sel];if(!m)return;delete gen.st[m.k];gen.chain=gen.chain.then(()=>genEx(m)).catch(()=>{});refreshEx(m.k);gen.st[m.k]='run';refreshEx(m.k)}
});
$('#view').addEventListener('input',e=>{if(e.target.id==='addq'){mui.q=e.target.value;const el=$('#sugg');if(el)el.innerHTML=suggHtml()}});
function paintSug(){
  document.querySelectorAll('#sugg .sug').forEach((b,i)=>{
    const on=i===mui.sidx;
    b.classList.toggle('sel',on);
    if(on){b.setAttribute('aria-selected','true');b.scrollIntoView({block:'nearest'})}
    else b.removeAttribute('aria-selected');
  });
}
function moveSug(dir){
  const n=mui.sug.length;if(!n)return;
  const start=mui.sidx>=0?mui.sidx:(dir>0?-1:0);
  for(let k=1;k<=n;k++){
    const idx=(start+dir*k+n*2)%n;
    if(!hasMine(mui.sug[idx].w)){mui.sidx=idx;paintSug();return}
  }
}
$('#view').addEventListener('keydown',e=>{
  if(e.target.id!=='addq'||e.isComposing)return;
  if(e.key==='ArrowDown'){e.preventDefault();moveSug(1);return}
  if(e.key==='ArrowUp'){e.preventDefault();moveSug(-1);return}
  if(e.key==='Enter'){
    e.preventDefault();
    const idx=mui.sidx>=0?mui.sidx:0;
    const x=mui.sug[idx];
    if(x&&!hasMine(x.w))ACT.mAdd(null,String(idx));
  }
});
$('#view').addEventListener('change',e=>{
  const t=e.target;
  if(t.classList.contains('msel')&&t.dataset.i!==undefined)moveToDay(+t.dataset.i,+t.value);
  else if(t.id==='msz')setMsize(+t.value);
  else if(t.id==='fgrp'){mui.grp=+t.value;render()}
  else if(t.id==='fcsrc'){fcSrc=t.value;store.set('hsk.fcsrc',fcSrc);fcNonce++;render()}
  else if(t.id==='tgrp'){chinfo=null;mui.sel=Math.min(+t.value*msize,mine.length-1);mui.del='';mui.hw='';render()}
});

$('#view').addEventListener('click',e=>{const b=e.target.closest('[data-act]');if(!b)return;const a=ACT[b.dataset.act];if(a)a(b,b.dataset.v)});
$('#view').addEventListener('submit',e=>{if(e.target&&e.target.id==='auth-form'){e.preventDefault();if(typeof sbAuthAction==='function')sbAuthAction(loginTab)}});
$('#view').addEventListener('input',e=>{if(e.target.id==='sear'){dl.q=e.target.value;vocShowAll=false;const r=parse(),el=$('#dlist');if(el)el.innerHTML=r.g==='vocabulary'?vocListHtml(vocLv):dlistHtml(r.L||vocLv)}});
let shiftSolo=false;
const isShiftKey=e=>e.key==='Shift'||e.code==='ShiftLeft'||e.code==='ShiftRight';
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&mui.detail>=0){mui.detail=-1;mui.detailDel='';syncDetailModal();return}
  if(isShiftKey(e)&&!e.ctrlKey&&!e.altKey&&!e.metaKey){if(!e.repeat)shiftSolo=true}
  else shiftSolo=false;
});
document.addEventListener('keyup',e=>{
  if(!isShiftKey(e)||!shiftSolo)return;
  shiftSolo=false;
  const ae=document.activeElement,tag=ae&&ae.tagName;
  if(tag==='INPUT'||tag==='TEXTAREA'||tag==='SELECT'||(ae&&ae.isContentEditable))return;
  const q=$('#addq')||$('#sear');
  if(q)q.focus();
});
window.addEventListener('blur',()=>{shiftSolo=false});
render();


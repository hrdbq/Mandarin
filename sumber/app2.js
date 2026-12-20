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
%%NADA%%/* ---------- router ---------- */
function parse(){
  const h=(location.hash||'').replace('#','');let m;
  if(!h||h==='home'||h==='beranda')return {g:'home',nav:'home'};
  if(h==='learn')return {g:'learn',nav:'learn'};
  if((m=h.match(/^vocabulary(?:-(daftar|hafalan|flashcards|tulis))?$/)))return {g:'vocabulary',nav:'vocabulary',sub:m[1]||'daftar'};
  if((m=h.match(/^practice(?:-(kuis|nada|tulis))?$/)))return {g:'practice',nav:'practice',sub:m[1]||'kuis'};
  if(h==='progress')return {g:'progress',nav:'progress'};
  if(h==='profile')return {g:'profile',nav:'profile'};
  if(h==='login')return {g:'login',nav:'profile'};
  if((m=h.match(/^hsk([1-4])(?:-(daftar|pola|p(\d+)))?$/)))return {g:'hsk'+m[1],nav:'learn',L:+m[1],sub:m[2]?(m[3]?'pkg':m[2]):'paket',n:m[3]?+m[3]:0};
  if((m=h.match(/^hafalan(?:-(kartu|tulis))?$/)))return {g:'hafalan',nav:'vocabulary',sub:m[1]||'daftar'};
  if((m=h.match(/^pengenalan(?:-(nada|pinyin|tulis))?$/)))return {g:'pengenalan',nav:'learn',sub:m[1]||'cara'};
  return {g:'home',nav:'home'};
}
function pengTabs(cur){return '<nav class="subtabs" aria-label="Pengenalan">'+[['','Cara belajar','cara'],['-nada','Nada','nada'],['-pinyin','Pinyin','pinyin'],['-tulis','Tulis Hanzi','tulis']].map(t=>'<a href="#pengenalan'+t[0]+'"'+(cur===t[2]?' aria-current="page"':'')+'>'+t[1]+'</a>').join('')+'</nav>'}
let lastRouteKey='';
function render(){
  const locked=typeof syncState!=='undefined'&&!syncState.user;
  if(document.body)document.body.classList.toggle('auth-locked',locked);
  if(locked){
    lastRouteKey='auth';
    $('#view').innerHTML=syncState.checking
      ?'<div class="w-full max-w-md mx-auto p-6 rounded-2xl border border-[var(--line)] bg-[var(--surface)] text-center text-sm text-[var(--muted)]">Memeriksa sesi login...</div>'
      :vLogin();
    document.title='Masuk · Belajar HSK';
    if(window.lucide)lucide.createIcons();
    return;
  }
  const r=parse();let h;
  if(r.g==='home')h=vHome();
  else if(r.g==='learn')h=vLearn();
  else if(r.g==='vocabulary')h=vVocabulary(r);
  else if(r.g==='practice')h=vPractice(r);
  else if(r.g==='progress')h=vProgress();
  else if(r.g==='profile')h=vProfile();
  else if(r.g==='login')h=vLogin();
  else if(r.g==='pengenalan'){h=pengTabs(r.sub)+({cara:vCara,nada:vNada,pinyin:vPinyin,tulis:vTulisIntro}[r.sub])()}
  else if(r.g==='hafalan')h=vHafalan(r);
  else h=r.sub==='pkg'?vPkg(r):vLevel(r);
  const vw=$('#view'),rk=r.g+'|'+(r.sub||'')+'|'+(r.L||'')+'|'+(r.n||'');
  const ae=document.activeElement,fid=ae&&vw.contains(ae)&&ae.id?ae.id:'';
  let fpos=null;
  if(fid&&typeof ae.selectionStart==='number'){try{fpos=[ae.selectionStart,ae.selectionEnd]}catch(e){}}
  vw.innerHTML=h;
  if(rk!==lastRouteKey){
    lastRouteKey=rk;
    if(vw.classList){vw.classList.remove('view-enter');void vw.offsetWidth;vw.classList.add('view-enter')}
  }
  document.querySelectorAll('[data-r]').forEach(a=>{if(a.dataset.r===(r.nav||r.g))a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  $('#count').textContent=known.size+' kata hafal';
  const tt=$('#top-title');
  if(tt){const m={home:'Home',learn:'Learn',vocabulary:'Vocabulary',practice:'Practice',progress:'Progress',profile:'Profile'};tt.textContent=m[r.nav||r.g]||'Belajar HSK'}
  document.title='Belajar HSK';
  if($('#pad'))mountPad();
  if($('#hw'))mountHW();
  if(window.lucide)lucide.createIcons();
  if(typeof syncDetailModal==='function')syncDetailModal();
  if(fid){
    const fe=document.getElementById(fid);
    if(fe){
      fe.focus({preventScroll:true});
      if(fpos&&typeof fe.setSelectionRange==='function'){try{fe.setSelectionRange(fpos[0],fpos[1])}catch(e){}}
    }
  }
}
window.addEventListener('hashchange',()=>{render();window.scrollTo(0,0)});
window.addEventListener('resize',()=>{if($('#pad'))mountPad()});

/* ---------- actions ---------- */
function curPk(){const r=parse();return pkgs(r.L)[r.n-1]}
const ACT={
  say:b=>speak(b.dataset.t),
  size:(b,v)=>{size=+v;store.set('hsk.size',size);render()},
  step:(b,v)=>{ps.step=+v;render();window.scrollTo(0,0)},
  dlTp:(b,v)=>{dl.tp=v;vocShowAll=false;render()},
  playpk:()=>{const ws=curPk().words;let k=0;(function s(){if(k>=ws.length)return;const t=ws[k++].hz;speak(t,()=>setTimeout(s,500))})()},
  padPick:(b,v)=>{pad.i=+v;pad.strokes=[];render()},
  padGhost:()=>{pad.ghost=!pad.ghost;render()},
  padGuide:()=>{pad.guide=!pad.guide;pad.strokes=[];render()},
  padAnim:()=>{if(padWriter)padWriter.animateCharacter({onComplete:()=>mountPad()})},
  padSnap:()=>{pad.snap=!pad.snap;render()},
  padUndo:()=>{pad.strokes.pop();render()},
  padClear:()=>{pad.strokes=[];if(pad.guide)mountPad();else render()},
  mqAns:(b,v)=>{if(mq.ans!==null)return;const q=mq.qs[mq.idx];mq.ans=+v;if(q.opts[mq.ans].hz===q.w.hz){mq.score++;known.add(q.w.k)}else{mq.wrong.push(q.w);known.delete(q.w.k)}saveKnown();render()},
  mqNext:()=>{mq.idx++;mq.ans=null;if(mq.idx>=mq.qs.length)mq.done=true;render()},
  mqRestart:()=>{const r=parse();if(r.g==='practice')startPracQuiz(pracLv,true);else mqStart(r.L,curPk());render()},
  vocLv:(b,v)=>{vocLv=+v;vocShowAll=false;store.set('hsk.voclv',vocLv);dl.q='';dl.tp='';render()},
  vocMore:()=>{vocShowAll=true;render()},
  togKnown:(b,v)=>{if(known.has(v))known.delete(v);else known.add(v);saveKnown();render()},
  togMineVoc:(b,v)=>{const p=v.indexOf('|'),hz=v.slice(0,p),pyv=v.slice(p+1),mkv='m:'+v,idx=mine.findIndex(m=>m.k===mkv);if(idx>=0){mine.splice(idx,1);saveMine();render();return}const hit=allWords().find(x=>x.w.hz===hz&&x.w.py===pyv);if(hit){addMine({k:mkv,hz:hit.w.hz,py:hit.w.py,id:hit.w.id,ex:hit.w.ex,L:hit.L})}},
  vocWrite:(b,v)=>{const p=v.indexOf('|'),L=+v.slice(0,p),rest=v.slice(p+1),q=rest.indexOf('|'),hz=rest.slice(0,q),pyv=rest.slice(q+1);const w=LVD[L]&&LVD[L].words.find(x=>x.hz===hz&&x.py===pyv);if(!w)return;vocWriteWord=w;pad.list=chars([w]);pad.i=0;pad.strokes=[];pad.src='voc:'+w.k;location.hash='#vocabulary-tulis'},
  pracLv:(b,v)=>{pracLv=+v;store.set('hsk.praclv',pracLv);startPracQuiz(pracLv,true);render()},
  pracNew:()=>{startPracQuiz(pracLv,false);render()},
  pracWMode:(b,v)=>{pracWriteMode=v;render()},
  setTheme:(b,v)=>{applyTheme(v);render()},
  setMsize:(b,v)=>{setMsize(+v)},
  sbLogin:()=>sbAuthAction('login'),
  sbSignup:()=>sbAuthAction('signup'),
  sbMagic:()=>sbAuthAction('magic'),
  sbSync:()=>syncNow('merge'),
  sbLogout:()=>sbLogout(),
  loginTab:(b,v)=>{loginTab=v;if(typeof syncState!=='undefined')syncState.msg='';render()},
  togglePass:()=>{showPass=!showPass;render()},
  nqAns:(b,v)=>{if(nq.res)return;const n=+v;nq.total++;const ok=n===nq.cur[1];if(ok)nq.score++;nq.res={ok,pick:n};render()},
  nqNext:()=>{nqNew();render();speak(nq.cur[0])},
  nqRepeat:()=>speak(nq.cur[0]),
  expProg:()=>{
    const keys=['hsk.known','hsk.size','hsk.mine','hsk.mine.v','hsk.msize','hsk.chars','hsk.exs'];
    const data={};
    keys.forEach(k=>{const v=localStorage.getItem(k);if(v!==null)data[k]=JSON.parse(v)});
    const blob=new Blob([JSON.stringify({app:'belajar-hsk',version:1,exportedAt:new Date().toISOString(),data},null,2)],{type:'application/json'});
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);
    a.download='belajar-hsk-backup-'+new Date().toISOString().slice(0,10)+'.json';
    a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000);
    const m=$('#backup-msg');if(m)m.textContent='File backup berhasil diunduh ('+Object.keys(data).length+' data tersimpan).';
  },
  impProg:()=>{
    const inp=$('#impfile');if(!inp)return;
    inp.onchange=()=>{
      const f=inp.files&&inp.files[0];if(!f)return;
      const rd=new FileReader();
      rd.onload=()=>{
        try{
          const parsed=JSON.parse(String(rd.result||''));
          const payload=parsed&&parsed.data&&typeof parsed.data==='object'?parsed.data:parsed;
          const allowed=['hsk.known','hsk.size','hsk.mine','hsk.mine.v','hsk.msize','hsk.chars','hsk.exs'];
          let count=0;
          allowed.forEach(k=>{if(k in payload){localStorage.setItem(k,JSON.stringify(payload[k]));count++}});
          if(!count)throw new Error('Tidak ada data HSK yang valid di file ini.');
          alert('Berhasil memulihkan '+count+' data progres. Halaman akan dimuat ulang.');
          location.reload();
        }catch(err){
          const m=$('#backup-msg');if(m)m.textContent='Gagal import: '+(err&&err.message?err.message:'format JSON tidak valid.');
        }
      };
      rd.readAsText(f);
      inp.value='';
    };
    inp.click();
  }
};

/* ---------- hafalan: kata yang kamu masukkan sendiri ---------- */
let mine=store.get('hsk.mine',[]);if(!Array.isArray(mine))mine=[];
if(store.get('hsk.mine.v',1)<2){mine.reverse();store.set('hsk.mine',mine);store.set('hsk.mine.v',2)}
const saveMine=()=>store.set('hsk.mine',mine);
let msize=+store.get('hsk.msize',10);if(!(msize>=1&&msize<=50))msize=10;
const grpN=()=>Math.max(1,Math.ceil(mine.length/msize));
const grpOf=i=>Math.floor(i/msize);
const deckOf=()=>mui.grp<0?mine:mine.slice(mui.grp*msize,(mui.grp+1)*msize);
function reorder(fn){const it=mine[mui.sel];fn();saveMine();mui.sel=Math.max(0,mine.indexOf(it))}
const mui={q:'',sel:0,del:'',hw:'',sug:[],ord:false,grp:-1,hom:'',detail:-1,detailDel:''};
const fc={sig:'',q:[],flip:false,mode:'hz',ok:0,miss:0,total:0,done:false};
const HANRE=/[一-鿿]/;
const mkey=w=>'m:'+w.hz+'|'+w.py;
const hasMine=w=>mine.some(m=>m.k===mkey(w));
const spy=s=>String(s).toLowerCase().replace(/u:/g,'v').normalize('NFD').replace(/u\u0308/g,'v').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');
let ALLW=null;

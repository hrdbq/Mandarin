/* ---------- helpers ---------- */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const MARK={'ā':1,'á':2,'ǎ':3,'à':4,'ē':1,'é':2,'ě':3,'è':4,'ī':1,'í':2,'ǐ':3,'ì':4,'ō':1,'ó':2,'ǒ':3,'ò':4,'ū':1,'ú':2,'ǔ':3,'ù':4,'ǖ':1,'ǘ':2,'ǚ':3,'ǜ':4};
function toneOf(s){for(const c of s.toLowerCase()){if(MARK[c])return MARK[c]}return 0}
const py=p=>String(p||'').split(' ').map(s=>{
  const t=toneOf(s);
  if(!t)return '<span class="t0">'+esc(s)+'</span>';
  const m=s.match(/^(.*?)([.,?!;:，。？！、""''（）()]*)$/);
  return '<span class="t'+t+'">'+esc(m[1])+'<sup class="tn">'+t+'</sup>'+esc(m[2])+'</span>';
}).join(' ');
const HAN_C=/[\u4e00-\u9fff]/;
function hzTone(hz,pys,hlTarget){
  const cs=Array.from(String(hz||''));
  const sy=String(pys||'').replace(/[.,?!;:，。？！、""''（）()]/g,' ').trim().split(/\s+/).filter(Boolean);
  const hanN=cs.filter(c=>HAN_C.test(c)).length;
  const match=hanN>0&&sy.length===hanN;
  const hit=new Array(cs.length).fill(false);
  if(hlTarget){const t=Array.from(String(hlTarget));for(let i=0;i+t.length<=cs.length;i++){let m=true;for(let j=0;j<t.length;j++)if(cs[i+j]!==t[j]){m=false;break}if(m){for(let j=0;j<t.length;j++)hit[i+j]=true;i+=t.length-1}}}
  let k=0;
  return cs.map((c,i)=>{
    let out=esc(c);
    if(HAN_C.test(c)){
      const t=match?toneOf(sy[k]):(sy.length===1?toneOf(sy[0]):-1);
      k++;
      if(t>=0)out='<span class="t'+t+'">'+out+'</span>';
    }
    return hit[i]?'<span class="hl">'+out+'</span>':out;
  }).join('');
}
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}if(k!=='hsk.lastSync'&&typeof schedulePush==='function')schedulePush()}};
const known=new Set(store.get('hsk.known',[]));
const saveKnown=()=>store.set('hsk.known',Array.from(known));
let size=store.get('hsk.size',8);if([4,6,8,10,12].indexOf(size)<0)size=8;
const SPK='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3zm13.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>';
const TTS='speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
let zhVoice=null;
function pickVoice(){if(!TTS)return;try{const v=speechSynthesis.getVoices();zhVoice=v.find(x=>/^zh[-_]CN/i.test(x.lang))||v.find(x=>/^zh/i.test(x.lang))||null}catch(e){}}
if(TTS){pickVoice();try{speechSynthesis.onvoiceschanged=pickVoice}catch(e){}}
function speak(text,cb){
  if(!TTS){if(cb)cb();return}
  try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='zh-CN';if(zhVoice)u.voice=zhVoice;u.rate=.8;if(cb){u.onend=cb;u.onerror=cb}speechSynthesis.speak(u)}catch(e){if(cb)cb()}
}
const spkBtn=(t,x)=>TTS?'<button type="button" class="spk" data-act="say" data-t="'+esc(t)+'" aria-label="Dengarkan"'+(x||'')+'>'+SPK+'</button>':'';
const chips=(cur,act,opts)=>'<div class="chips" role="group">'+opts.map(o=>'<button class="chip'+(cur===o[0]?' on':'')+'" data-act="'+act+'" data-v="'+o[0]+'" aria-pressed="'+(cur===o[0])+'">'+o[1]+'</button>').join('')+'</div>';

/* ---------- words ---------- */
const TOPIC={sal:'Sapaan & sopan santun',org:'Orang & keluarga',tny:'Kata tanya & penunjuk',ang:'Angka & penggolong',wak:'Waktu',keg:'Kegiatan',mak:'Makanan & minuman',tmp:'Tempat & benda',skl:'Sekolah & pekerjaan',sif:'Sifat',alm:'Alam & cuaca',tbh:'Kata bantu & tata bahasa',ark:'Arah & posisi',wrn:'Warna & pakaian',tub:'Tubuh & kesehatan',olh:'Olahraga & hobi',trn:'Transportasi',lain:'Kosakata pilihan'};
const TORD=Object.keys(TOPIC);
const mk=(a,L)=>({hz:a[0],k:L>=3?a[0]+'@'+L:a[0],py:a[1],id:a[2],pos:a[3],tp:a[4],ex:a[5]?[a[5],a[6],a[7]]:null});
function findEx(w){
  if(w.ex)return w.ex;
  for(const p of PAT){for(const e of p.ex){if(e[0].indexOf(w.hz)>=0)return e}}
  for(const d of DLG){for(const l of d.b){if(l[1].indexOf(w.hz)>=0)return [l[1],l[2],l[3]]}}
  return null;
}
const uq=ws=>{const c={};ws.forEach(w=>{c[w.k]=(c[w.k]||0)+1;if(c[w.k]>1)w.k+='#'+c[w.k]});return ws};
const LVD={
  1:{words:window.__W1.map(a=>mk(a,1)),full:true,target:300,cum:300},
  2:{words:uq(window.__W2.map(a=>mk(a,2))),full:true,target:200,cum:500},
  3:{words:uq(window.__W3.map(a=>mk(a,3))),full:true,target:500,cum:1000},
  4:{words:window.__W4.map(a=>mk(a,4)),full:true,own:true,target:2096,cum:2000}
};
const pkgCache={};
function pkgs(L){
  const key=L+'-'+size;if(pkgCache[key])return pkgCache[key];
  const ws=LVD[L].words.map((w,i)=>({w,i})).sort((a,b)=>(TORD.indexOf(a.w.tp)-TORD.indexOf(b.w.tp))||(a.i-b.i)).map(x=>x.w);
  const out=[];
  for(let i=0;i<ws.length;i+=size){
    const g=ws.slice(i,i+size),cnt={};g.forEach(w=>cnt[w.tp]=(cnt[w.tp]||0)+1);
    const top=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a])[0];
    out.push({n:out.length+1,words:g,topic:cnt[top]*2>=g.length?TOPIC[top]:'Campuran'});
  }
  return pkgCache[key]=out;
}
const knownCount=L=>LVD[L].words.filter(w=>known.has(w.k)).length;
const chars=ws=>{const seen=new Set(),o=[];ws.forEach(w=>{const cs=Array.from(w.hz),sy=w.py.split(' ');cs.forEach((c,k)=>{if(/[一-鿿]/.test(c)&&!seen.has(c)){seen.add(c);o.push({c,py:sy.length===cs.length?sy[k]:w.py,id:w.id,from:w.hz})}})});return o};
const hlEx=(s,hz)=>{const e=esc(s),h=esc(hz);return e.split(h).join('<span class="hl">'+h+'</span>')};

/* ---------- writing pad ---------- */
const pad={list:[],i:0,ghost:true,snap:true,guide:true,strokes:[]};
let padWriter=null;
function fixStroke(st){
  if(!st||st.length<3)return st;
  const p0=st[0],p1=[st[st.length-1][0],st[st.length-1][1]];
  const dx=p1[0]-p0[0],dy=p1[1]-p0[1],len=Math.hypot(dx,dy);
  if(len<0.05)return st;
  let maxD=0;
  for(let i=1;i<st.length-1;i++){
    const d=Math.abs(dy*st[i][0]-dx*st[i][1]+p1[0]*p0[1]-p1[1]*p0[0])/len;
    if(d>maxD)maxD=d;
  }
  const isHoriz=Math.abs(dy)<len*0.16,isVert=Math.abs(dx)<len*0.16;
  if((isHoriz||isVert)&&maxD<0.038){
    if(isHoriz)p1[1]=p0[1];
    else p1[0]=p0[0];
    return [p0,p1];
  }
  const dec=[p0];
  let last=p0;
  for(let i=1;i<st.length-1;i++){
    if(Math.hypot(st[i][0]-last[0],st[i][1]-last[1])>=0.045){dec.push(st[i]);last=st[i]}
  }
  if(Math.hypot(p1[0]-last[0],p1[1]-last[1])<0.025&&dec.length>1)dec[dec.length-1]=p1;
  else dec.push(p1);
  let cur=dec;
  for(let pass=0;pass<2;pass++){
    if(cur.length<3)break;
    const out=[p0];
    for(let i=1;i<cur.length-1;i++){
      out.push([(cur[i-1][0]+cur[i][0]*2+cur[i+1][0])/4,(cur[i-1][1]+cur[i][1]*2+cur[i+1][1])/4]);
    }
    out.push(p1);
    cur=out;
  }
  return cur;
}
function padHtml(){
  const cur=pad.list[pad.i];
  const btns=pad.guide
    ?'<button class="btn" data-act="padGhost" aria-pressed="'+pad.ghost+'">Bayangan: '+(pad.ghost?'nyala':'mati')+'</button><button class="btn" data-act="padGuide" aria-pressed="true">Mode: Terpandu</button><button class="btn" data-act="padAnim">Lihat urutan</button><button class="btn warn" data-act="padClear">Ulangi</button>'
    :'<button class="btn" data-act="padGhost" aria-pressed="'+pad.ghost+'">Bayangan: '+(pad.ghost?'nyala':'mati')+'</button><button class="btn" data-act="padGuide" aria-pressed="false">Mode: Bebas</button><button class="btn" data-act="padSnap" aria-pressed="'+pad.snap+'">Rapikan garis: '+(pad.snap?'nyala':'mati')+'</button><button class="btn" data-act="padUndo">Batalkan</button><button class="btn warn" data-act="padClear">Hapus</button>';
  return '<div class="picker" id="picker">'+pad.list.map((c,k)=>'<button class="'+(k===pad.i?'on':'')+'" data-act="padPick" data-v="'+k+'" aria-label="Karakter '+esc(c.c)+'">'+esc(c.c)+'</button>').join('')+'</div>'
   +'<div class="pad field" id="pad"><div class="ghost'+(pad.ghost?'':' off')+'" id="ghost">'+esc(cur.c)+'</div><canvas id="cv" aria-label="Area menulis"></canvas><div id="hw-pad" style="position:absolute;inset:0;display:grid;place-items:center"></div></div>'
   +'<div class="row split"><span class="note">Goresan: <b id="sc">0</b></span><div class="row">'+spkBtn(cur.from||cur.c)+btns+'</div></div>'
   +'<p class="note muted" id="pad-msg" style="margin:0">'+(pad.guide?'Tulis mengikuti arah goresan. Jika sesuai, bayangan otomatis berubah jadi hitam satu per satu.':'Mode bebas: tulis bebas di atas kanvas.')+'</p>'
   +'<div class="row"><span class="hz" style="font-size:2rem">'+hzTone(cur.c,cur.py)+'</span><div><div class="pinyin">'+py(cur.py)+'</div><div class="muted">'+esc(cur.id)+'</div></div></div>';
}
function mountPad(){
  const padEl=$('#pad'),cv=$('#cv'),hwEl=$('#hw-pad');if(!padEl||!cv)return;
  const s=padEl.clientWidth,d=window.devicePixelRatio||1;
  const g=$('#ghost');if(g)g.style.fontSize=(s*.74)+'px';
  const st=getComputedStyle(document.documentElement);
  const ink=st.getPropertyValue('--ink').trim()||'#000';
  const outlineCol=st.getPropertyValue('--line-strong').trim()||'#ccc';
  const accentCol=st.getPropertyValue('--accent').trim()||'#B1223F';
  padWriter=null;
  const mountFree=()=>{
    if(hwEl)hwEl.style.display='none';
    cv.style.display='block';
    if(g)g.style.display='';
    cv.width=Math.round(s*d);cv.height=Math.round(s*d);
    const ctx=cv.getContext('2d');
    function redraw(){
      ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,cv.width,cv.height);
      ctx.setTransform(d,0,0,d,0,0);ctx.lineCap='round';ctx.lineJoin='round';ctx.strokeStyle=ink;ctx.fillStyle=ink;ctx.lineWidth=Math.max(5,s*.035);
      pad.strokes.forEach(st=>{
        if(st.length===1){ctx.beginPath();ctx.arc(st[0][0]*s,st[0][1]*s,ctx.lineWidth/2,0,Math.PI*2);ctx.fill();return}
        ctx.beginPath();ctx.moveTo(st[0][0]*s,st[0][1]*s);
        if(st.length===2){ctx.lineTo(st[1][0]*s,st[1][1]*s)}
        else{
          for(let i=1;i<st.length-1;i++){
            const mx=(st[i][0]+st[i+1][0])*s/2,my=(st[i][1]+st[i+1][1])*s/2;
            ctx.quadraticCurveTo(st[i][0]*s,st[i][1]*s,mx,my);
          }
          ctx.lineTo(st[st.length-1][0]*s,st[st.length-1][1]*s);
        }
        ctx.stroke();
      });
      const sc=$('#sc');if(sc)sc.textContent=pad.strokes.length;
    }
    const pt=e=>{const r=cv.getBoundingClientRect();return [(e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height]};
    let cur=null;
    cv.addEventListener('pointerdown',e=>{e.preventDefault();try{cv.setPointerCapture(e.pointerId)}catch(x){}cur=[pt(e)];pad.strokes.push(cur);redraw()});
    cv.addEventListener('pointermove',e=>{if(!cur)return;cur.push(pt(e));redraw()});
    const end=()=>{if(cur&&pad.snap&&pad.strokes.length){pad.strokes[pad.strokes.length-1]=fixStroke(cur);redraw()}cur=null};
    cv.addEventListener('pointerup',end);cv.addEventListener('pointercancel',end);
    redraw();
  };
  if(pad.guide&&hwEl&&typeof loadHW==='function'){
    const curCh=pad.list[pad.i];
    cv.style.display='none';
    if(g)g.style.display='none';
    hwEl.style.display='grid';
    hwEl.innerHTML='';
    loadHW(ok=>{
      if($('#hw-pad')!==hwEl)return;
      if(!ok){const m=$('#pad-msg');if(m)m.textContent='Mode terpandu butuh koneksi internet. Beralih ke kanvas bebas.';mountFree();return}
      try{
        const sc=$('#sc');if(sc)sc.textContent='0';
        const wr=HanziWriter.create(hwEl,curCh.c,{
          width:s,height:s,padding:Math.round(s*.08),
          showOutline:pad.ghost,showCharacter:false,
          strokeColor:ink,outlineColor:outlineCol,drawingColor:ink,
          highlightColor:accentCol,radicalColor:ink,
          drawingWidth:Math.max(12,Math.round(s*.055)),
          strokeAnimationSpeed:1.2,delayBetweenStrokes:200,
          onLoadCharDataError:()=>{const m=$('#pad-msg');if(m)m.textContent='Data goresan tidak tersedia, beralih ke kanvas bebas.';mountFree()}
        });
        padWriter=wr;
        wr.quiz({
          leniency:1.35,showHintAfterMisses:2,highlightOnComplete:true,
          onCorrectStroke:d=>{const sc2=$('#sc');if(sc2)sc2.textContent=d.strokeNum+1},
          onComplete:()=>{const m=$('#pad-msg');if(m)m.textContent='Selesai! Semua goresan tepat.'}
        });
      }catch(e){mountFree()}
    });
  }else{
    mountFree();
  }
  const on=document.querySelector('#picker .on');if(on&&on.scrollIntoView){try{on.scrollIntoView({block:'nearest',inline:'center'})}catch(e){}}
}

/* ---------- mini quiz ---------- */
const mq={key:'',qs:[],idx:0,score:0,ans:null,wrong:[],done:false};
function mqStart(L,pk){
  const pool=LVD[L].words,ws=shuffle(pk.words);
  mq.qs=ws.map((w,k)=>{
    const o=shuffle(pool.filter(x=>x.hz!==w.hz&&x.id!==w.id)).slice(0,3);
    return {w,type:k%2?'id-hz':'hz-id',opts:shuffle([w].concat(o))};
  });
  mq.idx=0;mq.score=0;mq.ans=null;mq.wrong=[];mq.done=false;mq.L=L;mq.key=L+'-'+(pk.n||'p')+'-'+size;
}

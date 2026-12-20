/* ---------- Supabase Cloud Sync ---------- */
const SB_URL='https://qjpkxvaeagkfbxbjbduw.supabase.co';
const SB_KEY='sb_publishable_l2SXqHQHFpz9U6L9WP2trA_raddbIjO';
const SYNC_KEYS=['hsk.known','hsk.size','hsk.mine','hsk.mine.v','hsk.msize','hsk.chars','hsk.exs','hsk.theme'];
var sb=(window.supabase&&typeof window.supabase.createClient==='function')?window.supabase.createClient(SB_URL,SB_KEY):null;
var syncState={user:null,checking:!!sb,busy:false,msg:'',lastSync:store.get('hsk.lastSync','')};
var pushTimer=null,syncPaused=false;

function collectLocalData(){
  const out={};
  SYNC_KEYS.forEach(k=>{const v=localStorage.getItem(k);if(v!==null){try{out[k]=JSON.parse(v)}catch(e){}}});
  return out;
}

function applyMergedData(data){
  syncPaused=true;
  try{
    SYNC_KEYS.forEach(k=>{if(k in data)localStorage.setItem(k,JSON.stringify(data[k]))});
    known.clear();
    store.get('hsk.known',[]).forEach(x=>known.add(x));
    const nm=store.get('hsk.mine',[]);
    if(Array.isArray(nm)){mine.length=0;nm.forEach(x=>mine.push(x))}
    const ns=+store.get('hsk.size',size);if([4,6,8,10,12].indexOf(ns)>=0)size=ns;
    const nms=+store.get('hsk.msize',msize);if(nms>=1&&nms<=50)msize=nms;
    const nt=store.get('hsk.theme','system');applyTheme(nt,true);
    if(typeof exs!=='undefined'){const ne=store.get('hsk.exs',{});if(ne&&typeof ne==='object')Object.assign(exs,ne)}
    if(typeof chd!=='undefined'){const nc=store.get('hsk.chars',{});if(nc&&typeof nc==='object')Object.assign(chd,nc)}
  }finally{syncPaused=false}
}

function mergeProgress(local,remote){
  const merged=Object.assign({},remote,local);
  const lk=Array.isArray(local['hsk.known'])?local['hsk.known']:[];
  const rk=Array.isArray(remote['hsk.known'])?remote['hsk.known']:[];
  merged['hsk.known']=Array.from(new Set(rk.concat(lk)));

  const lm=Array.isArray(local['hsk.mine'])?local['hsk.mine']:[];
  const rm=Array.isArray(remote['hsk.mine'])?remote['hsk.mine']:[];
  const seen=new Set();
  const mm=[];
  lm.concat(rm).forEach(m=>{
    if(!m||!m.hz)return;
    const id=m.k||(m.hz+'|'+(m.py||''));
    if(seen.has(id))return;
    seen.add(id);mm.push(m);
  });
  merged['hsk.mine']=mm;
  merged['hsk.mine.v']=2;

  if(local['hsk.chars']||remote['hsk.chars'])merged['hsk.chars']=Object.assign({},remote['hsk.chars']||{},local['hsk.chars']||{});
  if(local['hsk.exs']||remote['hsk.exs'])merged['hsk.exs']=Object.assign({},remote['hsk.exs']||{},local['hsk.exs']||{});
  return merged;
}

async function syncNow(mode){
  if(!sb||!syncState.user||syncState.busy)return;
  syncState.busy=true;syncState.msg='Menyinkronkan...';
  if(parse().g==='profile')render();
  try{
    const uid=syncState.user.id;
    const local=collectLocalData();
    if(mode==='push'){
      const {error}=await sb.from('user_progress').upsert({user_id:uid,data:local,updated_at:new Date().toISOString()});
      if(error)throw error;
    }else{
      const {data:row,error}=await sb.from('user_progress').select('data,updated_at').eq('user_id',uid).maybeSingle();
      if(error)throw error;
      if(row&&row.data){
        const merged=mergeProgress(local,row.data);
        applyMergedData(merged);
        const {error:upErr}=await sb.from('user_progress').upsert({user_id:uid,data:merged,updated_at:new Date().toISOString()});
        if(upErr)throw upErr;
      }else{
        const {error:upErr}=await sb.from('user_progress').upsert({user_id:uid,data:local,updated_at:new Date().toISOString()});
        if(upErr)throw upErr;
      }
    }
    syncState.lastSync=new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'});
    store.set('hsk.lastSync',syncState.lastSync);
    syncState.msg='Tersinkronisasi ('+syncState.lastSync+')';
  }catch(err){
    syncState.msg='Gagal sync: '+(err&&err.message?err.message:'cek koneksi atau tabel Supabase.');
  }finally{
    syncState.busy=false;
    if(mode!=='push'||parse().g==='profile')render();
  }
}

function schedulePush(){
  if(syncPaused||typeof sb==='undefined'||!sb||typeof syncState==='undefined'||!syncState.user)return;
  clearTimeout(pushTimer);
  pushTimer=setTimeout(()=>syncNow('push'),1200);
}

async function sbAuthAction(kind){
  if(!sb){syncState.msg='Library Supabase gagal dimuat (cek koneksi internet).';render();return}
  const email=($('#sb-email')?$('#sb-email').value:'').trim();
  const pass=($('#sb-pass')?$('#sb-pass').value:'');
  if(!email){syncState.msg='Masukkan alamat email terlebih dahulu.';render();return}
  syncState.busy=true;syncState.msg='Memproses...';render();
  try{
    if(kind==='magic'){
      const {error}=await sb.auth.signInWithOtp({email,options:{emailRedirectTo:location.origin+location.pathname}});
      if(error)throw error;
      syncState.msg='Link login sudah dikirim ke '+email+'. Cek inbox/spam emailmu.';
    }else if(kind==='signup'){
      if(pass.length<6)throw new Error('Password minimal 6 karakter.');
      const {data,error}=await sb.auth.signUp({email,password:pass,options:{emailRedirectTo:location.origin+location.pathname}});
      if(error)throw error;
      if(data.session){syncState.user=data.user;await syncNow('merge');if(parse().g==='login')location.hash='#home';return}
      syncState.msg='Akun dibuat. Cek email '+email+' untuk konfirmasi (jika diminta), lalu Masuk.';
    }else{
      if(!pass)throw new Error('Masukkan password untuk login.');
      const {data,error}=await sb.auth.signInWithPassword({email,password:pass});
      if(error)throw error;
      syncState.user=data.user;
      syncState.busy=false;
      await syncNow('merge');
      if(parse().g==='login')location.hash='#home';
      return;
    }
  }catch(err){
    syncState.msg='Gagal: '+(err&&err.message?err.message:'terjadi kesalahan.');
  }finally{
    syncState.busy=false;
    render();
  }
}

async function sbLogout(){
  if(!sb)return;
  await sb.auth.signOut();
  syncState.user=null;
  syncState.msg='Berhasil keluar dari akun.';
  render();
}

var lastPullAt=0;
function autoPull(){
  if(!sb||!syncState.user||syncState.busy)return;
  const now=Date.now();
  if(now-lastPullAt<15000)return;
  lastPullAt=now;
  syncNow('merge');
}
if(typeof document!=='undefined'&&document.addEventListener){
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)autoPull()});
}
if(typeof window!=='undefined'&&window.addEventListener){
  window.addEventListener('focus',autoPull);
}
if(sb){
  sb.auth.getSession().then(({data})=>{
    syncState.checking=false;
    if(data&&data.session&&data.session.user){
      syncState.user=data.session.user;
      syncNow('merge');
    }else{
      render();
    }
  }).catch(()=>{syncState.checking=false;render()});
  sb.auth.onAuthStateChange((_ev,session)=>{
    syncState.checking=false;
    const u=session&&session.user?session.user:null;
    const changed=(u&&u.id)!==(syncState.user&&syncState.user.id);
    syncState.user=u;
    if(u&&changed)syncNow('merge');
    else if(!u&&changed)render();
  });
}

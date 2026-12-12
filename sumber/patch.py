import re

def sub(s, old, new, count=1):
    assert old in s, 'NOT FOUND: ' + old[:80]
    return s.replace(old, new) if count == 0 else s.replace(old, new, count)

# ---------------- app1.js ----------------
p = 'app1.js'
s = open(p, encoding='utf-8').read()
s = sub(s, "tbh:'Kata bantu & tata bahasa',lain:'Kosakata pilihan'",
        "tbh:'Kata bantu & tata bahasa',ark:'Arah & posisi',wrn:'Warna & pakaian',tub:'Tubuh & kesehatan',olh:'Olahraga & hobi',trn:'Transportasi',lain:'Kosakata pilihan'")
s = sub(s, "const mk=a=>({hz:a[0],py:a[1],id:a[2],pos:a[3],tp:a[4],ex:a[5]?[a[5],a[6],a[7]]:null});",
        "const mk=(a,L)=>({hz:a[0],k:L>=3?a[0]+'@'+L:a[0],py:a[1],id:a[2],pos:a[3],tp:a[4],ex:a[5]?[a[5],a[6],a[7]]:null});")
s, n = re.subn(r"const LVD=\{.*?\n\};", """const LVD={
  1:{words:window.__W1.map(a=>mk(a,1)),full:true,target:300,cum:300},
  2:{words:window.__W2.map(a=>mk(a,2)),full:true,target:200,cum:500},
  3:{words:window.__W3.map(a=>mk(a,3)),full:true,target:500,cum:1000},
  4:{words:window.__W4.map(a=>mk(a,4)),full:false,own:true,target:487,cum:2000}
};""", s, flags=re.S)
assert n == 1
s = sub(s, "known.has(w.hz)", "known.has(w.k)", 0)
open(p, 'w', encoding='utf-8').write(s)

# ---------------- app2.js ----------------
p = 'app2.js'
s = open(p, encoding='utf-8').read()
STD = """const lvTitle=L=>L<=3?LV[L-1].judul:'Menuju Menengah';
const STD={1:'Daftar HSK 1 mengikuti standar baru (300 kata) dari ringkasan Outline Resmi Desember 2025 oleh GoEast Mandarin. Materimu yang berisi 150 kata setara standar lama (HSK 2.0). Cek kembali di chinesetest.cn sebelum ujian.',2:'Daftar HSK 2 mengikuti standar baru: 200 kata resmi di atas HSK 1 (kumulatif 500). Di sini tampil 198 entri karena 过 dan 花 muncul dua kali di daftar resmi dan digabung. Empat entri tambahan (2级-Extra) berupa pemakaian baru kata HSK 1 dan tidak dimasukkan.',3:'Daftar HSK 3 mengikuti standar baru: 500 kata resmi di atas HSK 2 (kumulatif 1.000). Di sini tampil 499 entri karena 得 (dé dan děi) digabung. Tujuh entri tambahan (3级-Extra) berupa pemakaian baru kata level sebelumnya dan tidak dimasukkan.',4:'<b>Daftar HSK 4 berasal dari file 500 kata inti yang kamu kirim</b>, dengan arti Bahasa Indonesia dari file itu yang sebagian saya rapikan. Di sini tampil 487 entri: 12 kata yang muncul dua kali di file digabung, dan 提高了 dilewati karena 提高 sudah ada. 217 dari 487 kata ini juga ada di HSK 1–3. Daftar ini belum saya cocokkan dengan Outline resmi, sedangkan standar baru HSK 4 sekitar 1.000 kata baru, jadi ini baru sebagian. Pinyin yang saya perbaiki: fǒuzzé jadi fǒu zé, qítá jadi qí tā, gàosù jadi gào su, zhídé jadi zhí de. Arti 兴奋 dan 辛苦 yang keliru di file juga saya betulkan.'};"""
s = re.sub(r"const STD='.*?';", lambda m: STD, s, count=1, flags=re.S)
assert 'const lvTitle' in s
s = sub(s, "HSK 1 di sini sudah memakai daftar baru. HSK 2 dan 3 masih berisi kata pilihan sampai daftar resminya dimuat.",
        "HSK 1 sampai 3 di sini memakai daftar baru dari ringkasan Outline Resmi Desember 2025. HSK 4 memakai 487 entri dari file kata inti yang kamu kirim.")
s = sub(s, "[1,2,3].forEach(L=>{const t=LVD[L]", "[1,2,3,4].forEach(L=>{const t=LVD[L]")
s = sub(s, "['一','二','三'][L-1]+'</span><div><h3>HSK '+L+'</h3><p>'+LV[L-1].judul+'</p>",
        "['一','二','三','四'][L-1]+'</span><div><h3>HSK '+L+'</h3><p>'+lvTitle(L)+'</p>")
s = sub(s, "<h2>HSK '+L+' · '+LV[L-1].judul+'</h2>", "<h2>HSK '+L+' · '+lvTitle(L)+'</h2>")
s = sub(s, "<span>Kata di aplikasi <b>'+tot+'</b> dari target <b>'+D.target.toLocaleString('id-ID')+'</b></span>",
        "'+(D.own?'<span>Kata inti dari daftarmu <b>'+tot+'</b></span><span>Standar baru HSK 4 sekitar <b>1.000</b> kata baru, kumulatif <b>'+D.cum.toLocaleString('id-ID')+'</b></span>':'<span>Kata baru di level ini <b>'+tot+'</b> dari <b>'+D.target.toLocaleString('id-ID')+'</b> pada daftar resmi</span><span>Kumulatif standar baru <b>'+D.cum.toLocaleString('id-ID')+'</b></span>')+'")
s = sub(s, "(D.full?STD:'<b>Daftar resmi HSK '+L+' belum dimuat.</b> Yang tersedia baru '+tot+' kata pilihan dari target '+D.target.toLocaleString('id-ID')+'. Paket, latihan, dan menulis tetap bisa dipakai untuk kata-kata ini.')", "STD[L]")
s = sub(s, "known.has(w.hz)", "known.has(w.k)", 0)
s = sub(s, "known.add(q.w.hz)", "known.add(q.w.k)")
s = sub(s, "known.delete(q.w.hz)", "known.delete(q.w.k)")
s = sub(s, "hsk([123])", "hsk([1-4])")
s = sub(s, "function patHtml(L){\n  const list=PAT.filter(p=>p.lv===L);\n",
        "function patHtml(L){\n  const list=PAT.filter(p=>p.lv===L);\n  if(!list.length)return '<div class=\"empty\">Pola kalimat untuk HSK '+L+' belum tersedia.</div>';\n")
open(p, 'w', encoding='utf-8').write(s)

# ---------------- extra.css ----------------
p = 'extra.css'
s = open(p, encoding='utf-8').read()
s = sub(s, "grid-template-columns:repeat(4,1fr);max-width:792px", "grid-template-columns:repeat(5,1fr);max-width:792px")
s += "\n.tone>div{min-width:0}\n.tone{grid-template-columns:auto minmax(0,1fr)}\n.tone .row{gap:6px 10px}\n.tone .icon svg{width:18px;height:18px}\n"
open(p, 'w', encoding='utf-8').write(s)
print('patched ok')

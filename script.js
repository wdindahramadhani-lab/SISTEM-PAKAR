/* ==========================================================
   4. JAVASCRIPT (inferensi FC / CF / DS + antarmuka)
   ========================================================== */
const $=s=>document.querySelector(s),esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DX={},GN={};D.dx.forEach(d=>DX[d.k]=d);D.gj.forEach(g=>GN[g.k]=g.n);
const ALL=D.dx.map(d=>d.k),ikon=k=>DX[k].c=='Hama'?'🐛':'🦠';
const tabs=[['beranda','🏠 Beranda'],['konsultasi','🩺 Konsultasi'],['hp','🦠 Hama dan Penyakit'],['gejala','🔎 Gejala'],['aturan','⛓️ Aturan']];
$('#nav').innerHTML=tabs.map(t=>`<button data-t="${t[0]}" onclick="go('${t[0]}')">${t[1]}</button>`).join('');
function go(t){document.querySelectorAll('.page').forEach(p=>p.classList.toggle('on',p.id=='p-'+t));document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.dataset.t==t));scrollTo(0,0)}
/* ===== inferensi ===== */
function fc(y){return D.ar.filter(r=>y[r.a]>0&&y[r.b]>0)}
function cf(y){const h={};D.cf.forEach(([d,g,w])=>{if(y[g]>0){const v=w*y[g],o=h[d]||0;h[d]=o+v*(1-o)}});return Object.entries(h).sort((a,b)=>b[1]-a[1])}
function comb(m1,m2){const o={};let k=0;for(const[a,va]of m1)for(const[b,vb]of m2){const A=a.split('|'),i=A.filter(x=>b.split('|').includes(x));
 if(i.length){const key=i.sort().join('|');o[key]=(o[key]||0)+va*vb}else k+=va*vb}
 if(k>=1-1e-12)return[null,k];return[Object.entries(o).map(([s,v])=>[s,v/(1-k)]),k]}
function ds(y){const TH=ALL.slice().sort().join('|');let m=[[TH,1]],kmax=0,n=0;
 for(const[g,hs,m0]of D.ds){const r=y[g];if(!(r>0))continue;const v=r*m0;if(v<=0)continue;const[x,k]=comb(m,[[hs.slice().sort().join('|'),v],[TH,1-v]]);if(!x)return{err:1};m=x;kmax=Math.max(kmax,k);n++}
 const rows=ALL.map(c=>({c,bel:(m.find(([s])=>s==c)||[0,0])[1],pl:m.filter(([s])=>s.split('|').includes(c)).reduce((a,[,v])=>a+v,0)})).sort((a,b)=>b.bel-a.bel||b.pl-a.pl);
 return{rows,k:kmax,n,th:(m.find(([s])=>s==TH)||[0,0])[1]}}
const warna=x=>x>=.8?'linear-gradient(to right,#14532d,#22a55b)':x>=.6?'linear-gradient(to right,#166534,#4cb86a)':x>=.4?'linear-gradient(to right,#2f7d32,#7cc66a)':x>=.2?'linear-gradient(to right,#3f8f3a,#9bd77a)':'linear-gradient(to right,#5aa13f,#b7e08f)';
const lab=x=>x>=.8?'Sangat kuat':x>=.6?'Kuat':x>=.4?'Sedang':x>=.2?'Lemah':'Sangat lemah';
const kartu=(c,v,t)=>`<div class="res" style="background:${warna(v)}"><b>${ikon(c)} ${esc(DX[c].n)}</b> (${c})<br><small>${t} • ${lab(v)}</small><div class="bar"><i style="width:${Math.round(v*100)}%"></i></div></div>`;
/* ===== beranda ===== */
$('#stats').innerHTML=[['s1',D.dx.length,'Diagnosis'],['s2',D.gj.length,'Gejala'],['s4',D.ar.length,'Aturan FC'],['s5',D.cf.length,'Bobot CF'],['s3',D.ds.length,'Massa DS']].map(s=>`<div class="stat ${s[0]}"><b>${s[1]}</b>${s[2]}</div>`).join('');
/* ===== tabel ===== */
const tbl=(h,r)=>`<table><thead><tr>${h.map(x=>`<th>${x}</th>`).join('')}</tr></thead><tbody>${r.map(a=>`<tr>${a.map(c=>`<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const has=(s,q)=>!q||s.toLowerCase().includes(q.toLowerCase());
function tHP(q=''){$('#thp').innerHTML=tbl(['No','Kode','Nama Hama / Penyakit','Solusi'],D.dx.filter(d=>has(d.n+d.i+d.s+d.k+d.c,q)).map((d,i)=>[i+1,d.k,`<b>${ikon(d.k)} ${esc(d.n)}</b><br><span class="it">${esc(d.i)}</span>`,`${esc(d.s)}<br><span class="it">Agen dalam literatur: ${esc(d.a)}</span>`]))}
function tGJ(q=''){$('#tgj').innerHTML=tbl(['No','Kode','Gejala','Berelasi dengan'],D.gj.filter(g=>has(g.k+g.n,q)).map((g,i)=>[i+1,g.k,esc(g.n),`<span class="bl">${g.h.map(k=>esc(DX[k].n)).join('; ')}</span>`]))}
function tAR(q=''){$('#tar').innerHTML=tbl(['Kode','Aturan'],D.ar.filter(r=>has(r.k+GN[r.a]+GN[r.b]+DX[r.d].n,q)).map(r=>[r.k,`<b>JIKA</b> <span class="bl">${esc(GN[r.a])}</span><br>&nbsp;&nbsp;<b>DAN</b> <span class="bl">${esc(GN[r.b])}</span><br><b>MAKA</b> <span class="rd">Hama atau Penyakit ${esc(DX[r.d].n)} (${esc(DX[r.d].i)})</span>`]))}
tHP();tGJ();tAR();
/* ===== konsultasi ===== */
const sel={};
function rList(){const q=$('#gcari').value.toLowerCase();$('#glist').innerHTML=D.gj.filter(g=>(g.k+g.n).toLowerCase().includes(q)).map(g=>`<label><input type="checkbox" ${sel[g.k]!=null?'checked':''} onchange="tog('${g.k}',this.checked)"><span><b>${g.k}</b> ${esc(g.n)}</span></label>`).join('')}
function tog(k,on){if(on)sel[k]=sel[k]??.8;else delete sel[k];rSel()}
function rSel(){const ks=Object.keys(sel);$('#gsel').innerHTML=ks.length?ks.map(k=>`<div class="sl"><b>${k}</b> ${esc(GN[k])}<br><input type="range" min="0" max="1" step=".1" value="${sel[k]}" oninput="sel['${k}']=+this.value;this.nextElementSibling.textContent=this.value"><span>${sel[k]}</span></div>`).join(''):'<p class="it">Belum ada gejala dipilih.</p>'}
$('#gcari').oninput=rList;rList();
function proses(){const y={...sel};if(!Object.values(y).some(v=>v>0)){$('#hasil').innerHTML='<div class="warn">Pilih minimal satu gejala dengan keyakinan &gt; 0.</div>';return}
 const F=fc(y),C=cf(y),S=ds(y);
 const grp={};F.forEach(r=>(grp[r.d]=grp[r.d]||[]).push(r.k));
 const pf=Object.entries(grp).sort((a,b)=>b[1].length-a[1].length).map(([d,a],i)=>`<div class="res" style="background:linear-gradient(120deg,#3f5410,#8db02f)"><b>#${i+1} ${ikon(d)} ${esc(DX[d].n)}</b> (${d})<br><small>${a.length} aturan aktif: ${a.join(', ')}</small></div>`).join('')||'<div class="warn">Belum ada aturan terpenuhi (FC butuh ≥2 gejala berpasangan).</div>';
 const pc=C.slice(0,5).map(([d,v],i)=>kartu(d,v,`CF = ${v.toFixed(3)} (${(v*100).toFixed(1)}%)`)).join('')||'<div class="warn">Tidak ada relasi CF.</div>';
 const pd=S.err?'<div class="warn">💥 Konflik total (K=1). Bukti tidak dinormalisasi.</div>':`<p><small>Bukti: ${S.n} • Konflik maks K=${S.k.toFixed(3)} • m(Θ)=${S.th.toFixed(3)}</small></p>`+S.rows.filter(r=>r.pl>0).slice(0,5).map(r=>kartu(r.c,r.bel,`Bel = ${r.bel.toFixed(3)} | Pl = ${r.pl.toFixed(3)}`)).join('');
let final;
 if(C.length){const[k,v]=C[0],d=DX[k];
  const cocok=D.cf.filter(([x,g])=>x==k&&y[g]>0).map(([,g])=>`<li>${esc(GN[g])}</li>`).join('');
  const lain=C.slice(1,3).map(([c,x])=>`${esc(DX[c].n)} (${(x*100).toFixed(0)}%)`).join(', ');
  final=`<div class="final"><small>${ikon(k)} Hasil diagnosis (${esc(d.c)})</small><h2>${esc(d.n)}</h2><div class="it2">${esc(d.i)}</div>
   <div class="pct">Tingkat keyakinan: <b>${(v*100).toFixed(1)}%</b> — ${lab(v)}</div><div class="bar"><i style="width:${Math.round(v*100)}%"></i></div></div>
   <div class="sol"><h3>💊 Solusi / Penanganan</h3><p>${esc(d.s)}</p><p class="it">Agen dalam literatur: ${esc(d.a)} — referensi historis, <b>bukan instruksi dosis</b>. Verifikasi izin edar &amp; label produk sebelum penggunaan.</p></div>
   <div class="sol"><h3>✅ Gejala yang cocok</h3><ul>${cocok}</ul>${lain?`<p class="it">Kemungkinan lain: ${lain}</p>`:''}</div>`}
 else final='<div class="warn">Belum dapat menentukan penyakit/hama dari gejala yang dipilih. Tambahkan gejala lain.</div>';
 $('#hasil').innerHTML=`<h3>3. Hasil Konsultasi</h3>${final}<details><summary>📊 Lihat detail perhitungan (FC, CF, DS)</summary><div class="tabs2">${['⛓️ Forward Chaining','📈 Certainty Factor','🎲 Dempster-Shafer'].map((t,j)=>`<button class="${j==1?'on':''}" onclick="sub(${j})">${t}</button>`).join('')}</div><div class="tp" id="tp0">${pf}</div><div class="tp on" id="tp1">${pc}</div><div class="tp" id="tp2">${pd}</div></details>`}
function sub(i){document.querySelectorAll('.tp').forEach((e,j)=>e.classList.toggle('on',i==j));document.querySelectorAll('.tabs2 button').forEach((b,j)=>b.classList.toggle('on',i==j))}
go('beranda');
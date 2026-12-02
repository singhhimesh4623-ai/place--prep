/* PlacePrep – shared logic: phone frame, navigation, trust badges, storage, and each page's behaviour.
   Every HTML page has <body data-page="..."> and a <main id="content">. This file wraps that in the phone frame. */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const store={ // tiny localStorage wrapper (demo only: data lives in this browser)
  get(k,d){try{const v=localStorage.getItem("placeprep:"+k);return v?JSON.parse(v):d}catch(e){return d}},
  set(k,v){try{localStorage.setItem("placeprep:"+k,JSON.stringify(v))}catch(e){}}
};
const LABELS={verified:["Verified","ok"],community:["Community Submitted","comm"],review:["Needs Review","rev"]};
const badge=l=>`<span class="badge ${LABELS[l][1]}">${LABELS[l][0]}</span>`;
const source=(src,date)=>`<div class="src">Source: ${esc(src||SAMPLE_SRC)} &middot; Updated: ${esc(date||SAMPLE_DATE)}</div>`;
const stars=n=>`<span class="stars" aria-label="${n} out of 5">${"★".repeat(n)}${"☆".repeat(5-n)}</span>`;
const logo=c=>`<div class="logo" style="background:${c.color}">${esc(c.init)}</div>`;

const PAGES=[["index.html","home","Home","🏠"],["companies.html","companies","Companies","🏢"],["experiences.html","experiences","Stories","💬"],["roadmaps.html","roadmaps","Roadmaps","🗺️"],["questions.html","questions","Questions","❓"]];
const page=document.body.dataset.page;

/* ---------- Shell: toolbar + phone frame + bottom nav + sheet ---------- */
function buildShell(){
  const content=$("#content");
  const stage=document.createElement("div");stage.className="stage";
  stage.innerHTML=`
  <header class="toolbar">
    <nav class="tabs" aria-label="Screens">${PAGES.map((p,i)=>`<a href="${p[0]}" class="${p[1]===page?"on":""}">${i+1} ${p[2]}</a>`).join("")}</nav>
    <div class="tools"><button id="btnResp">Responsive View</button><button id="btnReset">Reset Demo</button><button id="btnInfo">Project Info</button></div>
  </header>
  <div class="phone">
    <div class="status"><span>9:41</span><span>PlacePrep</span><span>5G ▮▮▮</span></div>
    <div class="viewport" id="viewport"></div>
    <nav class="bottom" aria-label="Main">${PAGES.map(p=>`<a href="${p[0]}" class="${p[1]===page?"on":""}"><span>${p[3]}</span>${p[2]}</a>`).join("")}</nav>
    <div class="sheet-wrap" id="sheetWrap"><div class="sheet" id="sheet" role="dialog" aria-modal="true"></div></div>
    <div class="toast" id="toast" role="status"></div>
  </div>`;
  document.body.prepend(stage);
  $("#viewport").appendChild(content);
  $("#btnResp").onclick=()=>document.body.classList.toggle("responsive");
  $("#btnReset").onclick=()=>{if(confirm("Clear all saved demo data (progress, submissions, votes)?")){Object.keys(localStorage).filter(k=>k.startsWith("placeprep:")).forEach(k=>localStorage.removeItem(k));location.reload()}};
  $("#btnInfo").onclick=()=>openSheet(`<h3>PlacePrep – Beyond the Rumour Mill</h3>
    <p class="sub">Design Thinking project MVP. HTML5, CSS3, Vanilla JS, localStorage.</p>
    <ul class="clean"><li>All companies, stories, questions and reviews are <b>illustrative samples</b>.</li><li>No backend and no login. Progress and submissions stay in this browser only.</li><li>No sample item is labelled Verified. That label is reserved for admin-reviewed content.</li></ul>
    <p style="margin-top:12px"><button class="btn" onclick="closeSheet()">Close</button></p>`);
  $("#sheetWrap").addEventListener("click",e=>{if(e.target.id==="sheetWrap")closeSheet()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSheet()});
}
function openSheet(html){$("#sheet").innerHTML=html;$("#sheetWrap").classList.add("open");$("#sheet").scrollTop=0}
function closeSheet(){$("#sheetWrap").classList.remove("open")}
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2200)}

/* ---------- Roadmap progress (shared by Home and Roadmaps) ---------- */
const getDone=()=>store.get("done",{});
function progressOf(r,done=getDone()){const n=r.topics.filter((_,i)=>done[r.id+":"+i]).length;return{n,total:r.topics.length,pct:Math.round(n/r.topics.length*100)}}
function overall(){const d=getDone();let n=0,t=0;ROADMAPS.forEach(r=>{const p=progressOf(r,d);n+=p.n;t+=p.total});return{n,t,pct:Math.round(n/t*100)}}

/* ---------- Company + experience cards/sheets ---------- */
function allExperiences(){return [...store.get("mine",[]),...EXPERIENCES]}
function experienceCard(e){
  const votes=store.get("votes",{}),mine=votes[e.id];
  return `<details class="card"><summary>
    <div class="row between"><b>${esc(e.company)} &middot; ${esc(e.role)}</b><span class="diff ${e.difficulty}">${e.difficulty}</span></div>
    <div class="row between" style="margin-top:6px">${badge(e.label)}<small class="sub" style="margin:0">${esc(e.author)}</small></div></summary>
    <h4 style="margin-top:12px">Rounds</h4><ul class="clean">${e.rounds.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    <h4>Questions asked</h4><ul class="clean">${e.questions.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    <h4>Candidate experience</h4><p style="font-size:.88rem">${esc(e.story)}</p>
    <h4>Preparation tips</h4><ul class="clean">${e.tips.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>
    ${source(e.src||"Sample / community submission, not independently checked",e.date)}
    <p style="margin-top:10px"><button class="btn ghost sm" data-help="${e.id}">${mine?"✓ Marked helpful":"👍 Helpful"} (${e.helpful+(mine?1:0)})</button></p></details>`;
}
function bindHelpful(root){
  $$("[data-help]",root).forEach(b=>b.onclick=e=>{e.preventDefault();const v=store.get("votes",{}),id=b.dataset.help;v[id]=!v[id];store.set("votes",v);
    const ex=allExperiences().find(x=>x.id===id);b.textContent=`${v[id]?"✓ Marked helpful":"👍 Helpful"} (${ex.helpful+(v[id]?1:0)})`})
}
function openCompany(id){
  const c=COMPANIES.find(x=>x.id===id),L=(t,a)=>`<h4>${t}</h4><ul class="clean">${a.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`;
  openSheet(`<div class="row">${logo(c)}<div><h3>${esc(c.name)}</h3>${badge(c.label)}</div></div>
    ${L("Job roles",c.roles)}<h4>Eligibility criteria</h4><p style="font-size:.88rem">${esc(c.eligibility)}</p>
    ${L("Selection process",c.process)}${L("Required technical skills",c.skills)}${L("Interview rounds",c.rounds)}${L("Preparation recommendations",c.tips)}
    ${source()}<p class="src">Always confirm eligibility with your college placement cell or the company's official page.</p>
    <p style="margin-top:12px" class="row"><a class="btn sm" href="questions.html#${c.id}">Practice questions</a><button class="btn ghost sm" onclick="closeSheet()">Close</button></p>`);
}

/* ---------- Page: Home ---------- */
function initHome(){
  const o=overall();
  $("#progPct").textContent=o.pct+"%";$("#progBar").style.width=o.pct+"%";
  $("#progTxt").textContent=`${o.n} of ${o.t} topics completed`;
  const next=ROADMAPS.find(r=>progressOf(r).pct<100);
  $("#continue").innerHTML=next?`Next up: <a href="roadmaps.html#${next.id}" style="color:var(--blue);font-weight:700">${next.icon} ${next.title}</a>`:"All roadmaps complete. Great work!";
  $("#featured").innerHTML=COMPANIES.slice(0,5).map(c=>`<button class="card" data-c="${c.id}">${logo(c)}<b style="display:block;margin-top:8px">${esc(c.name)}</b><small class="sub">${esc(c.type)} &middot; ${c.roles.length} roles</small><div>${badge(c.label)}</div></button>`).join("");
  $$("#featured [data-c]").forEach(b=>b.onclick=()=>openCompany(b.dataset.c));
  $("#recent").innerHTML=allExperiences().slice(0,3).map(experienceCard).join("");bindHelpful($("#recent"));
  $("#reviews").innerHTML=REVIEWS.map(r=>`<div class="card"><div class="row between"><b>${esc(r.name)}</b>${stars(r.stars)}</div><small class="sub">${esc(r.meta)}</small><p style="font-size:.88rem;margin-top:4px">${esc(r.text)}</p>${badge(r.label)}</div>`).join("");
}

/* ---------- Page: Companies (search + filter) ---------- */
function initCompanies(){
  let type="All";const q=$("#search");
  const render=()=>{
    const s=q.value.trim().toLowerCase();
    const list=COMPANIES.filter(c=>(type==="All"||c.type===type)&&(c.name+c.roles.join(" ")+c.skills.join(" ")).toLowerCase().includes(s));
    $("#list").innerHTML=list.length?list.map(c=>`<button class="card clickable" style="display:block;width:100%;text-align:left" data-c="${c.id}"><div class="row">${logo(c)}<div style="flex:1"><b>${esc(c.name)}</b><div class="sub" style="margin:0">${esc(c.roles.join(", "))}</div></div></div><div style="margin-top:8px">${c.skills.slice(0,3).map(x=>`<span class="tag">${esc(x)}</span>`).join("")}</div><div class="row between" style="margin-top:6px">${badge(c.label)}<small class="src" style="margin:0">View profile ›</small></div></button>`).join(""):`<div class="empty">No companies match. Try a different search or filter.</div>`;
    $$("#list [data-c]").forEach(b=>b.onclick=()=>openCompany(b.dataset.c));
  };
  q.oninput=render;
  $$("#types .chip").forEach(c=>c.onclick=()=>{type=c.dataset.t;$$("#types .chip").forEach(x=>x.classList.toggle("on",x===c));render()});
  render();
}

/* ---------- Page: Experiences (filter + submission form with validation) ---------- */
function initExperiences(){
  let diff="All";const q=$("#search");
  const render=()=>{
    const s=q.value.trim().toLowerCase();
    const list=allExperiences().filter(e=>(diff==="All"||e.difficulty===diff)&&(e.company+e.role+e.questions.join(" ")).toLowerCase().includes(s));
    $("#list").innerHTML=list.length?list.map(experienceCard).join(""):`<div class="empty">No experiences found. Be the first to share one!</div>`;bindHelpful($("#list"));
  };
  q.oninput=render;
  $$("#diffs .chip").forEach(c=>c.onclick=()=>{diff=c.dataset.d;$$("#diffs .chip").forEach(x=>x.classList.toggle("on",x===c));render()});
  $("#share").onclick=()=>{
    openSheet(`<h3>Share your experience</h3><p class="sub">Submissions are saved on this device only and labelled <b>Needs Review</b> until an admin checks them.</p>
    <form id="form" novalidate>
      <label for="fc">Company</label><select class="input" id="fc"><option value="">Choose…</option>${COMPANIES.map(c=>`<option>${esc(c.name)}</option>`).join("")}<option>Other</option></select><div class="err" id="e-fc"></div>
      <label for="fr">Role applied for</label><input class="input" id="fr" maxlength="60"><div class="err" id="e-fr"></div>
      <label for="fd">Difficulty</label><select class="input" id="fd"><option>Easy</option><option selected>Medium</option><option>Hard</option></select>
      <label for="fo">Interview rounds (one per line)</label><textarea class="input" id="fo" rows="3"></textarea><div class="err" id="e-fo"></div>
      <label for="fq">Questions asked (one per line)</label><textarea class="input" id="fq" rows="3"></textarea><div class="err" id="e-fq"></div>
      <label for="fe">Your experience (min 40 characters)</label><textarea class="input" id="fe" rows="3"></textarea><div class="err" id="e-fe"></div>
      <label for="ft">Preparation tips</label><textarea class="input" id="ft" rows="2"></textarea><div class="err" id="e-ft"></div>
      <button class="btn" type="submit">Submit for review</button> <button class="btn ghost" type="button" onclick="closeSheet()">Cancel</button>
    </form>`);
    $("#form").onsubmit=e=>{
      e.preventDefault();
      const v=id=>$("#"+id).value.trim(),lines=id=>v(id).split("\n").map(x=>x.trim()).filter(Boolean);
      const rules={fc:v("fc")?"":"Choose a company.",fr:v("fr").length>=2?"":"Enter the role.",fo:lines("fo").length?"":"Add at least one round.",fq:lines("fq").length?"":"Add at least one question.",fe:v("fe").length>=40?"":"Write at least 40 characters.",ft:v("ft")?"":"Add at least one tip."};
      let ok=true;Object.entries(rules).forEach(([k,m])=>{$("#e-"+k).textContent=m;if(m)ok=false});
      if(!ok)return;
      const mine=store.get("mine",[]);
      mine.unshift({id:"u"+Date.now(),company:v("fc"),role:v("fr"),difficulty:v("fd"),rounds:lines("fo"),questions:lines("fq"),story:v("fe"),tips:lines("ft"),author:"You (this device)",date:new Date().toLocaleDateString(),helpful:0,label:"review",src:"Submitted by you in this browser, awaiting review"});
      store.set("mine",mine);closeSheet();render();toast("Submitted. Marked Needs Review.");
    };
  };
  render();
}

/* ---------- Page: Roadmaps (progress tracking) ---------- */
function initRoadmaps(){
  const render=()=>{
    const done=getDone(),o=overall();
    $("#total").textContent=`${o.pct}% complete (${o.n}/${o.t} topics)`;$("#totalBar").style.width=o.pct+"%";
    const openId=location.hash.slice(1);
    $("#list").innerHTML=ROADMAPS.map(r=>{const p=progressOf(r,done);return `<details class="card" id="${r.id}" ${openId===r.id?"open":""}><summary>
      <div class="row between"><b>${r.icon} ${esc(r.title)}</b><span class="tag">${p.pct===100?"✓ Done":p.pct+"%"}</span></div><div class="bar" style="margin-top:8px"><i style="width:${p.pct}%"></i></div></summary>
      <div style="margin-top:8px">${r.topics.map((t,i)=>`<label class="check ${done[r.id+":"+i]?"done":""}"><input type="checkbox" data-k="${r.id}:${i}" ${done[r.id+":"+i]?"checked":""}><span>${esc(t)}</span></label>`).join("")}</div></details>`}).join("");
    $$("#list input").forEach(b=>b.onchange=()=>{const d=getDone();d[b.dataset.k]=b.checked;store.set("done",d);
      const open=$$("#list details").filter(x=>x.open).map(x=>x.id);render();open.forEach(id=>$("#"+id).open=true);if(overall().pct===100)toast("🎉 All roadmaps complete!")});
  };
  render();
}

/* ---------- Page: Question bank (search + category filter) ---------- */
function initQuestions(){
  let cat="All";const q=$("#search"),hash=location.hash.slice(1);
  if(hash){const c=COMPANIES.find(x=>x.id===hash);if(c)q.value=c.name}
  const render=()=>{
    const s=q.value.trim().toLowerCase();
    const list=QUESTIONS.filter(x=>(cat==="All"||x.cat===cat)&&(x.q+" "+(x.company||"")+" "+x.cat).toLowerCase().includes(s));
    $("#count").textContent=`${list.length} question${list.length===1?"":"s"}`;
    $("#list").innerHTML=list.length?list.map(x=>`<details class="card"><summary><div class="row between"><b style="font-size:.92rem">${esc(x.q)}</b></div>
      <div class="row between" style="margin-top:6px"><span><span class="tag">${esc(x.company||x.cat)}</span><span class="diff ${x.diff}">${x.diff}</span></span>${badge(x.label)}</div></summary>
      <h4 style="margin-top:10px">Suggested answer</h4><p style="font-size:.88rem">${esc(x.a)}</p>${source()}</details>`).join(""):`<div class="empty">No questions match your search.</div>`;
  };
  q.oninput=render;
  $$("#cats .chip").forEach(c=>c.onclick=()=>{cat=c.dataset.c;$$("#cats .chip").forEach(x=>x.classList.toggle("on",x===c));render()});
  render();
}

/* ---------- Start ---------- */
document.addEventListener("DOMContentLoaded",()=>{
  buildShell();
  ({home:initHome,companies:initCompanies,experiences:initExperiences,roadmaps:initRoadmaps,questions:initQuestions})[page]();
});

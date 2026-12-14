window.practice=(()=>{
  let generation=0, catalog, timer, stream, recorder, playback, view={}, root;
  const $=s=>root.querySelector(s), all=s=>Array.from(root.querySelectorAll(s));
  const driveRecordings={
  "11884": "1eDYWV8plpmQ62PMNzXAmu0llze3kgVe4",
  "11885": "1Ew4QvP44h5oqr33H8XvD_PcJ06bd_bqd",
  "11886": "1XJFxMic_Kxq-rdBSQPeuva9W27fJaNbW",
  "11887": "1jrQGlu5GeQKnSN696qjyCmEYAevBdwgy",
  "11904": "1Owjcwa7sFXeqm6dnEIph51_Ikdicgg5J",
  "11905": "1D0yDoeYCvg_31Ln9Vj9Cz18MMqOxWvcN",
  "11906": "1FJSfoDCJMa2_tZkeEidh0khveH0M2Zo7",
  "11907": "1dXjB_fIQz1fyankoaQKmT31rP7egOeMS",
  "11941": "1fIZO9HdzMF2XylrFRQsfAwo0XbKzxEW8",
  "11942": "1FjyG71kMTC_vYZSlvoIkvCx_QWFaaDKM",
  "11943": "1BuAW8imeYHj3Vz4BSf7kTk8c4JYs5ZmM",
  "11944": "1HQ-BjV65C93hnVJMn9n6MqLsOlk2yPAX",
  "11972": "1F5yxXm40HJv03dUSaXMKBLWUtPrqCjeL",
  "11973": "1NdxhiCiw35TaF2igl1tjK3xdUGy8K5VW",
  "11974": "1R2SpAA8iCvqhNGswN-BPPhd22Qxazp_Z",
  "11975": "18pZqYXmxnW5XUgtEZvpr3Rg0XayQbXlY",
  "12001": "1S05XzvrLUC1nnqECXy159klNjjNiyvIF",
  "12002": "1rhrTbsTxNxCfbz4VDYN497W5g46GkzmG",
  "12003": "1Q0de6Ee88HgNbbjsr5M5ZtTjlK5_uPCG",
  "12004": "14cJG0tZOv5lSuVBQ9kYNwQzMJ0gBJE7i",
  "3178707": "1nQO1hqgJgo4XZwIBr4CX6RaxsByXPVUB"
};
  const skills=['listening','writing','speaking'];
  const cap=s=>s[0].toUpperCase()+s.slice(1);
  const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
  const get=id=>{try{return JSON.parse(localStorage.getItem('mf.practice.'+id))||{}}catch{return {}}};
  function release(){
    if(recorder?.state==='recording')recorder.stop();
    stream?.getTracks().forEach(t=>t.stop());
    stream=recorder=null;
    if(playback) URL.revokeObjectURL(playback);
    playback=null;
  }
  function stop(){
    generation++;clearInterval(timer);release();
    root?.querySelectorAll('.px audio').forEach(a=>a.pause());
  }
  async function fetchData(path){
    const r=await fetch('practice/'+path);
    if(!r.ok)throw Error(path);
    if(path.endsWith('.json')) return r.json();
    return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();
  }
  const shell=body=>`<main class="reading-library px"><header class="library-header"><a class="logo" href="#">English <i>MF</i></a><a href="#">Mock test home</a></header>${body}</main>`;
  let illustrations;
  async function loadIllustrations(parts){
    const markup=JSON.stringify(parts);
    if(!markup.includes('<img'))return parts;
    const files=illustrations??=await fetchData('illustrations.json');
    const paths=Object.keys(files).filter(url=>markup.includes(url));
    const replacements=await Promise.all(paths.map(async url=>{
      try {
        const r=await fetch(files[url]);
        if(!r.ok)return null;
        const data=await r.text();
        return /^data:image\/webp;base64,[A-Za-z0-9+/]+=*$/.test(data)?[url,data]:null;
      } catch {return null}
    }));
    let updated=markup;
    for(const pair of replacements)if(pair)updated=updated.replaceAll(pair[0],pair[1]);
    return JSON.parse(updated);
  }
  async function open(app,h){
    root=app;
    const gen=generation, [,skill='listening',id]=h.split('/');
    app.innerHTML=shell('<p role="status">Loading practice…</p>');
    try{
      catalog??=await fetchData('catalog.json');
      if(gen!==generation)return;
      if(!skills.includes(skill))throw Error('Skill');
      if(!id)return library(skill);
      const row=catalog.find(r=>r[0]===id&&r[1]===skill);
      if(!row)throw Error('Test');
      const parts=(await fetchData(row[7]+'.bin'))[id];
      const ready=await loadIllustrations(parts).catch(()=>parts);
      if(gen===generation)run(row,ready);
    }catch(err){
      console.error(err);
      if(gen===generation)app.innerHTML=shell('<p>Could not load this practice. Try reloading in an up-to-date browser.</p><a href="#practice">Practice library</a>');
    }
  }
  function library(skill){
    const rows=catalog.filter(r=>r[1]===skill);
    const series=new Map(rows.map(r=>[r[2],r[3]]));
    const v=view[skill]??={q:'',series:'',type:'',progress:'',page:0};
    root.innerHTML=shell(`<h1>IELTS practice library</h1><p class="note">Practice at your own pace. Answers stay in this browser and are not sent to your teacher.</p>
    <nav class="practice-tabs" aria-label="Skill">${skills.map(k=>`<a href="#practice/${k}" ${k===skill?'aria-current="page"':''}>${cap(k)} · ${catalog.filter(r=>r[1]===k).length}</a>`).join('')}</nav>
    <div class="library-filters">
    <label class="field">Search<input id="q" type="text" placeholder="Cambridge IELTS 21"></label>
    <label class="field">Test type<select id="type"><option value="">All types</option><option value="academic">Academic</option><option value="general">General Training</option>${skill==='listening'?'<option value="basic">Basic</option>':''}</select></label>
    <label class="field">Series<select id="series"><option value="">All series</option>${[...series].map(([id,title])=>`<option value="${esc(id)}">${esc(title)}</option>`).join('')}</select></label>
    <label class="field">Progress<select id="progress"><option value="">All tests</option><option>New</option><option>In progress</option><option>Completed</option></select></label>
    </div><p id="count" role="status"></p><div class="library-grid"></div>
    <div class="library-pages"><button id="prev">Previous</button><span id="page"></span><button id="next">Next</button></div>`);
    const status=id=>get(id).status||'New';
    function draw(){
      const found=rows.filter(([id,,n,label,title])=>(!v.series||v.series===n)&&(!v.type||n.includes(v.type))&&(!v.progress||status(id)===v.progress)&&v.q.toLowerCase().trim().split(/\s+/).every(t=>(title+' '+label).toLowerCase().includes(t)));
      const pages=Math.ceil(found.length/18);
      v.page=Math.max(0,Math.min(v.page,pages-1));
      $('#count').textContent=found.length+' '+(found.length===1?'test':'tests');
      $('.library-grid').innerHTML=found.slice(v.page*18,v.page*18+18).map(([id,,,label,title,,,])=>{
        const s=status(id);
        return `<article class="library-card"><p class="note">${esc(label)}</p><h2>${esc(title)}</h2><div class="row"><a class="btnlike pri" href="#practice/${skill}/${id}">${s==='New'?'Start practice':s==='Completed'?'Review':'Continue'}</a>${s==='Completed'?'<span class="save">Completed</span>':''}</div></article>`;
      }).join('')||'<p>No matching tests. Try clearing a filter.</p>';
      $('.library-pages').classList.toggle('hidden',pages<2);
      $('#prev').disabled=!v.page;$('#next').disabled=v.page>=pages-1;
      $('#page').textContent=`Page ${v.page+1} of ${pages}`;
    }
    for(const name of ['q','series','type','progress']){
      const el=$('#'+name);el.value=v[name];
      el.oninput=()=>{v[name]=el.value;v.page=0;draw()};
    }
    $('#prev').onclick=()=>{v.page--;draw();scrollTo(0,0)};
    $('#next').onclick=()=>{v.page++;draw();scrollTo(0,0)};
    draw();
  }
  function run([id,skill,,,title,url],parts){
    const writing=skill==='writing', speaking=skill==='speaking';
    const key='mf.practice.'+id, state=get(id), answers=state.answers??={};
    let pos=Math.min(state.pos||0,parts.length-1), since=0, serial=0;
    const partName=i=>speaking?('Question '+(i+1)):((writing?'Task ':'Part ')+(i+1));
    const clock=()=>{
      const secs=Math.floor(((state.elapsed||0)+(since?Date.now()-since:0))/1000);
      $('.clock').textContent=String(Math.floor(secs/60)).padStart(2,'0')+':'+String(secs%60).padStart(2,'0');
    };
    function save(edit=false){
      if(edit||!state.status)state.status='In progress';
      if(since){state.elapsed=(state.elapsed||0)+Date.now()-since;since=Date.now()}
      state.pos=pos;
      try{localStorage.setItem(key,JSON.stringify(state));$('.save').textContent=state.status==='Completed'?'Completed · Saved here':'Saved in this browser'}
      catch{$('.save').textContent='Storage unavailable — download your work'}
      $('#done').textContent=state.status==='Completed'?'Resume practice':'Mark complete';
    }
    root.innerHTML=shell(`<p><a href="#practice/${skill}">← ${cap(skill)} library</a></p><h1>${esc(title)}</h1>
      <div class="tools"><select id="section" aria-label="Go to section">${parts.map((_,i)=>`<option value="${i}">${partName(i)}</option>`).join('')}</select>
      <button id="backPart">Previous</button><button id="forward">Next</button><span class="clock" aria-label="Elapsed time"></span><button id="startClock">Start timer</button></div>
      <section class="panel"></section><div class="tools"><button class="pri" id="done"></button><button id="export">Download answers</button><span class="save" role="status"></span></div>
      <div class="foot note"><span>Self-study · No automatic band score</span><a target="_blank" rel="noopener noreferrer" href="${esc(url)}">Original on Engnovate ↗</a></div>`);
    $('#startClock').onclick=()=>{
      save();since=since?0:Date.now();$('#startClock').textContent=since?'Pause':'Start timer';clock();
    };
    timer=setInterval(()=>{if(since){clock();save()}},1000);
    $('#done').onclick=()=>{
      if(since)$('#startClock').click();
      state.status=state.status==='Completed'?'In progress':'Completed';save();
    };
    $('#export').onclick=()=>{
      const lines=parts.map((part,i)=>{
        if(writing||speaking)return partName(i)+'\n'+(answers[i]||'');
        const div=document.createElement('div');div.innerHTML=part[0];
        const seen=new Set(),list=[];
        for(const el of div.querySelectorAll('input,select')){
          if(seen.has(el.name))continue;
          seen.add(el.name);
          const numbers=Array.from(el.closest('.question-item')?.querySelectorAll('.question-number')||[],e=>e.textContent).join(', ');
          const a=answers[i]?.[el.name];
          list.push((numbers||el.getAttribute('aria-label')||list.length+1)+'. '+(Array.isArray(a)?a.join(', '):a||'—'));
        }
        return partName(i)+'\n'+list.join('\n');
      });
      const a=document.createElement('a');a.download='IELTS-'+skill+'-'+id+'.txt';
      a.href=URL.createObjectURL(new Blob([[title,...lines].join('\n\n')],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    };
    function show(i){
      if(i<0||i>=parts.length)return;
      if(recorder?.state==='recording'){
        $('#section').value=String(pos);
        $('#message').textContent='Stop recording before changing questions.';
        return;
      }
      release();serial++;pos=i;
      $('#section').value=String(i);$('#backPart').disabled=i===0;$('#forward').disabled=i===parts.length-1;
      const panel=$('.panel'),part=parts[i];
      if(writing||speaking){
        const group={part_one:1,part_two:2,part_three:3}[part[0]];
        panel.innerHTML=`<div class="${writing?'write':'oral'}"><div class="prompt">${speaking?`<p class="note">Part ${group||'–'} · Question ${i+1} of ${parts.length}</p>${part[1]}`:part}</div>
        <div>${speaking?'<p class="note">Record and replay your response locally. Download it before changing questions or leaving this page.</p><div id="mic" class="tools"><button id="record">Record answer</button><span id="message" role="status"></span></div><div id="replay"></div>':''}
        <label for="essay">${writing?'Your answer':'Practice notes'}</label><textarea id="essay" spellcheck="false"></textarea><p id="words" class="note"></p></div></div>`;
        const box=$('#essay');box.value=answers[i]||'';
        const count=()=>$('#words').textContent=(box.value.match(/\S+/g)||[]).length+' words'+(writing?' · Target '+(i?250:150)+'+':'');
        box.oninput=()=>{answers[i]=box.value;count();save(true)};count();
        if(speaking)microphone(serial,i);
      }else{
        const [paper,sources,transcript]=part;
        panel.innerHTML=`<h2>Part ${i+1}</h2><audio controls preload="none">${sources.map(src=>`<source src="${esc(src)}">`).join('')}</audio><p id="audioError" role="status"></p>
          <div class="paper">${paper}</div>${transcript?`<details><summary>Show transcript</summary>${transcript}</details>`:''}`;
        const player=$('.panel audio');
        const errorBox=$('#audioError');
        const driveId=driveRecordings[sources[0]?.match(/\/(\d+)-/)?.[1]];
        if(driveId){
          const backup=document.createElement('a');
          backup.href='https://drive.google.com/file/d/'+driveId+'/view';
          backup.target='_blank';
          backup.rel='noopener noreferrer';
          backup.textContent='Play backup on Google Drive ↗';
          backup.addEventListener('click',()=>player.pause());
          player.after(backup);
        }
        const fail=()=>errorBox.textContent='Audio unavailable. Try the original link below.';
        player.onerror=fail;
        const last=player.querySelector('source:last-child');if(last)last.onerror=fail;else fail();
        const a=answers[i]??={};
        for(const el of all('.paper input,.paper select')){
          const name=el.name, multi=el.type==='checkbox', single=el.type==='radio';
          if(multi)el.checked=(a[name]||[]).includes(el.value);
          else if(single)el.checked=a[name]===el.value;
          else el.value=a[name]||'';
          el.oninput=()=>{
            if(multi){
              const values=all('.paper input:checked').filter(e=>e.name===name).map(e=>e.value);
              if(values.length>Number(el.dataset.limit)){el.checked=false;return}
              a[name]=values;
            }else a[name]=el.value;
            save(true);
          };
        }
        for(const o of all('.option'))o.onclick=e=>{if(!e.target.closest('input,label'))o.querySelector('input')?.click()};
      }
      for(const img of panel.querySelectorAll('img')){
        const fallback=()=>{
          const link=document.createElement('a');
          link.href=url;link.target='_blank';link.rel='noopener noreferrer';
          link.textContent='Illustration unavailable · View the original test';
          img.replaceWith(link);
        };
        img.onerror=fallback;
        if(img.complete&&!img.naturalWidth)fallback();
      }
      save();
    }
    function microphone(token,i){
      const btn=$('#record'), msg=$('#message'), replay=$('#replay'),gen=generation;
      if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){btn.disabled=true;msg.textContent='Recording is unavailable in this browser.';return}
      btn.onclick=async()=>{
        if(recorder?.state==='recording'){btn.disabled=true;recorder.stop();return}
        btn.disabled=true;msg.textContent='Waiting for microphone…';
        try{
          const input=await navigator.mediaDevices.getUserMedia({audio:true});
          if(gen!==generation||token!==serial){input.getTracks().forEach(t=>t.stop());return}
          release();stream=input;
          const chunks=[],rec=recorder=new MediaRecorder(input);
          rec.ondataavailable=e=>chunks.push(e.data);
          rec.onstop=()=>{
            input.getTracks().forEach(t=>t.stop());
            if(gen!==generation||token!==serial)return;
            playback=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));
            replay.innerHTML=`<audio controls src="${playback}"></audio><a download="Speaking-${id}-${i+1}.${rec.mimeType.includes('mp4')?'m4a':'webm'}" href="${playback}">Download recording</a>`;
            btn.disabled=false;btn.textContent='Record again';msg.textContent='Recording stopped';
          };
          rec.start();btn.disabled=false;btn.textContent='Stop recording';msg.textContent='Recording…';
        }catch{if(gen===generation&&token===serial){release();btn.disabled=false;msg.textContent='Microphone unavailable. Check browser permissions.'}}
      };
    }
    $('#backPart').onclick=()=>show(pos-1);$('#forward').onclick=()=>show(pos+1);
    $('#section').onchange=e=>show(Number(e.target.value));clock();show(pos);
  }
  return {open,stop};
})();

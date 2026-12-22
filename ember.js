// ═══════════════════════════════════════════════════════════════
// EMBER WITHIN — ember.js
// App logic, data model, rendering and tab navigation
// Generated from ember_index.html — July 2026
// ═══════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════
// DATA CONSTANTS
// ═══════════════════════════════════════════════════════════════
var SYMPTOMS = ['Hot flashes','Night sweats','Brain fog','Insomnia','Joint pain','Headache','Bloating','Breast tenderness','Cramps','Back pain','Vaginal dryness','Dry mouth','Low libido','Palpitations','Dizziness','Fatigue','Chills','Nausea','Skin changes','Hair thinning','Weight changes','Tingly tongue'];
var TRIGGERS = ['Stress','Alcohol','Caffeine','Poor sleep','Spicy food','Hot drinks','Exercise','Dehydration','Sugar','Late night','Cannabis','CBD'];
var FLOW_COLORS = {none:'var(--accent3)',spot:'#f5dde2',light:'var(--flow-light)',medium:'var(--flow-medium)',heavy:'var(--flow-heavy)'};
var HISTORICAL = []; // seed data removed for public release
// Dynamic prediction: calculates next period starts from last cycle start + avg cycle length
function calcPredStarts() {
  var s=getSettings();
  var cycles=getCycleLengths(true).filter(function(c){return c.gap>=15&&c.gap<100;});
  var avgLen;
  if(cycles.length){
    avgLen=Math.round(cycles.reduce(function(a,c){return a+c.gap;},0)/cycles.length);
  } else if(s.cycleLenDays){
    avgLen=s.cycleLenDays; // use user-defined if no logged data
  } else {
    avgLen=28; // ultimate fallback
  }

  // Find the last cycle start using the same gap>1 logic as getCycleLengths
  var allFlowDays=Object.keys(logs).filter(function(d){
    return /^\d{4}-\d{2}-\d{2}$/.test(d)&&logs[d].flow&&logs[d].flow!=='none';
  }).sort();
  if(!allFlowDays.length) return [];

  var cycleStarts=[allFlowDays[0]];
  for(var i=1;i<allFlowDays.length;i++){
    var g=Math.round((new Date(allFlowDays[i]+'T12:00:00')-new Date(allFlowDays[i-1]+'T12:00:00'))/86400000);
    if(g>1) cycleStarts.push(allFlowDays[i]);
  }
  var lastStart=cycleStarts[cycleStarts.length-1];

  // Generate 12 future predictions from last cycle start
  var preds=[], base=new Date(lastStart+'T12:00:00');
  for(var n=1;n<=12;n++){
    var pd=new Date(base.getTime());
    pd.setDate(pd.getDate()+avgLen*n);
    preds.push(d2s(pd));
  }
  return preds;
}
var PRED_STARTS = [];
var PERI_SX = [{k:'hotFlashes',l:'Hot flashes / flushes'},{k:'nightSweats',l:'Night sweats'},{k:'sleepProblems',l:'Sleep problems / insomnia'},{k:'brainFog',l:'Brain fog / memory issues'},{k:'moodChanges',l:'Mood swings / irritability'},{k:'anxiety',l:'Anxiety / low mood'},{k:'fatigue',l:'Fatigue / low energy'},{k:'jointPain',l:'Joint or muscle pain'},{k:'headaches',l:'Headaches'},{k:'vaginalDryness',l:'Vaginal dryness / discomfort'},{k:'libido',l:'Low libido'},{k:'irregular',l:'Irregular periods'},{k:'bloating',l:'Bloating / digestive changes'},{k:'skinHair',l:'Skin / hair changes'},{k:'palpitations',l:'Heart palpitations'}];
var LEARN_ARTICLES = [
  {q:'What is perimenopause?',a:'<strong>Perimenopause</strong> is the transition phase before menopause, typically lasting 4&#8211;10 years. It begins when the ovaries start producing less oestrogen, usually in the mid-40s &#8212; though it can start earlier or later.<br><br>During this time, oestrogen and progesterone levels fluctuate irregularly rather than falling steadily. This unpredictability is what causes the wide range of symptoms.<div class="highlight">Menopause is officially reached after 12 consecutive months without a period. Everything before that point is perimenopause.</div>'},
  {q:'Why do cycles become irregular?',a:'During perimenopause, the ovaries produce less oestrogen, which disrupts the hormonal feedback loop that regulates the menstrual cycle. Cycles can become <strong>shorter, longer, heavier, lighter or skip entirely</strong>.<br><br>A cycle may occasionally return after a long gap &#8212; which is why the 12-month rule exists for confirming menopause. Tracking your cycle in Ember helps build a picture of your personal pattern.'},
  {q:'What is spotting in perimenopause?',a:'<strong>Spotting</strong> refers to light bleeding or brown discharge between periods. It is very common during perimenopause due to fluctuating oestrogen levels causing irregular shedding of the uterine lining.<br><br>Spotting is usually harmless, but you should speak to your GP if it:<ul style="margin:8px 0 0 16px;"><li>Happens frequently or unpredictably</li><li>Occurs after sex</li><li>Happens after menopause is confirmed</li></ul>'},
  {q:'What causes hot flashes?',a:'Hot flashes occur because falling oestrogen affects the hypothalamus &#8212; the brain\'s temperature control centre. It becomes oversensitive to tiny changes in body temperature and triggers a heat-release response: <strong>flushing, sweating and increased heart rate</strong>.<br><br>Common triggers include alcohol, caffeine, spicy food, stress and warm environments. Ember\'s trigger logging can help you identify your personal triggers.<div class="highlight">Hot flashes can last 1&#8211;5 minutes on average and may occur multiple times a day or at night (night sweats).</div>'},
  {q:'Why does perimenopause affect mood and anxiety?',a:'Oestrogen plays a significant role in regulating <strong>serotonin, dopamine and GABA</strong> &#8212; the brain chemicals that govern mood, motivation and calm. As oestrogen fluctuates, these systems are disrupted.<br><br>This is why anxiety, irritability, tearfulness and low mood are neurological symptoms of perimenopause &#8212; not a sign of weakness or depression, though the two can co-occur. If mood symptoms are severe, speak to your GP.'},
  {q:'What is HRT and how does it help?',ukBadge:true,a:'<strong>Hormone Replacement Therapy (HRT)</strong> replaces the oestrogen (and sometimes progesterone) that the ovaries are no longer producing. It is the most effective treatment for perimenopausal symptoms.<br><br>Modern HRT comes in many forms: patches, gels, sprays, pills and pessaries. The type, dose and application method are tailored to each individual. <strong>Body-identical HRT</strong> (regulated by the MHRA) has a well-established safety profile for most women.<div class="highlight">Current NICE guidelines recommend HRT be offered to women with perimenopausal symptoms. If you\'re interested, ask your GP or visit a menopause specialist.</div>'},
  {q:'What is brain fog?',a:'Brain fog &#8212; difficulty concentrating, forgetting words, feeling mentally slow &#8212; is one of the most distressing and least-discussed symptoms of perimenopause. It\'s caused by <strong>oestrogen\'s effect on the hippocampus</strong>, the brain region central to memory and learning.<br><br>It typically improves once hormone levels stabilise (either naturally post-menopause or with HRT). Sleep deprivation and stress worsen it significantly.'},
  {q:'How does perimenopause affect sleep?',a:'Falling progesterone (which has a sedative effect) and night sweats disrupt sleep architecture, reducing <strong>deep and REM sleep</strong>. Poor sleep then cascades into worse fatigue, brain fog and mood symptoms.<br><br>Sleep hygiene strategies that help include: keeping the bedroom cool, avoiding alcohol and caffeine after 2pm, consistent sleep times, and addressing night sweats (HRT is highly effective for this).'},
  {q:'What do my hormone blood test results mean?',a:'Blood tests are one of the most useful tools for understanding where you are in perimenopause, but the results can be confusing. Here\'s what the key markers mean:<br><br><strong style="color:var(--accent1)">FSH (Follicle Stimulating Hormone)</strong> — produced by the pituitary gland to stimulate egg development. Rising FSH is a key indicator of perimenopause as the ovaries become less responsive. A reading above 10 IU/L suggests the ovaries are working harder; above 30 IU/L on two tests 6 weeks apart is used to confirm menopause in the UK for women over 50. <em>Note: FSH fluctuates significantly in perimenopause — a single reading can be misleading.</em><br><br><strong style="color:var(--accent1)">LH (Luteinising Hormone)</strong> — works alongside FSH to trigger ovulation. Rises with FSH as ovarian function declines.<br><br><strong style="color:var(--accent1)">Oestradiol (E2)</strong> — the main form of oestrogen. Levels fluctuate widely in perimenopause rather than declining steadily, which is why symptoms can feel unpredictable. Low oestradiol contributes to hot flashes, brain fog, vaginal dryness and bone loss.<br><br><strong style="color:var(--accent1)">Progesterone</strong> — produced after ovulation. Low progesterone (below 3 nmol/L mid-luteal) suggests anovulatory cycles are becoming more frequent — a hallmark of perimenopause.<br><br><strong style="color:var(--accent1)">Testosterone</strong> — often overlooked in women but important for energy, libido and mood. Declines gradually from the mid-30s.<br><br><strong style="color:var(--accent1)">TSH (Thyroid Stimulating Hormone)</strong> — thyroid dysfunction is common in perimenopausal women and can mimic or worsen symptoms. Worth checking if fatigue, weight gain or brain fog are prominent.<br><br><strong style="color:var(--accent1)">Vitamin D</strong> — deficiency is extremely common and worsens fatigue, mood and bone health. Optimal levels are generally considered above 75 nmol/L.<br><br><strong style="color:var(--accent1)">Ferritin</strong> — iron stores. Heavy or irregular periods can deplete ferritin, causing fatigue that is often mistaken for perimenopausal exhaustion.<div class="highlight">Reference ranges vary between labs. Always discuss your specific results with your GP or a menopause specialist — context matters as much as the numbers.</div>'},
  {q:'When should I see a doctor?',a:'Speak to your GP if:<br><ul style="margin:8px 0 0 16px;line-height:2;"><li>Symptoms are affecting your daily life</li><li>You have bleeding after confirmed menopause</li><li>You have very frequent spotting or prolonged heavy periods</li><li>Mood symptoms are severe or you feel you can\'t cope</li><li>You\'d like to discuss HRT or other treatments</li></ul><div class="highlight">You can also ask for a referral to a menopause specialist clinic. Many GPs now have specific menopause training.</div>'},
  {q:'What is PMDD and could it explain my symptoms?',a:'<strong>Premenstrual Dysphoric Disorder (PMDD)</strong> is a severe, hormone-sensitive mood disorder that causes significant psychological and physical symptoms in the 1&#8211;2 weeks before a period (the luteal phase), which resolve once bleeding begins.<br><br>PMDD affects around <strong>3&#8211;8% of people who menstruate</strong> and is distinct from ordinary PMS &#8212; the mood symptoms are often disabling, not merely uncomfortable. Common symptoms include severe anxiety, rage, depression, irritability, feeling out of control, insomnia, and brain fog &#8212; all time-locked to the luteal phase.<br><br><strong>PMDD and perimenopause often overlap</strong> and can be confused with each other. Fluctuating oestrogen in perimenopause can worsen pre-existing PMDD, and the luteal-phase pattern of PMDD can be mistaken for generalised perimenopausal mood instability.<div class="highlight">The key distinguishing feature of PMDD is <strong>cyclical timing</strong> &#8212; symptoms appear in the 1&#8211;2 weeks before your period and lift within a few days of it starting. Ember\'s daily logging can help you identify whether your mood symptoms follow this pattern.</div>If you suspect PMDD, speak to your GP. Treatment options include SSRIs (which can be taken only in the luteal phase), hormonal treatments such as the combined pill or HRT, and psychological support. PMDD is a recognised medical condition &#8212; you deserve specialist assessment and support.'},
  {q:'What is endometriosis?',a:'<strong>Endometriosis</strong> is a chronic condition where tissue similar to the lining of the womb grows outside it &#8212; on the ovaries, fallopian tubes, bowel, bladder, or elsewhere. It affects around <strong>1 in 10 people with a uterus</strong> and takes an average of 7&#8211;9 years to diagnose.<br><br>Common symptoms include:<ul style="margin:8px 0 0 16px;line-height:2;"><li>Severe period pain (beyond typical cramping)</li><li>Pelvic pain throughout the cycle</li><li>Pain during or after sex</li><li>Heavy or irregular bleeding</li><li>Fatigue, bloating, bowel or bladder symptoms</li><li>Difficulty conceiving</li></ul>Endometriosis symptoms can overlap with perimenopause, particularly around pain, fatigue, and irregular bleeding. Some people are diagnosed with both simultaneously.<div class="highlight"><strong>Ember Within is not designed to track endometriosis</strong> &#8212; it is a complex condition that deserves a dedicated tool and specialist care. If you recognise these symptoms, please speak to your GP and ask for a referral to a gynaecologist or endometriosis specialist. Endometriosis UK (endometriosis-uk.org) provides excellent support and resources.</div>'}
];

// ═══════════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════════
var logs = {};
try { logs = JSON.parse(localStorage.getItem('ember-logs') || '{}'); } catch(e) {}
var selFlow = null, selSymptoms = {}, selTriggers = {}, selMoods = {}, selCustomTags = {}, waterGlasses = 0;
var calYear, calMonth;

// ═══════════════════════════════════════════════════════════════
// SEED HISTORICAL DATA
// ═══════════════════════════════════════════════════════════════
function seed() {
  var changed = false;
  HISTORICAL.forEach(function(pair) {
    var sD = new Date(pair[0]+'T12:00:00'), eD = new Date(pair[1]+'T12:00:00');
    var total = Math.round((eD-sD)/86400000)+1, day=0, cur=new Date(sD);
    while (cur<=eD) {
      var ds = d2s(cur);
      if (!logs[ds]) {
        day++;
        var flow = (day===1||day===total)?'light':((total>=5&&(day===2||day===3))?'heavy':'medium');
        logs[ds]={date:ds,flow:flow,symptoms:[],triggers:[],moods:[],moodIntensity:3,energy:3,sleep:3,water:0,activity:'',notes:'Imported from period log',_imp:true};
        changed=true;
      }
      cur.setDate(cur.getDate()+1);
    }
  });
  if (changed) lsSet('ember-logs', logs);
}

// ═══════════════════════════════════════════════════════════════
// HELPERS
// ═══════════════════════════════════════════════════════════════
function d2s(d){return d.toISOString().split('T')[0];}
function tod(){return d2s(new Date());}
function fmtDate(ds){var d=new Date(ds+'T12:00:00');return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'});}
function fmtShort(ds){var d=new Date(ds+'T12:00:00');return d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});}
function lsGet(k){try{return JSON.parse(localStorage.getItem(k)||'null');}catch(e){return null;}}
function lsSet(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function getSettings(){return lsGet('ember-settings')||{};}
function saveSettings(s){lsSet('ember-settings',s);}
function toast(msg){var t=document.getElementById('toast');t.textContent=msg;t.classList.add('show');setTimeout(function(){t.classList.remove('show');},2500);}
function toggleTip(id){var el=document.getElementById(id);if(el)el.classList.toggle('open');}

// ═══════════════════════════════════════════════════════════════
// TABS
// ═══════════════════════════════════════════════════════════════




// ═══════════════════════════════════════════════════════════════
// LOG DAY
// ═══════════════════════════════════════════════════════════════
function selectFlow(flow) {
  // Clear all flow chips
  document.querySelectorAll('.flow-chip').forEach(function(b){
    b.className='flow-chip';
  });
  // Set selection
  selFlow = flow;
  // Find the matching chip and highlight it
  document.querySelectorAll('.flow-chip').forEach(function(b){
    if(b.dataset.flow === flow) b.classList.add('selected-'+flow);
  });
}
function toggleMood(btn) {
  var m=btn.dataset.mood;
  if(selMoods[m]){delete selMoods[m];btn.classList.remove('active');}
  else{selMoods[m]=true;btn.classList.add('active');}
}
function buildWaterRow(current) {
  waterGlasses = current||0;
  var row=document.getElementById('water-row');
  row.innerHTML='';
  for(var i=1;i<=8;i++){
    var btn=document.createElement('button');
    btn.className='water-btn'+(i<=waterGlasses?' filled':'');
    btn.innerHTML='&#128167;';
    btn.setAttribute('data-i',i);
    btn.onclick=(function(idx){return function(){waterGlasses=(waterGlasses===idx)?idx-1:idx;buildWaterRow(waterGlasses);};})(i);
    row.appendChild(btn);
  }
  var cnt=document.createElement('span');cnt.className='water-count';
  cnt.textContent=waterGlasses+'/8 glasses';row.appendChild(cnt);
}
var pendingLogDate = null;

function confirmOverwrite(){
  var ow=document.getElementById('overwrite-warn');if(ow)ow.style.display='none';
  if(pendingLogDate) commitLog(pendingLogDate);
  pendingLogDate=null;
}
function cancelOverwrite(){
  document.getElementById('overwrite-warn').style.display='none';
  pendingLogDate=null;
}
function commitLog(date) {
  logs[date]={
    date:date,flow:selFlow,
    symptoms:Object.keys(selSymptoms),triggers:Object.keys(selTriggers),
    customTags:Object.keys(selCustomTags),
    moods:Object.keys(selMoods),moodIntensity:Number(document.getElementById('mood-intensity').value),
    energy:Number(document.getElementById('energy-slider').value),
    sleep:(function(){var sv=getSleepValue();return sv.val;}()),
    sleepPct:(function(){var sv=getSleepValue();return sv.raw;}()),
    sleepMode:(function(){var sv=getSleepValue();return sv.mode;}()),
    water:waterGlasses,
    activity:document.getElementById('activity-select').value,
    notes:document.getElementById('log-notes').value
  };
  lsSet('ember-logs',logs);
  toast('Entry saved');
  resetLogForm();
}
function resetLogForm(){
  selFlow=null;selSymptoms={};selTriggers={};selMoods={};selCustomTags={};
  document.querySelectorAll('.flow-btn').forEach(function(b){b.className='flow-btn';});
  document.querySelectorAll('#symptom-grid .chip').forEach(function(c){c.classList.remove('active');});
  document.querySelectorAll('#trigger-grid .chip').forEach(function(c){c.classList.remove('active','trigger-active');});
  document.querySelectorAll('.mood-btn').forEach(function(b){b.classList.remove('active');});
  document.getElementById('mood-intensity').value=3;
  document.getElementById('energy-slider').value=3;
  document.getElementById('sleep-slider').value=3;
  var spEl=document.getElementById('sleep-pct');if(spEl)spEl.value='';
  document.getElementById('activity-select').value='';
  document.getElementById('log-notes').value='';
  document.getElementById('log-date').value=tod();
  buildWaterRow(0);
}
// ═══════════════════════════════════════════════════════════════
// CUSTOM TAGS
// ═══════════════════════════════════════════════════════════════
function getCustomTags() {
  var s=getSettings();
  return s.customTags||[];
}
function saveCustomTagList(tags) {
  var s=getSettings();s.customTags=tags;saveSettings(s);
}
function renderCustomTagGrid() {
  // Log Day grid
  var grid=document.getElementById('custom-tag-grid');
  if(!grid) return;
  var tags=getCustomTags();
  grid.innerHTML='';
  if(!tags.length){
    grid.innerHTML='<span style="font-size:0.78rem;color:var(--text-dim)">No custom tags yet — add one below or in Settings.</span>';
    return;
  }
  tags.forEach(function(tag){
    var c=document.createElement('div');
    c.className='chip'+(selCustomTags[tag]?' active':'');
    c.textContent=tag;
    c.style.borderColor='var(--gold)';
    if(selCustomTags[tag]) c.style.background='rgba(232,200,122,0.15)';
    c.onclick=function(){
      if(selCustomTags[tag]){
        delete selCustomTags[tag];
        c.classList.remove('active');
        c.style.background='';
      } else {
        selCustomTags[tag]=true;
        c.classList.add('active');
        c.style.background='rgba(232,200,122,0.15)';
      }
    };
    grid.appendChild(c);
  });
}
function renderSettingsTagGrid() {
  var grid=document.getElementById('settings-tag-grid');
  if(!grid) return;
  var tags=getCustomTags();
  if(!tags.length){
    grid.innerHTML='<span style="font-size:0.78rem;color:var(--text-dim)">No custom tags saved yet.</span>';
    return;
  }
  grid.innerHTML='';
  tags.forEach(function(tag){
    var wrap=document.createElement('div');
    wrap.style.cssText='display:inline-flex;align-items:center;gap:4px;background:var(--surface2);border:1px solid var(--gold);border-radius:20px;padding:5px 10px 5px 12px;margin:3px;';
    var label=document.createElement('span');
    label.style.cssText='font-size:0.8rem;color:var(--gold);';
    label.textContent=tag;
    var del=document.createElement('button');
    del.innerHTML='&#215;';
    del.style.cssText='background:none;border:none;color:var(--text-dim);cursor:pointer;font-size:0.9rem;padding:0 2px;line-height:1;';
    del.title='Remove tag';
    del.onclick=function(){deleteCustomTag(tag);};
    wrap.appendChild(label);
    wrap.appendChild(del);
    grid.appendChild(wrap);
  });
}
function saveCustomTag() {
  var input=document.getElementById('settings-tag-input');
  var val=input.value.trim();
  var status=document.getElementById('settings-tag-status');
  if(!val){status.textContent='Please enter a tag name.';return;}
  var tags=getCustomTags();
  // Normalise to title case, deduplicate
  var normalised=val.charAt(0).toUpperCase()+val.slice(1);
  if(tags.indexOf(normalised)>-1){status.textContent='"'+normalised+'" already exists.';return;}
  if(tags.length>=30){status.textContent='Maximum 30 custom tags reached.';return;}
  tags.push(normalised);
  saveCustomTagList(tags);
  input.value='';
  status.textContent='Tag "'+normalised+'" saved.';
  renderSettingsTagGrid();
  renderCustomTagGrid();
  setTimeout(function(){status.textContent='';},2500);
}
function deleteCustomTag(tag) {
  var tags=getCustomTags().filter(function(t){return t!==tag;});
  saveCustomTagList(tags);
  // Also remove from any active selection
  delete selCustomTags[tag];
  renderSettingsTagGrid();
  renderCustomTagGrid();
}
function addQuickTag() {
  // Add a tag from the Log Day quick-add input — saves to library AND selects it
  var input=document.getElementById('new-tag-input');
  var val=input.value.trim();
  if(!val) return;
  var normalised=val.charAt(0).toUpperCase()+val.slice(1);
  var tags=getCustomTags();
  if(tags.indexOf(normalised)===-1 && tags.length<30){
    tags.push(normalised);
    saveCustomTagList(tags);
  }
  selCustomTags[normalised]=true;
  input.value='';
  renderCustomTagGrid();
}

// ═══════════════════════════════════════════════════════════════
// APPLE HEALTH / WEARABLE CSV IMPORT
// Reads exported CSVs and merges resting_heart_rate, sleep, temp
// into existing Ember log entries (creates stub entries if needed)
// ═══════════════════════════════════════════════════════════════
function showHealthExportGuide() {
  var el=document.getElementById('health-export-guide');
  el.style.display=el.style.display==='none'?'block':'none';
}
function importHealthCSV(event) {
  var file=event.target.files[0];
  var statusEl=document.getElementById('health-import-status');
  if(!file){return;}
  statusEl.textContent='Reading file...';
  var reader=new FileReader();
  reader.onload=function(e){
    try {
      var text=e.target.result;
      var lines=text.split('\n').map(function(l){return l.trim();}).filter(Boolean);
      if(lines.length<2){statusEl.textContent='File appears empty.';return;}

      // Parse header row — normalise column names
      var headers=lines[0].split(',').map(function(h){
        return h.replace(/^"|"$/g,'').toLowerCase().replace(/\s+/g,'_');
      });

      // Column index lookup
      function col(names) {
        for(var i=0;i<names.length;i++){
          var idx=headers.indexOf(names[i]);
          if(idx>-1) return idx;
        }
        return -1;
      }
      var dateCol  = col(['date','startdate','start_date','day']);
      var hrCol    = col(['resting_heart_rate','restingheartrate','resting_hr','hr_resting']);
      var sleepCol = col(['sleep_duration_hours','sleep_hours','total_sleep','sleep_duration','asleep_duration']);
      var tempCol  = col(['temperature_deviation','skin_temp_deviation','temp_deviation','body_temperature','temperature']);

      if(dateCol===-1){statusEl.textContent='Could not find a date column. Check the column is named "date".';return;}
      if(hrCol===-1&&sleepCol===-1&&tempCol===-1){
        statusEl.textContent='No recognised health columns found (resting_heart_rate, sleep_duration_hours, temperature_deviation).';
        return;
      }

      var merged=0, skipped=0;
      lines.slice(1).forEach(function(line){
        var cols=line.split(',').map(function(c){return c.replace(/^"|"$/g,'').trim();});
        var rawDate=cols[dateCol]||'';
        // Normalise date to YYYY-MM-DD
        var ds='';
        var m;
        if((m=rawDate.match(/^(\d{4})-(\d{2})-(\d{2})/))) {
          ds=m[1]+'-'+m[2]+'-'+m[3];
        } else if((m=rawDate.match(/^(\d{2})\/(\d{2})\/(\d{4})/))) {
          ds=m[3]+'-'+m[2]+'-'+m[1]; // DD/MM/YYYY
        } else if((m=rawDate.match(/^(\d{2})-(\d{2})-(\d{4})/))) {
          ds=m[3]+'-'+m[2]+'-'+m[1];
        }
        if(!ds){skipped++;return;}

        // Get or create stub log entry
        if(!logs[ds]) logs[ds]={date:ds,_health:true};

        var updated=false;
        if(hrCol>-1&&cols[hrCol]&&!isNaN(Number(cols[hrCol]))){
          logs[ds].restingHR=Number(cols[hrCol]);updated=true;
        }
        if(sleepCol>-1&&cols[sleepCol]&&!isNaN(Number(cols[sleepCol]))){
          // If Ember already has a sleep entry from manual log, keep it; health data goes to separate key
          logs[ds].sleepHours=Number(cols[sleepCol]);updated=true;
        }
        if(tempCol>-1&&cols[tempCol]&&!isNaN(Number(cols[tempCol]))){
          logs[ds].tempDeviation=Number(cols[tempCol]);updated=true;
        }
        if(updated) merged++;
      });

      lsSet('ember-logs',logs);
      statusEl.innerHTML='<span style="color:var(--accent3)">&#10003; Imported health data for '+merged+' days'+(skipped?' ('+skipped+' rows skipped)':'')+'.</span>';
      event.target.value='';
    } catch(err) {
      statusEl.textContent='Error reading file: '+err.message;
    }
  };
  reader.readAsText(file);
}

function renderLogMeds() {
  var s=getSettings(), meds=s.medications||[];
  var el=document.getElementById('log-meds-list');
  if(!meds.length){el.innerHTML='<div style="font-size:0.8rem;color:var(--text-dim)">No medications added yet. Go to Settings &#8250; HRT &amp; Medications to add yours.</div>';return;}
  el.innerHTML=meds.map(function(m){
    return '<div class="med-item"><div class="med-dot"></div><div class="med-info"><div class="med-name">'+m.name+'</div><div class="med-detail">'+m.type+' &middot; '+m.dose+' &middot; '+m.freq+'</div></div></div>';
  }).join('');
}

// ═══════════════════════════════════════════════════════════════
// CALENDAR
// ═══════════════════════════════════════════════════════════════
function predSets() {
  var pred={},over={};
  var now=new Date();now.setHours(12,0,0,0);
  var s=getSettings();
  var periodLen=(s.periodLenDays||5)-1;
  var starts=calcPredStarts();
  starts.forEach(function(start){
    var sD=new Date(start+'T12:00:00'),eD=new Date(sD.getTime()+periodLen*86400000);
    var wS=new Date(sD.getTime()-3*86400000),wE=new Date(eD.getTime()+3*86400000);
    var isLate=now>wE,isCur=now>=wS&&now<=wE;
    var cur=new Date(sD);
    while(cur<=eD){var ds=d2s(cur);if(isLate||isCur)over[ds]=true;else pred[ds]=true;cur.setDate(cur.getDate()+1);}
  });
  return{pred:pred,over:over};
}
function renderCal() {
  var MN=['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('cal-month-label').textContent=MN[calMonth]+' '+calYear;
  var grid=document.getElementById('cal-grid'),toDay=tod();
  var first=new Date(calYear,calMonth,1).getDay(),days=new Date(calYear,calMonth+1,0).getDate();
  var sets=predSets();
  var html=['Su','Mo','Tu','We','Th','Fr','Sa'].map(function(d){return '<div class="cal-day-name">'+d+'</div>';}).join('');
  for(var d=1;d<=days;d++){
    var m=String(calMonth+1).padStart(2,'0'),dd=String(d).padStart(2,'0'),ds=calYear+'-'+m+'-'+dd;
    var log=logs[ds],cls='cal-day';
    var style=d===1&&first>0?' style="grid-column-start:'+(first+1)+'"':'';
    if(ds===toDay)cls+=' today';
    if(log){cls+=' has-log';if(log.flow)cls+=' flow-'+log.flow;}
    else if(sets.over[ds])cls+=' overdue';
    else if(sets.pred[ds])cls+=' predicted';
    var dot=(log||sets.pred[ds]||sets.over[ds])?'<div class="dot"></div>':'';
    var clk=log?'onclick="showDetail(\''+ds+'\')"':'';
    html+='<div class="'+cls+'"'+style+' '+clk+'><div class="cal-day-inner">'+d+dot+'</div></div>';
  }
  grid.innerHTML=html;
}
function changeMonth(dir){calMonth+=dir;if(calMonth>11){calMonth=0;calYear++;}if(calMonth<0){calMonth=11;calYear--;}renderCal();}

// ═══════════════════════════════════════════════════════════════
// HISTORY
// ═══════════════════════════════════════════════════════════════
function renderHistory() {
  var el=document.getElementById('history-list');
  var keys=Object.keys(logs).filter(function(k){return /^\d{4}-\d{2}-\d{2}$/.test(k);}).sort(function(a,b){return a.localeCompare(b);});
  if(!keys.length){
    el.innerHTML='<div class="card" style="text-align:center;padding:28px 20px;">'
      +'<div style="font-family:\'Fraunces\',serif;font-style:italic;font-size:1.1rem;color:var(--dim);margin-bottom:8px;">Nothing logged yet</div>'
      +'<div style="font-size:0.74rem;color:var(--dim);margin-bottom:18px;line-height:1.6;">Start tracking your symptoms, flow and mood to build your health picture.</div>'
      +'<button onclick="showTab(\'log\')" style="background:var(--ember);border:none;border-radius:var(--r2);color:#fff;font-family:\'DM Sans\',sans-serif;font-size:0.78rem;font-weight:500;padding:10px 24px;cursor:pointer;box-shadow:0 3px 12px rgba(217,119,87,0.3);">Log Today</button>'
      +'</div>';
    return;
  }

  // Group consecutive flow days into period blocks
  var periods=[], nonFlow=[];
  var i=0;
  while(i<keys.length){
    var d=keys[i],l=logs[d];
    if(l.flow&&l.flow!=='none'){
      // Start of a period block — collect consecutive flow days
      var block=[d];
      while(i+1<keys.length){
        var next=keys[i+1],nl=logs[next];
        var gap=Math.round((new Date(next+'T12:00:00')-new Date(d+'T12:00:00'))/86400000);
        if(nl.flow&&nl.flow!=='none'&&gap<=2){block.push(next);i++;d=next;}
        else break;
      }
      periods.push({start:block[0],end:block[block.length-1],days:block.length});
    } else {
      nonFlow.push(d);
    }
    i++;
  }

  // Sort periods newest first
  periods.sort(function(a,b){return b.start.localeCompare(a.start);});
  nonFlow.sort(function(a,b){return b.localeCompare(a);});

  // Render period blocks
  var periodHtml=periods.map(function(p){
    var label=p.start===p.end?fmtDate(p.start):fmtShort(p.start)+' - '+fmtDate(p.end);
    var duration=p.days===1?'1 day':p.days+' days';
    return '<div class="history-item" onclick="showDetail(\''+p.start+'\')">'
      +'<div class="history-date">'+label+'</div>'
      +'<div class="history-duration">'+duration+'</div>'
      +'</div>';
  }).join('');

  // Render non-flow days (symptoms only entries) compactly
  var nonFlowHtml=nonFlow.length?'<div class="history-section-label">Other logged days</div>'+nonFlow.map(function(date){
    var l=logs[date];
    var sx=(l.symptoms&&l.symptoms.length)?l.symptoms.slice(0,2).join(', ')+(l.symptoms.length>2?' +'+(l.symptoms.length-2):''):'-';
    return '<div class="history-item history-item--compact" onclick="showDetail(\''+date+'\')">'
      +'<div class="history-date">'+fmtDate(date)+'</div>'
      +'<div class="history-symptoms">'+sx+'</div>'
      +'</div>';
  }).join(''):'';

  el.innerHTML=(periodHtml||'<div class="empty" style="padding:20px">No period days logged yet.</div>')+nonFlowHtml;
}

// ═══════════════════════════════════════════════════════════════
// DETAIL
// ═══════════════════════════════════════════════════════════════
function showDetail(ds) {
  var log=logs[ds];if(!log)return;
  var FN={none:'No Flow',spot:'Spotting',light:'Light',medium:'Medium',heavy:'Heavy'};
  var EL=['','Very Low','Low','Moderate','High','Very High'];
  var ACT={rest:'Rest day',light:'Light activity',moderate:'Moderate exercise',intense:'Intense exercise'};
  var h='<div class="detail-date">'+fmtDate(ds)+'</div>';
  if(log.flow)h+='<div class="detail-row"><div class="detail-label">Flow</div><div class="detail-val" style="color:'+(FLOW_COLORS[log.flow]||'inherit')+'">'+(FN[log.flow]||log.flow)+'</div></div>';
  if(log.symptoms&&log.symptoms.length)h+='<div class="detail-row"><div class="detail-label">Symptoms</div><div class="detail-val">'+log.symptoms.map(function(s){return '<span class="tag">'+s+'</span>';}).join('')+'</div></div>';
  if(log.triggers&&log.triggers.length)h+='<div class="detail-row"><div class="detail-label">Triggers</div><div class="detail-val">'+log.triggers.map(function(s){return '<span class="tag trig">'+s+'</span>';}).join('')+'</div></div>';
  if(log.moods&&log.moods.length)h+='<div class="detail-row"><div class="detail-label">Mood</div><div class="detail-val">'+log.moods.join(', ')+(log.moodIntensity?' (intensity '+log.moodIntensity+'/5)':'')+'</div></div>';
  if(log.energy)h+='<div class="detail-row"><div class="detail-label">Energy</div><div class="detail-val">'+(EL[log.energy]||log.energy)+'</div></div>';
  if(log.sleep)h+='<div class="detail-row"><div class="detail-label">Sleep</div><div class="detail-val">'+(log.sleepMode==='pct'&&log.sleepPct!==null?log.sleepPct+'%':(EL[log.sleep]||log.sleep))+'</div></div>';
  if(log.water)h+='<div class="detail-row"><div class="detail-label">Water</div><div class="detail-val">'+log.water+' glasses</div></div>';
  if(log.activity)h+='<div class="detail-row"><div class="detail-label">Activity</div><div class="detail-val">'+(ACT[log.activity]||log.activity)+'</div></div>';
  if(log.notes)h+='<div class="detail-row"><div class="detail-label">Notes</div><div class="detail-val" style="font-style:italic;color:var(--text-dim)">'+log.notes+'</div></div>';
  if(log.customTags&&log.customTags.length)h+='<div class="detail-row"><div class="detail-label">Tags</div><div class="detail-val">'+log.customTags.map(function(t){return '<span class="tag" style="border-color:var(--gold);color:var(--gold)">'+t+'</span>';}).join('')+'</div></div>';
  // Medications for that day (always show from settings)
  var s=getSettings(),meds=s.medications||[];
  if(meds.length)h+='<div class="detail-row"><div class="detail-label">Meds</div><div class="detail-val">'+meds.map(function(m){return '<span class="tag med">'+m.name+'</span>';}).join('')+'</div></div>';
  h+='<div style="display:flex;gap:8px;margin-top:16px;">';
  h+='<button class="btn-primary" style="flex:2;padding:11px" onclick="loadEntryForEdit(\''+ds+'\')">Edit Entry</button>';
  h+='<button class="btn-delete" style="flex:1;margin-top:0;padding:11px;text-align:center;" onclick="delEntry(\''+ds+'\')">Delete</button>';
  h+='</div>';
  document.getElementById('detail-content').innerHTML=h;
  document.getElementById('detail-overlay').classList.add('open');
}
function closeDetail(e){if(!e||e.target===document.getElementById('detail-overlay'))document.getElementById('detail-overlay').classList.remove('open');}
function loadEntryForEdit(ds) {
  var log=logs[ds];if(!log)return;
  closeDetail();
  showTab('log');
  fillLogForm(ds);
}
function fillLogForm(ds){
  var log=logs[ds];if(!log)return;
  document.getElementById('log-date').value=ds;
  // Flow — selectFlow uses 'selected-{flow}' classes
  selFlow=log.flow||null;
  document.querySelectorAll('.flow-btn').forEach(function(b){
    b.className='flow-btn';
    if(b.dataset.flow===selFlow) b.classList.add('selected-'+selFlow);
  });
  // Symptoms
  selSymptoms={};
  document.querySelectorAll('#symptom-grid .chip').forEach(function(c){
    var on=log.symptoms&&log.symptoms.indexOf(c.textContent)>-1;
    c.classList.toggle('active',on);
    if(on) selSymptoms[c.textContent]=true;
  });
  // Triggers
  selTriggers={};
  document.querySelectorAll('#trigger-grid .chip').forEach(function(c){
    var on=log.triggers&&log.triggers.indexOf(c.textContent)>-1;
    c.classList.toggle('active',on);
    c.classList.toggle('trigger-active',on);
    if(on) selTriggers[c.textContent]=true;
  });
  // Moods
  selMoods={};
  document.querySelectorAll('.mood-btn').forEach(function(b){
    var on=log.moods&&log.moods.indexOf(b.dataset.mood)>-1;
    b.classList.toggle('active',on);
    if(on) selMoods[b.dataset.mood]=true;
  });
  // Sliders — just set value, no separate display element needed
  var miEl=document.getElementById('mood-intensity');
  if(miEl&&log.moodIntensity) miEl.value=log.moodIntensity;
  var enEl=document.getElementById('energy-slider');
  if(enEl&&log.energy) enEl.value=log.energy;
  var slEl=document.getElementById('sleep-slider');
  var spEl=document.getElementById('sleep-pct');
  if(log.sleepMode==='pct'&&log.sleepPct!==null&&spEl){
    spEl.value=log.sleepPct;
  } else if(slEl&&log.sleep){
    slEl.value=log.sleep;
  }
  // Water
  waterGlasses=log.water||0;
  buildWaterRow(waterGlasses);
  // Notes
  var notesEl=document.getElementById('log-notes');
  if(notesEl) notesEl.value=log.notes||'';
  // Custom tags
  selCustomTags={};
  if(log.customTags){log.customTags.forEach(function(t){selCustomTags[t]=true;});}
  renderCustomTagGrid();
  toast('Entry loaded \u2014 make changes and tap Save');
}
function delEntry(ds){
  if(!confirm('Delete this entry?'))return;
  delete logs[ds];lsSet('ember-logs',logs);
  closeDetail();renderHistory();toast('Entry deleted');
}

// ═══════════════════════════════════════════════════════════════
// PREDICT
// ═══════════════════════════════════════════════════════════════
function getLastPeriodDate() {
  var flowDates=Object.keys(logs).filter(function(d){return /^\d{4}-\d{2}-\d{2}$/.test(d)&&logs[d].flow&&logs[d].flow!=='none';}).sort();
  return flowDates.length?flowDates[flowDates.length-1]:null;
}
// getCycleLengths: measures gap between CYCLE STARTS (first day of each bleed),
// not between consecutive flow days — fixes off-by-N error for multi-day periods.
// By default excludes seeded/imported entries for accurate anomaly detection.
function getCycleLengths(includeImported) {
  var days=Object.keys(logs).filter(function(d){
    if(!/^\d{4}-\d{2}-\d{2}$/.test(d)) return false;
    var l=logs[d];
    return l.flow&&l.flow!=='none'&&(includeImported||!l._imp);
  }).sort();

  // Find cycle start days: first flow day after a non-flow (or gap >1 day)
  var starts=[];
  for(var i=0;i<days.length;i++){
    if(i===0){starts.push(days[i]);continue;}
    var gap=Math.round((new Date(days[i]+'T12:00:00')-new Date(days[i-1]+'T12:00:00'))/86400000);
    if(gap>1) starts.push(days[i]); // new cycle started
  }

  var cycles=[];
  for(var j=1;j<starts.length;j++){
    var diff=Math.round((new Date(starts[j]+'T12:00:00')-new Date(starts[j-1]+'T12:00:00'))/86400000);
    cycles.push({gap:diff,from:starts[j-1],to:starts[j]});
  }
  return cycles;
}


// ═══════════════════════════════════════════════════════════════
// TREND CHART — 30-day energy & sleep SVG line chart
// ═══════════════════════════════════════════════════════════════
function renderTrendChart() {
  var el=document.getElementById('trend-chart');
  if(!el) return;

  // Build last 30 days
  var days=[], now=new Date(); now.setHours(12,0,0,0);
  for(var i=29;i>=0;i--){
    var d=new Date(now.getTime()-i*86400000);
    days.push(d2s(d));
  }

  var W=el.offsetWidth||320, H=140, PAD={top:12,right:12,bottom:28,left:22};
  var cW=W-PAD.left-PAD.right, cH=H-PAD.top-PAD.bottom;
  var n=days.length;

  function xPos(i){return PAD.left+Math.round(i/(n-1)*cW);}
  function yPos(v){return PAD.top+Math.round((1-(v-1)/4)*cH);} // scale 1-5

  // Build point arrays
  var ePoints=[], sPoints=[];
  days.forEach(function(d,i){
    var log=logs[d];
    if(log&&log.energy) ePoints.push({x:xPos(i),y:yPos(Number(log.energy)),v:log.energy,d:d});
    if(log&&log.sleep)  sPoints.push({x:xPos(i),y:yPos(Number(log.sleep)),v:log.sleep,d:d});
  });

  function polyline(pts,col){
    if(pts.length<2) return '';
    var path=pts.map(function(p,i){return (i===0?'M':'L')+p.x+','+p.y;}).join(' ');
    return '<path d="'+path+'" fill="none" stroke="'+col+'" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" opacity="0.85"/>';
  }
  function dots(pts,col){
    return pts.map(function(p){
      return '<circle cx="'+p.x+'" cy="'+p.y+'" r="3" fill="'+col+'" opacity="0.9"/>';
    }).join('');
  }

  // Y-axis gridlines & labels
  var grid='';
  [1,2,3,4,5].forEach(function(v){
    var y=yPos(v);
    grid+='<line x1="'+PAD.left+'" y1="'+y+'" x2="'+(PAD.left+cW)+'" y2="'+y+'" stroke="rgba(255,255,255,0.06)" stroke-width="1"/>';
    grid+='<text x="'+(PAD.left-4)+'" y="'+(y+4)+'" text-anchor="end" class="chart-label">'+v+'</text>';
  });

  // X-axis date labels (every 7 days)
  var xlabels='';
  [0,7,14,21,29].forEach(function(i){
    var d=new Date(days[i]+'T12:00:00');
    var label=d.toLocaleDateString('en-GB',{day:'numeric',month:'short'});
    xlabels+='<text x="'+xPos(i)+'" y="'+(H-6)+'" text-anchor="middle" class="chart-label">'+label+'</text>';
  });

  var noData=ePoints.length===0&&sPoints.length===0;
  var inner=noData
    ?'<text x="'+(W/2)+'" y="'+(H/2)+'" text-anchor="middle" fill="rgba(255,255,255,0.3)" font-size="12">No data in last 30 days</text>'
    :grid+polyline(ePoints,'#c084d4')+polyline(sPoints,'#7dd3c0')+dots(ePoints,'#c084d4')+dots(sPoints,'#7dd3c0')+xlabels;

  el.innerHTML='<div class="chart-wrap"><svg class="chart-svg" viewBox="0 0 '+W+' '+H+'" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg></div>'
    +(noData?'':'<div class="chart-legend"><span><span class="chart-legend-dot" style="background:#c084d4"></span>Energy</span><span><span class="chart-legend-dot" style="background:#7dd3c0"></span>Sleep</span><span style="margin-left:auto;font-size:0.68rem">Scale 1–5</span></div>');
}

// ═══════════════════════════════════════════════════════════════
// SCORE SPARKLINE — peri score trend over time
// ═══════════════════════════════════════════════════════════════
function renderScoreSparkline() {
  var el=document.getElementById('peri-score-sparkline');
  if(!el) return;
  var s=getSettings(), scores=s.periScores||{};
  var max=PERI_SX.length*4;
  var keys=Object.keys(scores).filter(function(k){return k!=='_latest';}).sort();
  if(keys.length<2){el.innerHTML='<div style="font-size:0.78rem;color:var(--text-dim)">Save at least 2 scores to see your trend.</div>';return;}

  var vals=keys.map(function(k){return Object.values(scores[k]).reduce(function(a,b){return a+Number(b);},0);});
  var W=el.offsetWidth||320, H=60, PAD={top:8,right:8,bottom:8,left:8};
  var cW=W-PAD.left-PAD.right, cH=H-PAD.top-PAD.bottom;
  var n=vals.length;
  function xP(i){return PAD.left+Math.round(i/(n-1)*cW);}
  function yP(v){return PAD.top+Math.round((1-v/max)*cH);}

  var pts=vals.map(function(v,i){return {x:xP(i),y:yP(v),v:v};});
  var path=pts.map(function(p,i){return (i===0?'M':'L')+p.x+','+p.y;}).join(' ');
  // Filled area
  var area=path+' L'+pts[pts.length-1].x+','+(PAD.top+cH)+' L'+pts[0].x+','+(PAD.top+cH)+' Z';

  // Colour based on trend
  var trend=vals[vals.length-1]-vals[0];
  var col=trend>0?'#e07090':trend<0?'#7dd3c0':'#c084d4';

  var dotsSvg=pts.map(function(p){return '<circle cx="'+p.x+'" cy="'+p.y+'" r="3.5" fill="'+col+'"/>';}).join('');

  // Labels for first, last
  var firstLabel=keys[0]?new Date(keys[0]+'T12:00:00').toLocaleDateString('en-GB',{month:'short',year:'2-digit'}):'';
  var lastLabel=keys[n-1]?new Date(keys[n-1]+'T12:00:00').toLocaleDateString('en-GB',{month:'short',year:'2-digit'}):'';
  var trendWord=trend>5?'&#8593; Worsening':trend<-5?'&#8595; Improving':'&#8594; Stable';
  var trendCol=trend>5?'#e07090':trend<-5?'#7dd3c0':'#c084d4';

  el.innerHTML='<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">'
    +'<span style="font-size:0.72rem;color:var(--text-dim)">Score over time ('+n+' entries)</span>'
    +'<span style="font-size:0.75rem;font-weight:600;color:'+trendCol+'">'+trendWord+'</span>'
    +'</div>'
    +'<div class="chart-wrap"><svg viewBox="0 0 '+W+' '+H+'" style="width:100%;height:'+H+'px" xmlns="http://www.w3.org/2000/svg">'
    +'<path d="'+area+'" fill="'+col+'" opacity="0.12"/>'
    +'<path d="'+path+'" fill="none" stroke="'+col+'" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>'
    +dotsSvg
    +'<text x="'+pts[0].x+'" y="'+(H-1)+'" text-anchor="start" class="chart-label">'+firstLabel+'</text>'
    +'<text x="'+pts[n-1].x+'" y="'+(H-1)+'" text-anchor="end" class="chart-label">'+lastLabel+'</text>'
    +'</svg></div>';
}

// ═══════════════════════════════════════════════════════════════
// INSIGHTS
// ═══════════════════════════════════════════════════════════════


// ═══════════════════════════════════════════════════════════════
// HORMONE PATTERN DETECTION
// Based on the algorithm suggested in review, adapted for Ember's
// data structure, mobile-compatible JS, and corrected cycle logic.
// ═══════════════════════════════════════════════════════════════
function detectHormonePatterns() {
  // Step 1 — Get sorted entries, excluding seeded/imported data
  var entries = Object.keys(logs).filter(function(k){return /^\d{4}-\d{2}-\d{2}$/.test(k);}).sort().map(function(d){return{date:d,data:logs[d]};})
    .filter(function(e){return !e.data._imp;});
  if(entries.length < 20) return null;

  // Step 2 — Identify cycle START days only (first day of each bleed,
  // not every flow day — consecutive flow days must not reset the counter)
  var cycleStarts = [];
  var prevWasFlow = false;
  entries.forEach(function(e){
    var isFlow = e.data.flow && e.data.flow !== 'none';
    if(isFlow && !prevWasFlow) cycleStarts.push(e.date);
    prevWasFlow = isFlow;
  });
  if(cycleStarts.length < 2) return null;

  // Step 3 — Assign a cycle day number to each log entry
  // (day 1 = first day of bleed, counts up until next cycle start)
  function getCycleDay(dateStr) {
    var lastStart = null;
    for(var i = cycleStarts.length - 1; i >= 0; i--) {
      if(cycleStarts[i] <= dateStr) { lastStart = cycleStarts[i]; break; }
    }
    if(!lastStart) return null;
    var diff = Math.round(
      (new Date(dateStr+'T12:00:00') - new Date(lastStart+'T12:00:00')) / 86400000
    );
    return diff + 1;
  }

  // Step 4 — Map each symptom to the cycle days it appeared on
  var symptomMap = {};
  entries.forEach(function(e){
    var cd = getCycleDay(e.date);
    if(!cd || cd > 60) return; // ignore outlier cycle days
    (e.data.symptoms || []).forEach(function(sx){
      if(!symptomMap[sx]) symptomMap[sx] = [];
      symptomMap[sx].push(cd);
    });
  });

  // Step 5 — Detect tight clusters using mean + standard deviation
  // Require at least 4 occurrences spread across at least 2 separate
  // cycles (not just 4 consecutive days in one period)
  var patterns = [];
  Object.keys(symptomMap).forEach(function(sx){
    var days = symptomMap[sx];
    if(days.length < 4) return;

    var avg = days.reduce(function(a,b){return a+b;},0) / days.length;
    var variance = days.reduce(function(s,d){return s+Math.pow(d-avg,2);},0) / days.length;
    var spread = Math.sqrt(variance);

    // Only tight clusters — spread <= 5 cycle days
    if(spread <= 5) {
      var start = Math.max(1, Math.round(avg - spread));
      var end   = Math.round(avg + spread);
      patterns.push({sx:sx, avgDay:Math.round(avg), start:start, end:end, spread:Math.round(spread), count:days.length});
    }
  });

  if(!patterns.length) return [];
  patterns.sort(function(a,b){return b.count - a.count;});
  return patterns;
}

// Predict next symptom window using real cycle avg + detected cluster day
function predictNextWindow(pattern) {
  var cycles = getCycleLengths(true).filter(function(c){return c.gap < 100;});
  if(!cycles.length) return null;
  var avgCycleLen = Math.round(cycles.reduce(function(a,c){return a+c.gap;},0) / cycles.length);
  var lastFlow = getLastPeriodDate();
  if(!lastFlow) return null;
  var nextStart = new Date(lastFlow+'T12:00:00');
  nextStart.setDate(nextStart.getDate() + avgCycleLen);
  var winStart = new Date(nextStart);winStart.setDate(winStart.getDate() + pattern.start - 1);
  var winEnd   = new Date(nextStart);winEnd.setDate(winEnd.getDate()   + pattern.end   - 1);
  return {start: d2s(winStart), end: d2s(winEnd)};
}

function renderHormonePatterns() {
  var el = document.getElementById('hormone-insights');
  if(!el) return;
  var patterns = detectHormonePatterns();
  var pmdd = detectPmddPattern();

  var html = '';

  // PMDD flag — shown first if detected
  if(pmdd && pmdd.detected) {
    html += '<div class="anomaly-alert" style="background:rgba(232,122,160,0.12);border-color:rgba(232,122,160,0.35);margin-bottom:14px;">'
      + '<strong style="color:#e07090">&#9888; Possible PMDD pattern detected</strong><br>'
      + '<span style="font-size:0.78rem;line-height:1.6">Mood symptoms ('
      + pmdd.symptoms.join(', ')
      + ') appear significantly more often in your luteal phase (cycle days 15&#8211;28) than earlier in your cycle '
      + '('+pmdd.lutealpct+'% vs '+pmdd.follicularpct+'% of days). '
      + 'This may be worth discussing with your GP &#8212; see the <strong>PMDD</strong> article in Learn for more information.</span>'
      + '</div>';
  } else if(pmdd && pmdd.insufficient) {
    // Don't show anything — not enough data yet
  }

  if(patterns === null) {
    html += '<div style="font-size:0.8rem;color:var(--text-dim);padding:8px 0">Keep logging &#8212; pattern detection needs at least 20 days of data and 2 complete cycles.</div>';
    el.innerHTML = html;
    return;
  }
  if(!patterns.length) {
    html += '<div style="font-size:0.8rem;color:var(--text-dim);padding:8px 0">No strong repeating symptom patterns detected yet. Keep logging across multiple cycles to build a picture.</div>';
    el.innerHTML = html;
    return;
  }

  html += '<div style="font-size:0.78rem;color:var(--text-dim);margin-bottom:14px;line-height:1.6">Symptoms that cluster at consistent points in your cycle, based on your logged data.</div>';
  patterns.slice(0,5).forEach(function(p){
    var next = predictNextWindow(p);
    var nextStr = next ? ' <span style="color:var(--gold);font-size:0.72rem">Next est. '+fmtShort(next.start)+'&#8211;'+fmtShort(next.end)+'</span>' : '';
    html += '<div class="corr-row">'
      + '<strong>'+p.sx+'</strong> tends to appear around cycle day '+p.start+'&#8211;'+p.end
      + ' (avg day '+p.avgDay+', seen '+p.count+' times)'
      + nextStr
      + '</div>';
  });
  el.innerHTML = html;
}

// ═══════════════════════════════════════════════════════════════
// PMDD PATTERN DETECTION
// Looks for emotional symptom clustering in the luteal phase
// (approx cycle days 15-28) vs follicular phase (days 1-14)
// ═══════════════════════════════════════════════════════════════
function detectPmddPattern() {
  var PMDD_MOODS = ['Anxious','Irritable','Low','Tearful'];
  var PMDD_SX    = ['Anxiety / low mood', 'Mood swings / irritability', 'Insomnia', 'Brain fog', 'Fatigue'];

  // Use manual entries only
  var entries = Object.keys(logs).filter(function(k){return /^\d{4}-\d{2}-\d{2}$/.test(k);}).sort().map(function(d){return{date:d,data:logs[d]};})
    .filter(function(e){return !e.data._imp;});
  if(entries.length < 14) return {insufficient:true};

  // Need cycle starts
  var cycleStarts = [];
  var prevWasFlow = false;
  entries.forEach(function(e){
    var isFlow = e.data.flow && e.data.flow !== 'none';
    if(isFlow && !prevWasFlow) cycleStarts.push(e.date);
    prevWasFlow = isFlow;
  });
  if(cycleStarts.length < 2) return {insufficient:true};

  // Get avg cycle length to estimate luteal phase start
  var cycles = getCycleLengths(false).filter(function(c){return c.gap>=15&&c.gap<100;});
  var avgCycle = cycles.length ? Math.round(cycles.reduce(function(a,c){return a+c.gap;},0)/cycles.length) : 28;
  var lutealStart = Math.max(avgCycle - 14, 12); // luteal phase = last ~14 days

  // Assign cycle day to each entry
  var follicularDays = [], lutealDays = [];
  entries.forEach(function(e){
    var lastStart = null;
    for(var i = cycleStarts.length-1; i >= 0; i--){
      if(cycleStarts[i] <= e.date){lastStart = cycleStarts[i]; break;}
    }
    if(!lastStart) return;
    var cycleDay = Math.round((new Date(e.date+'T12:00:00') - new Date(lastStart+'T12:00:00'))/86400000) + 1;
    if(cycleDay >= 1 && cycleDay < lutealStart) follicularDays.push(e);
    else if(cycleDay >= lutealStart) lutealDays.push(e);
  });

  if(follicularDays.length < 5 || lutealDays.length < 5) return {insufficient:true};

  // Count days with PMDD-related mood or symptom logged
  function hasPmddSignal(entry) {
    var moods = entry.data.moods || [];
    var sx = entry.data.symptoms || [];
    return PMDD_MOODS.some(function(m){return moods.indexOf(m)>-1;}) ||
           PMDD_SX.some(function(s){return sx.indexOf(s)>-1;});
  }

  var lutealHits    = lutealDays.filter(hasPmddSignal).length;
  var follicularHits = follicularDays.filter(hasPmddSignal).length;
  var lutealPct    = Math.round(lutealHits    / lutealDays.length    * 100);
  var follicularPct = Math.round(follicularHits / follicularDays.length * 100);

  // Flag if luteal phase has meaningfully more emotional symptoms (>25% gap, >30% luteal rate)
  var detected = lutealPct >= 30 && (lutealPct - follicularPct) >= 25;

  // Identify which symptoms are driving the pattern
  var symptomCounts = {};
  lutealDays.forEach(function(e){
    (e.data.moods||[]).forEach(function(m){
      if(PMDD_MOODS.indexOf(m)>-1) symptomCounts[m]=(symptomCounts[m]||0)+1;
    });
    (e.data.symptoms||[]).forEach(function(s){
      if(PMDD_SX.indexOf(s)>-1) symptomCounts[s]=(symptomCounts[s]||0)+1;
    });
  });
  var topSymptoms = Object.entries(symptomCounts)
    .sort(function(a,b){return b[1]-a[1];})
    .slice(0,3)
    .map(function(e){return e[0];});

  return {
    detected: detected,
    lutealpct: lutealPct,
    follicularpct: follicularPct,
    symptoms: topSymptoms.length ? topSymptoms : ['mood symptoms']
  };
}

// ═══════════════════════════════════════════════════════════════
// LEARN
// ═══════════════════════════════════════════════════════════════
function renderLearn() {
  var el=document.getElementById('learn-content');
  if(!el)return;
  el.innerHTML=LEARN_ARTICLES.map(function(a,i){
    var badge=a.ukBadge?'<span class="uk-badge">&#127468;&#127463; UK guidance</span>':'';
    return '<div class="learn-item" id="learn-'+i+'"><div class="learn-header" onclick="toggleLearn('+i+')"><div class="learn-title">'+a.q+badge+'</div><span class="learn-arrow">&#8250;</span></div><div class="learn-body">'+a.a+'</div></div>';
  }).join('');
}
function toggleLearn(i){var el=document.getElementById('learn-'+i);el.classList.toggle('open');}

// ═══════════════════════════════════════════════════════════════
// SETTINGS
// ═══════════════════════════════════════════════════════════════
function setHeightUnit(u) {
  ['cm','ft'].forEach(function(v){
    document.getElementById('h-btn-'+v).classList.toggle('active',v===u);
  });
  document.getElementById('h-cm-row').style.display=u==='cm'?'block':'none';
  document.getElementById('h-ft-row').style.display=u==='ft'?'flex':'none';
  var s=getSettings();s.heightUnit=u;saveSettings(s);
}
function setWeightUnit(u) {
  ['kg','st','lb'].forEach(function(v){
    document.getElementById('w-btn-'+v).classList.toggle('active',v===u);
  });
  document.getElementById('w-kg-row').style.display=u==='kg'?'block':'none';
  document.getElementById('w-st-row').style.display=u==='st'?'flex':'none';
  document.getElementById('w-lb-row').style.display=u==='lb'?'block':'none';
  var s=getSettings();s.weightUnit=u;saveSettings(s);
}

// renderSettings defined below









// ═══════════════════════════════════════════════════════════════
// BLOOD TEST RESULTS
// ═══════════════════════════════════════════════════════════════
function saveBloodResult() {
  var statusEl = document.getElementById('blood-save-status');
  var date = document.getElementById('blood-date').value;
  if(!date){statusEl.textContent='Please select the date of your test.';return;}

  var result = {
    date:   date,
    lab:    document.getElementById('blood-lab').value.trim(),
    fsh:    document.getElementById('blood-fsh').value,
    lh:     document.getElementById('blood-lh').value,
    e2:     document.getElementById('blood-e2').value,
    prog:   document.getElementById('blood-prog').value,
    testo:  document.getElementById('blood-testo').value,
    tsh:    document.getElementById('blood-tsh').value,
    vitd:   document.getElementById('blood-vitd').value,
    ferritin: document.getElementById('blood-ferritin').value,
    notes:  document.getElementById('blood-notes').value.trim()
  };

  // Check at least one value was entered
  var hasValues = ['fsh','lh','e2','prog','testo','tsh','vitd','ferritin'].some(function(k){return result[k]!=='';});
  if(!hasValues){statusEl.textContent='Please enter at least one test value.';return;}

  // Convert filled values to numbers, leave empty as null
  ['fsh','lh','e2','prog','testo','tsh','vitd','ferritin'].forEach(function(k){
    result[k] = result[k]!=='' ? Number(result[k]) : null;
  });

  var s = getSettings();
  s.bloodResults = s.bloodResults||[];
  s.bloodResults.push(result);
  s.bloodResults.sort(function(a,b){return a.date.localeCompare(b.date);});
  saveSettings(s);

  // Clear form
  ['blood-date','blood-lab','blood-fsh','blood-lh','blood-e2','blood-prog',
   'blood-testo','blood-tsh','blood-vitd','blood-ferritin','blood-notes'].forEach(function(id){
    document.getElementById(id).value='';
  });
  statusEl.innerHTML='<span style="color:var(--accent3)">&#10003; Result saved for '+fmtDate(date)+'</span>';
  setTimeout(function(){statusEl.textContent='';},3000);
  renderBloodHistory();
}

function deleteBloodResult(index) {
  if(!confirm('Delete this blood test result?')) return;
  var s=getSettings();
  s.bloodResults=s.bloodResults||[];
  s.bloodResults.splice(index,1);
  saveSettings(s);
  renderBloodHistory();
}

function renderBloodHistory() {
  var el=document.getElementById('blood-history');
  if(!el) return;
  var s=getSettings();
  var results=(s.bloodResults||[]).slice().reverse(); // newest first
  if(!results.length){
    el.innerHTML='<div style="font-size:0.78rem;color:var(--text-dim);padding:8px 0">No blood test results saved yet.</div>';
    return;
  }

  var MARKERS=[
    {k:'fsh',   label:'FSH',          unit:'IU/L'},
    {k:'lh',    label:'LH',           unit:'IU/L'},
    {k:'e2',    label:'Oestradiol',   unit:'pmol/L'},
    {k:'prog',  label:'Progesterone', unit:'nmol/L'},
    {k:'testo', label:'Testosterone', unit:'nmol/L'},
    {k:'tsh',   label:'TSH',          unit:'mIU/L'},
    {k:'vitd',  label:'Vit D',        unit:'nmol/L'},
    {k:'ferritin',label:'Ferritin',   unit:'ug/L'}
  ];

  var html='';
  results.forEach(function(r,i){
    var realIndex=(s.bloodResults.length-1)-i;
    var values=MARKERS.filter(function(m){return r[m.k]!==null&&r[m.k]!==undefined;})
      .map(function(m){return '<span style="display:inline-block;margin:2px 4px 2px 0;font-size:0.76rem;background:var(--surface2);border:1px solid var(--border);border-radius:8px;padding:3px 8px;"><strong style="color:var(--accent1)">'+m.label+'</strong> '+r[m.k]+' <span style="color:var(--text-dim)">'+m.unit+'</span></span>';})
      .join('');
    html+='<div style="border:1px solid var(--border);border-radius:12px;padding:12px 14px;margin-bottom:10px;">'
      +'<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">'
      +'<strong style="font-size:0.85rem">'+fmtDate(r.date)+(r.lab?' <span style="color:var(--text-dim);font-weight:300;font-size:0.75rem">&#183; '+r.lab+'</span>':'')+'</strong>'
      +'<button onclick="deleteBloodResult('+realIndex+')" style="background:none;border:none;color:var(--text-dim);cursor:pointer;font-size:0.85rem;padding:2px 6px;" title="Delete">&#215;</button>'
      +'</div>'
      +values
      +(r.notes?'<div style="font-size:0.74rem;color:var(--text-dim);margin-top:6px;font-style:italic">'+r.notes+'</div>':'')
      +'</div>';
  });
  el.innerHTML=html;
}

function saveProfile() {
  var s=getSettings();
  s.name=document.getElementById('s-name').value;
  s.dob=document.getElementById('s-dob').value;
  var hu=s.heightUnit||'cm', wu=s.weightUnit||'kg';
  if(hu==='cm'){
    s.heightCm=parseFloat(document.getElementById('s-height').value)||null;
  } else {
    var ft=parseFloat(document.getElementById('s-height-ft').value)||0;
    var inc=parseFloat(document.getElementById('s-height-in').value)||0;
    s.heightCm=(ft||inc)?(ft*30.48)+(inc*2.54):null;
  }
  if(wu==='kg'){
    s.weightKg=parseFloat(document.getElementById('s-weight-kg').value)||null;
  } else if(wu==='lb'){
    var lb=parseFloat(document.getElementById('s-weight-lbs').value)||null;
    s.weightKg=lb?lb*0.453592:null;
  } else {
    var st=parseFloat(document.getElementById('s-weight-st').value)||0;
    var lb2=parseFloat(document.getElementById('s-weight-lbs-part').value)||0;
    s.weightKg=(st||lb2)?(st*6.35029)+(lb2*0.453592):null;
  }
  saveSettings(s);toast('Profile saved');renderSettings();
}

// Medications
function addMed() {
  var name=document.getElementById('med-name').value.trim();
  if(!name){toast('Please enter a medication name');return;}
  var s=getSettings();if(!s.medications)s.medications=[];
  s.medications.push({name:name,type:'other',dose:document.getElementById('med-dose').value||'-',freq:document.getElementById('med-freq').value});
  saveSettings(s);
  document.getElementById('med-name').value='';document.getElementById('med-dose').value='';
  renderMedList();renderLogMeds();toast('Medication added');
}
function deleteMed(i) {
  var s=getSettings();if(!s.medications)return;
  s.medications.splice(i,1);saveSettings(s);renderMedList();renderLogMeds();toast('Medication removed');
}
function renderMedList() {
  var s=getSettings(),meds=s.medications||[];
  var el=document.getElementById('med-list');
  if(!meds.length){el.innerHTML='<div style="font-size:0.8rem;color:var(--text-dim);padding:6px 0">No medications added yet.</div>';return;}
  var TN={gel:'Gel',patch:'Patch',pill:'Pill/tablet',spray:'Spray',pessary:'Pessary/cream',injection:'Injection',other:'Other'};
  var FQ={daily:'Daily',twice:'Twice daily',alternate:'Alternate days',weekly:'Weekly',asneeded:'As needed'};
  el.innerHTML=meds.map(function(m,i){return '<div class="med-item"><div class="med-dot"></div><div class="med-info"><div class="med-name">'+m.name+'</div><div class="med-detail">'+(TN[m.type]||m.type)+' &middot; '+m.dose+' &middot; '+(FQ[m.freq]||m.freq)+'</div></div><button class="med-del" onclick="deleteMed('+i+')" title="Remove">&#10005;</button></div>';}).join('');
}

// Peri score
function updatePeriTotal(){var t=PERI_SX.reduce(function(a,sx){var el=document.getElementById('pr-'+sx.k);return a+(el?Number(el.value):0);},0);var el=document.getElementById('peri-total'),ip=document.getElementById('peri-interp');if(el){el.textContent=t;el.style.color=periCol(t);}if(ip)ip.textContent=periInterp(t); /* display is inside renderPeriForm */}
function periCol(s){var p=s/(PERI_SX.length*4);return p<0.25?'var(--accent3)':p<0.5?'var(--gold)':p<0.75?'#f0a090':'#e07090';}
function periInterp(s){var p=s/(PERI_SX.length*4);if(p===0)return 'No symptoms reported this month.';if(p<0.25)return 'Mild impact \u2014 symptoms present but manageable.';if(p<0.5)return 'Moderate impact \u2014 symptoms noticeably affecting daily life.';if(p<0.75)return 'Significant impact \u2014 consider speaking with your GP or a menopause specialist.';return 'Severe impact \u2014 please speak with your doctor about your symptoms.';}
function savePeriscore(){var s=getSettings();if(!s.periScores)s.periScores={};var t=tod(),entry={};PERI_SX.forEach(function(sx){var el=document.getElementById('pr-'+sx.k);entry[sx.k]=el?Number(el.value):0;});s.periScores[t]=entry;s.periScores._latest=t;saveSettings(s);toast('Score saved');renderScoreHist();}
function renderScoreHist(){
  renderScoreSparkline();
  var s=getSettings(),scores=s.periScores||{},max=PERI_SX.length*4,el=document.getElementById('peri-score-history');var keys=Object.keys(scores).filter(function(k){return k!=='_latest';}).sort(function(a,b){return b.localeCompare(a);});if(!keys.length){el.innerHTML='<div class="empty" style="padding:14px">No scores saved yet.</div>';return;}el.innerHTML=keys.map(function(date){var sc=scores[date],t=Object.values(sc).reduce(function(a,b){return a+Number(b);},0);return '<div class="score-row"><div class="score-date">'+fmtDate(date)+'</div><div class="score-track"><div class="score-bar" style="width:'+Math.round(t/max*100)+'%;background:'+periCol(t)+'"></div></div><div class="score-val" style="color:'+periCol(t)+'">'+t+'/'+max+'</div></div>';}).join('');}

// ═══════════════════════════════════════════════════════════════
// SLEEP MODE (1-5 scale vs % watch score)
// ═══════════════════════════════════════════════════════════════
function getSleepMode() {
  var s=getSettings();
  return s.sleepMode||'scale'; // default to 1-5 scale
}
function setSleepModePref(mode) {
  var s=getSettings();s.sleepMode=mode;saveSettings(s);
  applySleepMode(mode);
  toast(mode==='pct'?'Sleep logging set to % watch score':'Sleep logging set to 1\u20135 scale');
}
function applySleepMode(mode) {
  var scaleWrap=document.getElementById('sleep-scale-wrap');
  var pctWrap=document.getElementById('sleep-pct-wrap');
  var toggleBtn=document.getElementById('sleep-mode-toggle');
  var btnScale=document.getElementById('sleep-mode-btn-scale')||document.getElementById('sleep-mode-btn-scale-you');
  var btnPct=document.getElementById('sleep-mode-btn-pct');
  if(!scaleWrap||!pctWrap) return;
  var isPct=mode==='pct';
  scaleWrap.style.display=isPct?'none':'block';
  pctWrap.style.display=isPct?'block':'none';
  if(toggleBtn) toggleBtn.textContent=isPct?'Switch to 1\u20135':'Switch to %';
  // Highlight active button in settings
  var activeStyle='background:var(--accent1);border-color:var(--accent1);color:#1a1025;';
  var inactiveStyle='background:var(--surface2);border-color:var(--border);color:var(--text-dim);';
  if(btnScale) btnScale.style.cssText=btnScale.style.cssText.replace(/background:[^;]+;border-color:[^;]+;color:[^;]+;/,'')+(!isPct?activeStyle:inactiveStyle);
  if(btnPct)   btnPct.style.cssText=btnPct.style.cssText.replace(/background:[^;]+;border-color:[^;]+;color:[^;]+;/,'')+(isPct?activeStyle:inactiveStyle);
}
function toggleSleepMode() {
  var current=getSleepMode();
  setSleepModePref(current==='pct'?'scale':'pct');
}
function getSleepValue() {
  // Returns a normalised 1-5 value regardless of mode, plus raw value
  var mode=getSleepMode();
  if(mode==='pct'){
    var pct=Number(document.getElementById('sleep-pct').value)||null;
    if(pct===null||pct==='') return {val:null,raw:null,mode:'pct'};
    // Convert % to 1-5: 0-20=1, 21-40=2, 41-60=3, 61-80=4, 81-100=5
    var scaled=Math.min(5,Math.max(1,Math.ceil(pct/20)));
    return {val:scaled,raw:pct,mode:'pct'};
  }
  return {val:Number(document.getElementById('sleep-slider').value),raw:null,mode:'scale'};
}

// Notifications
function toggleNotif() {
  var enabled=document.getElementById('notif-toggle').checked;
  var s=getSettings();
  if(enabled){
    if(!('Notification' in window)){toast('Notifications not supported in this browser');document.getElementById('notif-toggle').checked=false;return;}
    Notification.requestPermission().then(function(perm){
      if(perm==='granted'){s.notifEnabled=true;saveSettings(s);document.getElementById('notif-status').textContent='Reminders are on. You\'ll get a daily nudge at 8pm.';toast('Reminders enabled!');}
      else{s.notifEnabled=false;saveSettings(s);document.getElementById('notif-toggle').checked=false;document.getElementById('notif-status').textContent='Permission denied. Please enable notifications in your browser settings.';}
    });
  } else{s.notifEnabled=false;saveSettings(s);document.getElementById('notif-status').textContent='Reminders are off.';}
}

// ═══════════════════════════════════════════════════════════════
// HEALTH REPORT
// ═══════════════════════════════════════════════════════════════
function generateReport() {
  var s=getSettings(),now=new Date();
  var cutoff=new Date(now);cutoff.setMonth(cutoff.getMonth()-3);
  var all=Object.values(logs).filter(function(l){return new Date(l.date+'T12:00:00')>=cutoff;});
  var total=all.length;
  if(!total){toast('No data in the last 3 months');return;}
  var fDays=all.filter(function(l){return l.flow&&l.flow!=='none';}).length;
  var sDays=all.filter(function(l){return l.flow==='spot';}).length;
  var sc={};all.forEach(function(l){(l.symptoms||[]).forEach(function(sx){sc[sx]=(sc[sx]||0)+1;});});
  var topSx=Object.entries(sc).sort(function(a,b){return b[1]-a[1];}).slice(0,5).map(function(e){return e[0]+' ('+e[1]+' days)';}).join(', ')||'None logged';
  var wE=all.filter(function(l){return l.energy;}),wS=all.filter(function(l){return l.sleep;});
  var aE=wE.length?(wE.reduce(function(s,l){return s+Number(l.energy);},0)/wE.length).toFixed(1):'N/A';
  var aS=wS.length?(wS.reduce(function(s,l){return s+Number(l.sleep);},0)/wS.length).toFixed(1):'N/A';
  var repCycles=getCycleLengths(true).filter(function(c){return c.gap<100;});
  var avgCycleLen=repCycles.length?(repCycles.reduce(function(a,c){return a+c.gap;},0)/repCycles.length).toFixed(1):'N/A';
  var longestCycle=repCycles.length?Math.max.apply(null,repCycles.map(function(c){return c.gap;})):'N/A';
  var meds=s.medications||[];
  var medStr=meds.length?meds.map(function(m){return m.name+' ('+m.type+', '+m.dose+', '+m.freq+')';}).join('; '):'None recorded';
  var scores=s.periScores||{};
  var scoreKeys=Object.keys(scores).filter(function(k){return k!=='_latest';}).filter(function(k){return new Date(k+'T12:00:00')>=cutoff;}).sort();
  var scoreStr=scoreKeys.length?scoreKeys.map(function(k){var t=Object.values(scores[k]).reduce(function(a,b){return a+Number(b);},0);return fmtDate(k)+': '+t+'/'+(PERI_SX.length*4);}).join('<br>'):'No scores recorded in this period';
  var dateLabel=now.toLocaleDateString('en-GB',{day:'numeric',month:'long',year:'numeric'});

  var html='<div class="report-preview" id="report-body">'
    +'<div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:12px;flex-wrap:wrap;gap:8px;">'
    +'<div><h3 style="margin-bottom:2px">Ember Within Health Summary</h3>'
    +'<div style="font-size:0.74rem;color:var(--text-dim)">'+dateLabel+(s.name?' &middot; '+s.name:'')+'</div></div>'
    +'<button class="btn-secondary" style="font-size:0.76rem;padding:7px 14px" onclick="window.print()">&#128424; Print / Save PDF</button>'
    +'</div><hr>'
    +'<strong>Last 3 months</strong><br>Days logged: '+total+' &middot; Period days: '+fDays+' &middot; Spotting days: '+sDays+'<hr>'
    +'<strong>Cycle Analysis</strong><br>Avg cycle: '+avgCycleLen+' days &middot; Longest gap: '+longestCycle+' days<hr>'
    +'<strong>Top 5 Symptoms</strong><br>'+topSx+'<hr>'
    +'<strong>Wellbeing Averages</strong><br>Energy: '+aE+'/5 &middot; Sleep: '+aS+'/5<hr>'
    +'<strong>Perimenopause Score</strong><br>'+scoreStr+'<hr>'
    +'<strong>Medications / HRT</strong><br>'+medStr+'<hr>'
    +'<span style="font-size:0.72rem;color:var(--text-dim)">For personal reference and clinical discussion only. Not a medical diagnosis.</span>'
    +'</div>';

  document.getElementById('report-preview').innerHTML=html;
  toast('Report ready');
}

// ═══════════════════════════════════════════════════════════════
// EXPORT / IMPORT DATA BACKUP
// ═══════════════════════════════════════════════════════════════
function exportData() {
  var s=getSettings();
  var payload={exportedAt:new Date().toISOString(),appVersion:'Ember v1',logs:logs,settings:s};
  var blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'});
  var a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  var dateStr=new Date().toISOString().split('T')[0];
  a.download='ember-backup-'+dateStr+'.json';
  document.body.appendChild(a);a.click();document.body.removeChild(a);
  URL.revokeObjectURL(a.href);
  toast('Backup downloaded \u2713');
}
function importData(event) {
  var file=event.target.files[0];
  if(!file)return;
  var statusEl=document.getElementById('import-status');
  var reader=new FileReader();
  reader.onload=function(e){
    try{
      var data=JSON.parse(e.target.result);
      if(!data.logs&&!data.settings){statusEl.textContent='Invalid backup file — unrecognised format.';statusEl.style.color='#f0a090';return;}
      if(data.logs){
        // Merge: keep existing entries, overwrite with backup where dates match
        var count=0;
        Object.keys(data.logs).forEach(function(d){
          if(!logs[d]||logs[d]._imp){logs[d]=data.logs[d];count++;}
        });
        lsSet('ember-logs',logs);
      }
      if(data.settings){lsSet('ember-settings',data.settings);}
      statusEl.textContent='Import successful! '+count+' log entries restored.';
      statusEl.style.color='var(--accent3)';
      renderSettings();renderLearn();
      toast('Backup imported \u2713');
    }catch(err){
      statusEl.textContent='Could not read file. Make sure it is a valid Ember Within backup.';
      statusEl.style.color='#f0a090';
    }
  };
  reader.readAsText(file);
  // Reset file input so same file can be re-selected
  event.target.value='';
}

function clearAllData() {
  if(!confirm('This will permanently delete all your Ember Within data — logs, settings, and custom tags. This cannot be undone.\n\nAre you sure?')) return;
  localStorage.removeItem('ember-logs');
  localStorage.removeItem('ember-settings');
  logs={};
  toast('All data cleared');
  // Reload the page for a completely fresh start
  setTimeout(function(){window.location.reload();},1000);
}

// ═══════════════════════════════════════════════════════════════
// GREETING STATS
// ═══════════════════════════════════════════════════════════════


// ═══════════════════════════════════════════════════════════════
// THEME TOGGLE
// ═══════════════════════════════════════════════════════════════



// ═══════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════
;

function scheduleNotif(){
  // Daily reminder simulation — triggers once per day if tab is open at 8pm
  var now=new Date(),target=new Date();
  target.setHours(20,0,0,0);
  if(now>target)target.setDate(target.getDate()+1);
  var ms=target-now;
  setTimeout(function(){
    var s=getSettings();
    if(s.notifEnabled&&Notification.permission==='granted'){
      var logged=logs[tod()];
      if(!logged)new Notification('Ember \uD83D\uDD25',{body:'Don\u2019t forget to log today. A few taps keeps your data accurate!'});
    }
    scheduleNotif();
  },ms);
}

// ═══════════════════════════════════════════════════════════════
// TAB NAVIGATION
// ═══════════════════════════════════════════════════════════════
var TABS = ['today','cycle','insights','journal','health','you'];

function showTab(name) {
  TABS.forEach(function(n) {
    var panel = document.getElementById('panel-'+n);
    if(panel) panel.classList.toggle('active', n===name);
    var btn = document.getElementById('nav-'+n);
    if(btn) btn.classList.toggle('active', n===name);
  });
  if(name==='cycle')    { renderCal(); populateCalCycleFields(); renderPredict(); }
  if(name==='insights') { showSub('overview'); }
  if(name==='journal')  { renderHistory(); }
  if(name==='health')   { renderHealth(); }
  if(name==='you')      { renderSettings(); renderLearn(); updateScoreDonut(); }
  if(name==='today')    { updateTodayTab(); }
}

function showSub(name) {
  ['overview','symptoms','mood','hormones'].forEach(function(n) {
    var el = document.getElementById('sub-panel-'+n);
    if(el) el.style.display = n===name ? 'block' : 'none';
  });
  document.querySelectorAll('.sub-nav-btn').forEach(function(b,i) {
    b.classList.toggle('active', ['overview','symptoms','mood','hormones'][i]===name);
  });
  if(name==='overview')  { renderTrendChart(); renderStatGrid(); renderStageBox(); }
  if(name==='symptoms')  { renderSymptomBars(); renderTriggerCorr(); renderCustomTagBars(); }
  if(name==='mood')      { renderMoodPatterns(); renderMedInsights(); }
  if(name==='hormones')  { renderHormonePatterns(); }
}

// ═══════════════════════════════════════════════════════════════
// LOG OVERLAY
// ═══════════════════════════════════════════════════════════════
function openLogOverlay(section) {
  var overlay = document.getElementById('log-overlay');
  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
  // Set date to today
  document.getElementById('log-date').value = tod();
  var now = new Date();
  var dn=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  var mn=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  document.getElementById('log-date-display').textContent =
    dn[now.getDay()]+' '+now.getDate()+' '+mn[now.getMonth()]+' '+now.getFullYear();
  renderLogMeds();
  renderCustomTagGrid();
  applySleepMode(getSleepMode());
  // Start from today's saved entry, so saving doesn't wipe quick taps
  resetLogForm();
  fillLogForm(tod());
  // Scroll to section if specified
  if(section) {
    setTimeout(function() {
      var map = {
        flow:'flow-row', symptoms:'symptom-grid',
        energy:'energy-slider', notes:'log-notes'
      };
      var el = document.getElementById(map[section]||section);
      if(el) el.scrollIntoView({behavior:'smooth', block:'center'});
    }, 100);
  }
}

function closeLogOverlay() {
  document.getElementById('log-overlay').classList.remove('open');
  document.body.style.overflow = '';
}

function saveLog() {
  var date = document.getElementById('log-date').value;
  if(!date){ toast('Please select a date'); return; }
  commitLog(date);
  closeLogOverlay();
  updateTodayTab();
  updateGreetingStats();
  renderHistory();
}

// ═══════════════════════════════════════════════════════════════
// TODAY TAB
// ═══════════════════════════════════════════════════════════════
var FOCUS_MESSAGES = [
  'Nourish your body. Move gently, rest deeply, be kind to yourself.',
  'Small steps. Big change. You\'re not just tracking — you\'re coming home to yourself.',
  'Your symptoms are data, not defeat. Every entry builds your picture.',
  'Rest is productive. Gentleness is strength.',
  'You know your body better than anyone. Trust what you\'re noticing.',
  'Perimenopause is a transition, not a problem to be solved.',
  'Today\'s logging is tomorrow\'s insight.',
  'Be patient with yourself. This is a season of change.'
];

function updateTodayTab() {
  var now = new Date();
  var today = tod();
  var log = logs[today] || {};

  // Greeting
  var hour = now.getHours();
  var s = getSettings();
  var name = s.name ? s.name.split(' ')[0] : '';
  var greet = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  if(name) greet += ', ' + name;
  var gEl = document.getElementById('greeting-msg');
  if(gEl) gEl.textContent = greet;

  // Date
  var dn=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  var mn=['January','February','March','April','May','June','July','August','September','October','November','December'];
  var gdEl = document.getElementById('greeting-date');
  if(gdEl) gdEl.textContent = dn[now.getDay()]+', '+now.getDate()+' '+mn[now.getMonth()];

  // Header date
  var hdEl = document.getElementById('header-date');
  if(hdEl) {
    var sdn=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
    var smn=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    hdEl.textContent = sdn[now.getDay()]+' '+now.getDate()+' '+smn[now.getMonth()];
  }

  // Today's focus (rotate by day of year)
  var doy = Math.floor((now - new Date(now.getFullYear(),0,0)) / 86400000);
  var fEl = document.getElementById('focus-text');
  if(fEl) fEl.textContent = FOCUS_MESSAGES[doy % FOCUS_MESSAGES.length];

  renderQuick(log);
  updateQuickLogStatus(today, log);

  // Cycle ring
  updateCycleRing();

  // Meds card
  var medsCard = document.getElementById('today-meds-card');
  var medsList = document.getElementById('today-meds-list');
  var meds = (s.medications||[]);
  if(medsCard && medsList) {
    if(meds.length) {
      medsCard.style.display = 'block';
      medsList.innerHTML = meds.map(function(m) {
        return '<div class="med-item"><div class="med-dot"></div><div class="med-info"><div class="med-name">'+m.name+'</div><div class="med-detail">'+m.dose+' &mdash; '+m.freq+'</div></div></div>';
      }).join('');
    } else {
      medsCard.style.display = 'none';
    }
  }

  // Restore today's mood quick-select
  if(log.moods && log.moods.length) {
    document.querySelectorAll('.mood-quick-btn').forEach(function(b) {
      b.classList.toggle('active', log.moods.indexOf(b.dataset.mood) > -1);
    });
  }
}

function updateQuickLogStatus(today, log) {
  var flowEl = document.getElementById('ql-flow-val');
  var sxEl   = document.getElementById('ql-sx-val');
  var enEl   = document.getElementById('ql-energy-val');
  var noEl   = document.getElementById('ql-notes-val');
  if(flowEl) flowEl.textContent = log.flow && log.flow!=='none' ? log.flow.charAt(0).toUpperCase()+log.flow.slice(1) : 'Not logged today';
  if(sxEl)   sxEl.textContent   = (log.symptoms&&log.symptoms.length) ? log.symptoms.length+' logged' : 'Tap to log';
  if(enEl)   enEl.textContent   = log.energy ? 'Energy: '+log.energy+'/5' : 'Tap to log';
  if(noEl)   noEl.textContent   = log.notes ? log.notes.substring(0,28)+(log.notes.length>28?'…':'') : 'Add a note';
}

function updateCycleRing() {
  // Find cycle starts from logged data
  var sorted = Object.keys(logs).filter(function(k){return /^\d{4}-\d{2}-\d{2}$/.test(k);}).sort();
  var cycleStarts = [];
  var lastFlow = null;
  sorted.forEach(function(d) {
    if(!logs[d].flow || logs[d].flow === 'none' || d > tod()) return;
    // A gap of more than a day between bleeding dates starts a new period
    if(!lastFlow || Math.round((new Date(d+'T12:00:00') - new Date(lastFlow+'T12:00:00'))/86400000) > 1) cycleStarts.push(d);
    lastFlow = d;
  });

  var s = getSettings();
  var cycleLen = s.cycleLenDays || 28;
  var ringDay = document.getElementById('ring-day');
  var ringTotal = document.getElementById('ring-total');
  var ringProg = document.getElementById('ring-progress');
  var phaseEl = document.getElementById('cycle-phase');
  var nextEl = document.getElementById('cycle-next');

  if(!cycleStarts.length) {
    renderTimeline(0,cycleLen);
    if(ringDay) ringDay.textContent = '—';
    if(phaseEl) phaseEl.textContent = 'No period logged yet';
    if(nextEl)  nextEl.textContent  = 'Log your first period on the Cycle tab';
    return;
  }

  var lastStart = cycleStarts[cycleStarts.length-1];
  var today = tod();
  var cycleDay = Math.round((new Date(today+'T12:00:00') - new Date(lastStart+'T12:00:00'))/86400000) + 1;
  if(cycleDay < 1) cycleDay = 1;
  renderTimeline(cycleDay,cycleLen);

  if(ringDay)   ringDay.textContent   = cycleDay;
  if(ringTotal) ringTotal.textContent = cycleLen;

  // Progress arc — circumference of r=38 circle = 238.76
  var circ = 238.76;
  var progress = Math.min(cycleDay / cycleLen, 1);
  if(ringProg) ringProg.setAttribute('stroke-dasharray', (progress*circ).toFixed(1)+' '+circ);

  // Phase
  var phase = '';
  var half = Math.floor(cycleLen/2);
  if(cycleDay <= 5)        phase = 'Menstrual Phase';
  else if(cycleDay <= half) phase = 'Follicular Phase';
  else if(cycleDay <= half+3) phase = 'Ovulation Phase';
  else                     phase = 'Luteal Phase';
  // Past the usual length, don't guess a phase. Usual = the longer of the setting and the logged average
  var usual = cycleLen, p = calcPredStarts();
  if(p.length) usual = Math.max(usual, Math.round((new Date(p[1]+'T12:00:00') - new Date(p[0]+'T12:00:00'))/86400000));
  if(cycleDay > usual) phase = (cycleDay-1)+' days since your last period';
  if(phaseEl) phaseEl.textContent = phase;

  // Next period
  try {
    var preds = calcPredStarts();
    if(preds && preds.length) {
      var next = preds.find(function(p){ return p >= today; });
      if(next) {
        var daysTo = Math.round((new Date(next+'T12:00:00') - new Date(today+'T12:00:00'))/86400000);
        if(nextEl) {
          if(daysTo === 0) nextEl.innerHTML = '<strong>Period expected today</strong>';
          else if(daysTo < 0) nextEl.innerHTML = '<strong>Period is '+Math.abs(daysTo)+' days overdue</strong>';
          else nextEl.innerHTML = 'Next period in <strong>'+daysTo+' days</strong> &mdash; around '+fmtDate(next);
        }
      }
    }
  } catch(e) {}
}

function renderQuick(log) {
  document.querySelectorAll('[data-sx]').forEach(function(b){b.classList.toggle('active',(log.symptoms||[]).indexOf(b.dataset.sx)>-1);});
  document.querySelectorAll('[data-flow].q-btn').forEach(function(b){b.classList.toggle('active',log.flow===b.dataset.flow);});
}
function quickSet(kind,value) {
  var d=tod(), e=logs[d]||(logs[d]={date:d,symptoms:[],triggers:[],moods:[],customTags:[]});
  if(kind==='flow') e.flow = e.flow===value ? null : value;
  else {
    var list=e.symptoms||(e.symptoms=[]), i=list.indexOf(value);
    if(i>-1) list.splice(i,1); else list.push(value);
  }
  lsSet('ember-logs',logs);
  updateTodayTab(); updateGreetingStats(); renderHistory();
  toast('Saved');
}
function renderTimeline(day,len) {
  var half=Math.floor(len/2), bar=document.getElementById('tl-bar'), lab=document.getElementById('tl-day');
  bar.innerHTML=[['Period',5,'#C86644'],['Follicular',half-5,'#7A9E82'],['Ovulation',3,'#C8A46A'],['Luteal',len-half-3,'#D3A195']]
    .map(function(p){return '<div style="flex:'+p[1]+'"><i style="background:'+p[2]+'"></i>'+(p[0]==='Ovulation'?'Ovul.':p[0])+'</div>';}).join('');
  lab.innerHTML=day?'<span style="left:'+Math.min(92,Math.max(8,(day-0.5)/len*100))+'%">Day '+day+' &#9660;</span>':'';
}
function quickMood(btn) {
  var mood = btn.dataset.mood;
  // Toggle selection
  btn.classList.toggle('active');
  // Add to today's log immediately
  var today = tod();
  if(!logs[today]) logs[today] = {date:today, symptoms:[], triggers:[], moods:[], customTags:[]};
  var idx = logs[today].moods ? logs[today].moods.indexOf(mood) : -1;
  if(!logs[today].moods) logs[today].moods = [];
  if(idx > -1) {
    logs[today].moods.splice(idx,1);
  } else {
    logs[today].moods.push(mood);
  }
  lsSet('ember-logs', logs);
  toast('Mood logged');
}

// ═══════════════════════════════════════════════════════════════
// GREETING STATS
// ═══════════════════════════════════════════════════════════════
function updateGreetingStats() {
  updateTodayTab();
}

// ═══════════════════════════════════════════════════════════════
// SCORE DONUT
// ═══════════════════════════════════════════════════════════════
function updateScoreDonut() {
  var s = getSettings();
  var scores = s.periScores || {};
  var latest = scores._latest;
  var arc = document.getElementById('score-arc');
  var num = document.getElementById('score-donut-num');
  var desc = document.getElementById('score-donut-desc');
  if(!latest || !scores[latest]) {
    if(num) num.textContent = '—';
    return;
  }
  var entry = scores[latest];
  var total = Object.values(entry).reduce(function(a,b){return a+Number(b);},0);
  var max = PERI_SX ? PERI_SX.length * 4 : 60;
  var pct = Math.round(total/max*100);
  // Circumference r=30 = 188.5
  var circ = 188.5;
  var progress = total/max;
  if(arc) arc.setAttribute('stroke-dasharray', (progress*circ).toFixed(1)+' '+circ);
  if(num) num.textContent = pct;
  if(desc) desc.textContent = periInterp(total);
}

// ═══════════════════════════════════════════════════════════════
// INSIGHTS — wrapper functions for new sub-panel IDs
// ═══════════════════════════════════════════════════════════════
function renderStatGrid() {
  // Calls the existing renderInsights stats section
  var all = Object.values(logs).filter(function(l){return !l._imp;});
  var sg = document.getElementById('stat-grid');
  if(!sg) return;
  var cycles = getCycleLengths(true);
  var avgCycle = cycles.length ? Math.round(cycles.reduce(function(a,c){return a+c.gap;},0)/cycles.length) : null;
  var periodLogs = all.filter(function(l){return l.flow&&l.flow!=='none';});
  var html = '';
  html += '<div class="stat-box"><div class="stat-val">'+(avgCycle||'—')+'</div><div class="stat-label">Avg Cycle</div></div>';
  html += '<div class="stat-box"><div class="stat-val">'+cycles.length+'</div><div class="stat-label">Cycles</div></div>';
  html += '<div class="stat-box"><div class="stat-val">'+all.length+'</div><div class="stat-label">Days Logged</div></div>';
  sg.innerHTML = html;
}

function renderStageBox() {
  var el = document.getElementById('stage-box-container');
  if(!el) return;
  var s = getSettings();
  var dob = s.dob;
  if(!dob){el.innerHTML='<div class="empty">Set your date of birth in the You tab to see your perimenopause stage.</div>';return;}
  var age = Math.floor((new Date()-new Date(dob))/31557600000);
  var cycles = getCycleLengths(true);
  var avgCycle = cycles.length ? Math.round(cycles.reduce(function(a,c){return a+c.gap;},0)/cycles.length) : 28;
  var stage, desc;
  if(age < 40){stage='Pre-perimenopause';desc='You\'re tracking ahead of the transition — great for establishing your baseline patterns.';}
  else if(age < 45){stage='Early perimenopause likely';desc='Hormonal fluctuations may be beginning. Irregular cycles and new symptoms are common at this stage.';}
  else if(avgCycle > 35 || cycles.some(function(c){return c.gap>60;})){stage='Mid-to-late perimenopause';desc='Cycle irregularity suggests you\'re in the active transition phase. This is a normal and manageable stage.';}
  else{stage='Perimenopause';desc='You\'re in the transition. Tracking symptoms and patterns helps you understand your body and inform GP conversations.';}
  el.innerHTML='<div class="stage-box"><div class="stage-name">'+stage+'</div><div class="stage-desc">'+desc+'</div></div>';
}

function renderSymptomBars() {
  var all=Object.values(logs).filter(function(l){return !l._imp;});
  var sc={};
  all.forEach(function(l){(l.symptoms||[]).forEach(function(s){sc[s]=(sc[s]||0)+1;});});
  var sorted=Object.entries(sc).sort(function(a,b){return b[1]-a[1];}).slice(0,10);
  var mx=sorted.length?sorted[0][1]:1;
  var el=document.getElementById('symptom-bars');
  if(!el) return;
  el.innerHTML=sorted.length?sorted.map(function(e){
    return '<div class="bar-row"><div class="bar-label">'+e[0]+'</div><div class="bar-track"><div class="bar-fill" style="width:'+Math.round(e[1]/mx*100)+'%;background:linear-gradient(90deg,var(--ember),var(--rose))"></div></div><div class="bar-count">'+e[1]+'</div></div>';
  }).join(''):'<div class="empty">No symptom data yet.</div>';
}

function renderTriggerCorr() {
  var all=Object.values(logs).filter(function(l){return !l._imp;});
  var tc={};
  all.forEach(function(l){(l.triggers||[]).forEach(function(t){tc[t]=(tc[t]||0)+1;});});
  var sorted=Object.entries(tc).sort(function(a,b){return b[1]-a[1];});
  var el=document.getElementById('trigger-corr');
  if(!el) return;
  if(!sorted.length){el.innerHTML='<div class="empty">No trigger data yet.</div>';return;}
  var mx=sorted[0][1];
  el.innerHTML=sorted.map(function(e){
    return '<div class="bar-row"><div class="bar-label">'+e[0]+'</div><div class="bar-track"><div class="bar-fill" style="width:'+Math.round(e[1]/mx*100)+'%;background:linear-gradient(90deg,var(--gold),var(--ember))"></div></div><div class="bar-count">'+e[1]+'</div></div>';
  }).join('');
}

function renderCustomTagBars() {
  var all=Object.values(logs).filter(function(l){return !l._imp;});
  var tc={};
  all.forEach(function(l){(l.customTags||[]).forEach(function(t){tc[t]=(tc[t]||0)+1;});});
  var sorted=Object.entries(tc).sort(function(a,b){return b[1]-a[1];});
  var el=document.getElementById('custom-tag-bars');
  if(!el) return;
  if(!sorted.length){el.innerHTML='<div style="font-size:0.78rem;color:var(--dim);">No custom tags logged yet.</div>';return;}
  var mx=sorted[0][1];
  el.innerHTML=sorted.map(function(e){
    return '<div class="bar-row"><div class="bar-label" style="color:var(--gold)">'+e[0]+'</div><div class="bar-track"><div class="bar-fill" style="width:'+Math.round(e[1]/mx*100)+'%;background:linear-gradient(90deg,var(--gold),var(--ember2))"></div></div><div class="bar-count">'+e[1]+'</div></div>';
  }).join('');
}

function renderMoodPatterns() {
  var all=Object.values(logs).filter(function(l){return !l._imp;});
  var mc={};
  all.forEach(function(l){(l.moods||[]).forEach(function(m){mc[m]=(mc[m]||0)+1;});});
  var sorted=Object.entries(mc).sort(function(a,b){return b[1]-a[1];});
  var el=document.getElementById('mood-patterns');
  if(!el) return;
  if(!sorted.length){el.innerHTML='<div class="empty">No mood data yet.</div>';return;}
  var mx=sorted[0][1];
  el.innerHTML=sorted.map(function(e){
    return '<div class="bar-row"><div class="bar-label">'+e[0]+'</div><div class="bar-track"><div class="bar-fill" style="width:'+Math.round(e[1]/mx*100)+'%;background:linear-gradient(90deg,var(--rose),var(--ember))"></div></div><div class="bar-count">'+e[1]+'</div></div>';
  }).join('');
}

function renderMedInsights() {
  var s=getSettings();
  var meds=s.medications||[];
  var el=document.getElementById('med-insights');
  if(!el) return;
  if(!meds.length){el.innerHTML='<div style="font-size:0.78rem;color:var(--dim);">No medications logged. Add them in the You tab.</div>';return;}
  el.innerHTML='<div style="font-size:0.78rem;color:var(--dim);line-height:1.6;">'+meds.length+' medication'+(meds.length!==1?'s':'')+' active: '+meds.map(function(m){return '<strong style="color:var(--text)">'+m.name+'</strong>';}).join(', ')+'</div>';
}

// ═══════════════════════════════════════════════════════════════
// CYCLE SETTINGS FROM CYCLE TAB
// ═══════════════════════════════════════════════════════════════
function saveCycleSettingsFromCal() {
  var pl=parseInt(document.getElementById('cal-period-len').value)||null;
  var cl=parseInt(document.getElementById('cal-cycle-len').value)||null;
  if(pl&&(pl<1||pl>14)){toast('Period length must be 1\u201314 days');return;}
  if(cl&&(cl<15||cl>90)){toast('Cycle length must be 15\u201390 days');return;}
  var s=getSettings();s.periodLenDays=pl;s.cycleLenDays=cl;saveSettings(s);
  var conf=document.getElementById('cal-cycle-confirm');
  if(conf){conf.style.display='block';setTimeout(function(){conf.style.display='none';},2500);}
  renderCal();renderPredict();updateCycleRing();
}

function populateCalCycleFields() {
  var s=getSettings();
  var pl=document.getElementById('cal-period-len');
  var cl=document.getElementById('cal-cycle-len');
  if(pl&&s.periodLenDays) pl.value=s.periodLenDays;
  if(cl&&s.cycleLenDays)  cl.value=s.cycleLenDays;
}

// ═══════════════════════════════════════════════════════════════
// LOG PERIOD RANGE
// ═══════════════════════════════════════════════════════════════
function logPeriodRange() {
  var startVal=document.getElementById('period-start-date').value;
  var endVal=document.getElementById('period-end-date').value;
  var flow=document.getElementById('period-flow-select').value||'medium';
  var statusEl=document.getElementById('period-log-status');
  if(!startVal){statusEl.textContent='Please enter a start date.';return;}
  if(!endVal){statusEl.textContent='Please enter an end date.';return;}
  if(endVal<startVal){statusEl.textContent='End date must be on or after the start date.';return;}
  var days=Math.round((new Date(endVal+'T12:00:00')-new Date(startVal+'T12:00:00'))/86400000)+1;
  if(days>21){statusEl.textContent='Period range seems too long (max 21 days). Please check your dates.';return;}
  var current=new Date(startVal+'T12:00:00');
  var end=new Date(endVal+'T12:00:00');
  var count=0;
  while(current<=end){
    var ds=d2s(current);
    if(!logs[ds])logs[ds]={date:ds,symptoms:[],triggers:[],moods:[],customTags:[]};
    logs[ds].flow=flow;count++;
    current.setDate(current.getDate()+1);
  }
  lsSet('ember-logs',logs);
  document.getElementById('period-start-date').value='';
  document.getElementById('period-end-date').value='';
  statusEl.innerHTML='<span style="color:var(--ember)">&#10003; Logged '+count+' day'+(count!==1?'s':'')+' from '+fmtDate(startVal)+' to '+fmtDate(endVal)+'</span>';
  setTimeout(function(){statusEl.textContent='';},4000);
  renderCal();renderHistory();renderPredict();updateCycleRing();updateTodayTab();
}

// ═══════════════════════════════════════════════════════════════
// PROFILE (YOU TAB)
// ═══════════════════════════════════════════════════════════════
function toggleSection(id) {
  var el=document.getElementById(id);
  if(!el) return;
  el.style.display=el.style.display==='none'?'block':'none';
}

function updateProfileHero() {
  var s=getSettings();
  var nameEl=document.getElementById('profile-name-display');
  var subEl=document.getElementById('profile-sub-display');
  var avEl=document.getElementById('profile-avatar');
  if(nameEl) nameEl.textContent=s.name||'Your Profile';
  if(avEl)   avEl.textContent=s.name?s.name.charAt(0).toUpperCase():'Y';
  if(subEl&&s.dob){
    var age=Math.floor((new Date()-new Date(s.dob))/31557600000);
    subEl.textContent='Age '+age+(s.heightCm?' \u00b7 BMI '+(calcBMI(s)||'—'):'');
  }
}

function calcBMI(s) {
  if(!s.heightCm||!s.weightKg) return null;
  var bmi=s.weightKg/((s.heightCm/100)*(s.heightCm/100));
  return bmi.toFixed(1);
}

// ═══════════════════════════════════════════════════════════════
// THEME
// ═══════════════════════════════════════════════════════════════
function toggleTheme(){
  var isLight=document.body.classList.toggle('light');
  var btn=document.getElementById('theme-btn');
  if(btn) btn.textContent=isLight?'Dark':'Light';
  var s=getSettings();s.theme=isLight?'light':'dark';saveSettings(s);
}

function renderBMI() {
  var s=getSettings();
  var el=document.getElementById('bmi-display');
  if(!el) return;
  if(!s.heightCm||!s.weightKg){el.style.display='none';return;}
  var bmi=(s.weightKg/((s.heightCm/100)*(s.heightCm/100))).toFixed(1);
  var cat=bmi<18.5?'Underweight':bmi<25?'Healthy weight':bmi<30?'Overweight':'Obese';
  el.style.display='block';
  el.innerHTML='<span class="bmi-val">'+bmi+'</span>BMI &mdash; '+cat;
}
function applyTheme(){
  var s=getSettings();
  var isLight=s.theme==='light';
  document.body.classList.toggle('light',isLight);
  var btn=document.getElementById('theme-btn');
  if(btn) btn.textContent=isLight?'Dark':'Light';
}

// ═══════════════════════════════════════════════════════════════
// renderSettings override — populate You tab
// ═══════════════════════════════════════════════════════════════
function renderSettings(){
  switchBloodTab('import');
  renderSettingsTagGrid();
  renderBloodHistory();
  applySleepMode(getSleepMode());
  updateProfileHero();
  // Populate profile fields
  var s=getSettings();
  var sn=document.getElementById('s-name');if(sn)sn.value=s.name||'';
  var sd=document.getElementById('s-dob');if(sd)sd.value=s.dob||'';
  var hu=s.heightUnit||'cm',wu=s.weightUnit||'kg';
  setHeightUnit(hu);setWeightUnit(wu);
  if(hu==='cm'){var sh=document.getElementById('s-height');if(sh&&s.heightCm)sh.value=Math.round(s.heightCm);}
  else{var sft=document.getElementById('s-height-ft');var sin=document.getElementById('s-height-in');if(sft&&s.heightFt)sft.value=s.heightFt;if(sin&&s.heightIn)sin.value=s.heightIn;}
  if(wu==='kg'){var sw=document.getElementById('s-weight-kg');if(sw&&s.weightKg)sw.value=s.weightKg;}
  else if(wu==='st'){var sst=document.getElementById('s-weight-st');var slb=document.getElementById('s-weight-lbs-part');if(sst&&s.weightSt)sst.value=s.weightSt;if(slb&&s.weightLbsPart)slb.value=s.weightLbsPart;}
  else{var slbs=document.getElementById('s-weight-lbs');if(slbs&&s.weightLbs)slbs.value=s.weightLbs;}
  renderBMI();
  // Cycle settings (s-period-len, s-cycle-len don't exist in new UI — skip)
  // Notif toggle
  var nt=document.getElementById('notif-toggle');
  if(nt)nt.checked=!!(s.notifEnabled);
  // Peri score form
  renderPeriForm();
  renderScoreHist();
  updateScoreDonut();
  // Meds
  renderMedList();
  renderLogMeds();
}

// renderPeriForm handled by original JS

// ═══════════════════════════════════════════════════════════════
// INSIGHTS — renderInsights wrapper
// ═══════════════════════════════════════════════════════════════
function renderInsights(){
  // Default to overview sub-panel
  showSub('overview');
}

// ═══════════════════════════════════════════════════════════════
// PREDICTIONS — use panel-cycle containers
// ═══════════════════════════════════════════════════════════════
function renderPredict(){
  // Use the cycle panel's overdue-banner and pred-list
  var bannerEl=document.getElementById('overdue-banner');
  var listEl=document.getElementById('pred-list');
  var noteEl=document.getElementById('pred-cycle-note');
  if(!bannerEl||!listEl) return;

  var now=new Date();now.setHours(12,0,0,0);
  var s=getSettings();

  var allP=[];
  try{
    var starts=calcPredStarts();
    if(!starts||!starts.length){
      bannerEl.innerHTML='';
      listEl.innerHTML='<div style="font-size:0.78rem;color:var(--dim);">Log at least one period to see predictions.</div>';
      return;
    }
    var periodLen=s.periodLenDays||5;
    var avgCycle=s.cycleLenDays||28;
    var cycles=getCycleLengths(true);
    if(cycles.length){avgCycle=Math.round(cycles.reduce(function(a,c){return a+c.gap;},0)/cycles.length);}

    starts.forEach(function(st){
      var startD=new Date(st+'T12:00:00');
      var endD=new Date(startD.getTime()+(periodLen-1)*86400000);
      var wStartD=new Date(startD.getTime()-3*86400000);
      var wEndD=new Date(startD.getTime()+3*86400000);
      var daysUntil=Math.round((startD-now)/86400000);
      var isLate=wEndD<now;
      var isCur=wStartD<=now&&wEndD>=now;
      allP.push({date:st,endDate:d2s(endD),wStart:d2s(wStartD),wEnd:d2s(wEndD),daysUntil:daysUntil,isLate:isLate,isCur:isCur});
    });
  }catch(e){bannerEl.innerHTML='';listEl.innerHTML='';return;}

  var late=allP.filter(function(p){return p.isLate;});
  var upcoming=allP.filter(function(p){return !p.isLate;}).slice(0,4);
  var display=late.slice(-2).concat(upcoming);

  var totalDaysOverdue=0;
  if(late.length){
    var firstEnd=new Date(late[0].wEnd+'T12:00:00');
    totalDaysOverdue=Math.max(0,Math.round((now-firstEnd)/86400000));
  }

  if(late.length){
    var missedCount=late.length;
    var daysLabel=totalDaysOverdue+' day'+(totalDaysOverdue!==1?'s':'');
    bannerEl.innerHTML='<div class="overdue-banner"><div class="overdue-icon">&#9790;</div><div class="overdue-text"><h3>'+(missedCount>1?missedCount+' periods missed':'Period overdue')+' &mdash; '+daysLabel+'</h3><p>'+(missedCount>1?'Last expected around '+fmtDate(late[0].date)+'. Skipped periods are a hallmark of perimenopause.':'Expected around '+fmtDate(late[0].date)+'. Late or absent periods are common in perimenopause.')+'</p></div></div>';
  } else {
    bannerEl.innerHTML='';
  }

  listEl.innerHTML=display.map(function(p){
    var badge;
    if(p.isLate) badge='<span class="pred-badge late">Missed</span>';
    else if(p.isCur) badge='<span class="pred-badge now">Expected now</span>';
    else badge='<span class="pred-badge">In '+p.daysUntil+'d</span>';
    return '<div class="pred-item"><div class="pred-dot'+(p.isLate||p.isCur?' late-dot':'')+'"></div><div class="pred-dates"><strong>'+fmtDate(p.date)+' &ndash; '+fmtDate(p.endDate)+'</strong><span>Window: '+fmtDate(p.wStart)+' &ndash; '+fmtDate(p.wEnd)+'</span></div>'+badge+'</div>';
  }).join('');

  if(noteEl) noteEl.innerHTML='<div class="cycle-note">Predictions based on your logged cycles. In perimenopause, cycles can vary significantly &mdash; treat these as estimates.</div>';
}

// saveCycleSettings (called from You tab — uses cal fields now)
function saveCycleSettings(){ saveCycleSettingsFromCal(); }

// ═══════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════
window.onload=function(){
  var now=new Date();
  applyTheme();
  document.getElementById('log-date').value=tod();
  var bdEl=document.getElementById('blood-date');if(bdEl)bdEl.value=tod();
  // Period date defaults
  var psd=document.getElementById('period-start-date');
  var ped=document.getElementById('period-end-date');
  if(psd&&!psd.value)psd.value=tod();
  if(ped&&!ped.value)ped.value=tod();
  calYear=now.getFullYear();calMonth=now.getMonth();
  // Build chip grids
  var sg=document.getElementById('symptom-grid');
  SYMPTOMS.forEach(function(s){
    var c=document.createElement('div');c.className='chip';c.textContent=s;
    c.onclick=function(){if(selSymptoms[s]){delete selSymptoms[s];c.classList.remove('active');}else{selSymptoms[s]=true;c.classList.add('active');}};
    sg.appendChild(c);
  });
  var tg=document.getElementById('trigger-grid');
  TRIGGERS.forEach(function(t){
    var c=document.createElement('div');c.className='chip';c.textContent=t;
    c.onclick=function(){if(selTriggers[t]){delete selTriggers[t];c.classList.remove('active');c.classList.remove('trigger-active');}else{selTriggers[t]=true;c.classList.add('active');c.classList.add('trigger-active');}};
    tg.appendChild(c);
  });
  // Mood grid in log form
  var mg=document.getElementById('mood-grid');
  var MOODS=['😊 Happy','😌 Content','😐 Neutral','😔 Low','😢 Tearful','😤 Irritable','😰 Anxious','😴 Exhausted','⭐ Empowered','🧠 Brain fog'];
  MOODS.forEach(function(m){
    var parts=m.split(' ');var emoji=parts[0];var label=parts.slice(1).join(' ');
    var b=document.createElement('button');b.className='mood-btn';b.dataset.mood=label;
    b.innerHTML=emoji+' <span style="font-size:0.62rem;">'+label+'</span>';
    b.onclick=function(){
      if(selMoods[label]){delete selMoods[label];b.classList.remove('active');}
      else{selMoods[label]=true;b.classList.add('active');}
    };
    mg.appendChild(b);
  });
  buildWaterRow(0);
  renderCustomTagGrid();
  applySleepMode(getSleepMode());
  renderCal();
  renderHistory();
  // Today tab init
  updateTodayTab();
  // Check notification state
  var s=getSettings();
  if(s.notifEnabled&&'Notification' in window&&Notification.permission==='granted'){scheduleNotif();}
};

// ═══════════════════════════════════════════════════════════════
// PERI SCORE FORM RENDERER
// Dynamically builds the questionnaire from PERI_SX constant
// ═══════════════════════════════════════════════════════════════
function renderPeriForm() {
  var el = document.getElementById('peri-score-form');
  if(!el) return;
  var s = getSettings();
  var saved = (s.periScores && s.periScores._latest) ? s.periScores[s.periScores._latest] : {};
  var html = PERI_SX.map(function(sx) {
    var val = saved[sx.k] !== undefined ? Number(saved[sx.k]) : 0;
    return '<div class="peri-item">'
      + '<div class="peri-row"><span>' + sx.l + '</span><span id="pr-val-' + sx.k + '">' + val + '/4</span></div>'
      + '<input type="range" id="pr-' + sx.k + '" min="0" max="4" value="' + val + '" '
      + 'oninput="document.getElementById(\'pr-val-' + sx.k + '\').textContent=this.value+\'/4\';updatePeriTotal();">'
      + '</div>';
  }).join('');
  html += '<div class="peri-total-box"><div class="peri-big" id="peri-total" style="color:' + periCol(0) + '">0</div>'
    + '<div class="peri-lbl">/ ' + (PERI_SX.length * 4) + ' total</div>'
    + '<div class="peri-interp" id="peri-interp">' + periInterp(0) + '</div></div>';
  el.innerHTML = html;
  updatePeriTotal();
}


// ═══════════════════════════════════════════════════════════════
// BLOOD TEST IMPORT — file, paste, and tab switching
// ═══════════════════════════════════════════════════════════════

var BLOOD_MARKERS = [
  {k:'fsh',    label:'FSH',           unit:'IU/L',    patterns:['fsh','follicle stimulating']},
  {k:'lh',     label:'LH',            unit:'IU/L',    patterns:['\\blh\\b','luteinising','luteinizing']},
  {k:'e2',     label:'Oestradiol',    unit:'pmol/L',  patterns:['oestradiol','estradiol','e2']},
  {k:'prog',   label:'Progesterone',  unit:'nmol/L',  patterns:['progesterone']},
  {k:'testo',  label:'Testosterone',  unit:'nmol/L',  patterns:['testosterone']},
  {k:'tsh',    label:'TSH',           unit:'mIU/L',   patterns:['\\btsh\\b','thyroid stimulating']},
  {k:'vitd',   label:'Vit D',         unit:'nmol/L',  patterns:['vitamin d','vit d','25-oh','25oh','vitd']},
  {k:'ferritin',label:'Ferritin',     unit:'ug/L',    patterns:['ferritin']}
];

function switchBloodTab(tab) {
  ['import','manual','paste'].forEach(function(t) {
    var panel = document.getElementById('blood-panel-'+t);
    if(panel) panel.style.display = t===tab ? 'block' : 'none';
  });
  // Only import and manual have tab buttons
  ['import','manual'].forEach(function(t) {
    var btn = document.getElementById('blood-tab-'+t);
    if(btn) btn.classList.toggle('active', t===tab);
  });
  // Manual save button only shows in manual mode
  var saveBtn = document.getElementById('blood-manual-save-btn');
  if(saveBtn) saveBtn.style.display = tab==='manual' ? 'block' : 'none';
}

function extractBloodValues(text) {
  var result = {};
  var lower = text.toLowerCase();
  BLOOD_MARKERS.forEach(function(m) {
    m.patterns.forEach(function(pat) {
      if(result[m.k]) return; // already found
      var re = new RegExp(pat + '[^\\d]{0,30}([\\d]+\\.?[\\d]*)', 'i');
      var match = lower.match(re);
      if(match) result[m.k] = parseFloat(match[1]);
    });
  });
  return result;
}

function renderBloodPreviewFields(containerId, values) {
  var el = document.getElementById(containerId);
  if(!el) return;
  var html = '<div class="form-row"><div><label>Date of test</label><input type="date" id="blood-imp-date" value="'+tod()+'"></div>'
    + '<div><label>Lab / source</label><input type="text" id="blood-imp-lab" placeholder="e.g. NHS, Medichecks"></div></div>'
    + '<div class="blood-marker-grid">';
  BLOOD_MARKERS.forEach(function(m) {
    var val = values[m.k] !== undefined ? values[m.k] : '';
    html += '<div><label>'+m.label+' ('+m.unit+')</label>'
      + '<input type="number" id="blood-imp-'+m.k+'" value="'+val+'" placeholder="—" step="0.1"></div>';
  });
  html += '</div><div><label>Notes</label><input type="text" id="blood-imp-notes" placeholder="e.g. fasting sample, cycle day 3"></div>';
  el.innerHTML = html;
}

function importBloodFile(event) {
  var file = event.target.files[0];
  var statusEl = document.getElementById('blood-import-status');
  if(!file) return;
  statusEl.textContent = 'Reading file...';
  var reader = new FileReader();
  reader.onload = function(e) {
    var text = e.target.result;
    var values = extractBloodValues(text);
    var found = Object.keys(values).length;
    if(!found) {
      statusEl.textContent = 'No recognisable values found. Try the Paste Text option and copy your results in manually.';
      return;
    }
    statusEl.innerHTML = '<span style="color:var(--sage)">&#10003; Found '+found+' value'+(found!==1?'s':'')+' — review below</span>';
    renderBloodPreviewFields('blood-preview-fields', values);
    document.getElementById('blood-import-preview').style.display = 'block';
    event.target.value = '';
  };
  reader.readAsText(file);
}

function parseBloodPaste() {
  var text = document.getElementById('blood-paste-text').value;
  var statusEl = document.getElementById('blood-paste-status');
  if(!text.trim()) { statusEl.textContent = 'Please paste your results text first.'; return; }
  var values = extractBloodValues(text);
  var found = Object.keys(values).length;
  if(!found) {
    statusEl.textContent = 'No values detected. Make sure your text includes marker names and numbers, e.g. "FSH 14.2".';
    return;
  }
  statusEl.innerHTML = '<span style="color:var(--sage)">&#10003; Found '+found+' value'+(found!==1?'s':'')+' — review below</span>';
  renderBloodPreviewFields('blood-paste-fields', values);
  document.getElementById('blood-paste-preview').style.display = 'block';
}

function collectImportedResult(prefix) {
  var date  = document.getElementById(prefix+'date') ? document.getElementById(prefix+'date').value : tod();
  var lab   = document.getElementById(prefix+'lab')  ? document.getElementById(prefix+'lab').value.trim() : '';
  var notes = document.getElementById(prefix+'notes')? document.getElementById(prefix+'notes').value.trim() : '';
  if(!date) { toast('Please select a test date'); return null; }
  var result = {date:date, lab:lab, notes:notes};
  var hasValues = false;
  BLOOD_MARKERS.forEach(function(m) {
    var el = document.getElementById(prefix+m.k);
    var val = el && el.value !== '' ? Number(el.value) : null;
    result[m.k] = val;
    if(val !== null) hasValues = true;
  });
  if(!hasValues) { toast('Please enter at least one value'); return null; }
  return result;
}

function saveBloodFromImport() {
  var result = collectImportedResult('blood-imp-');
  if(!result) return;
  persistBloodResult(result);
  document.getElementById('blood-import-preview').style.display = 'none';
  document.getElementById('blood-import-status').innerHTML = '<span style="color:var(--sage)">&#10003; Saved for '+fmtDate(result.date)+'</span>';
  setTimeout(function(){ document.getElementById('blood-import-status').textContent=''; }, 3000);
}

function saveBloodFromPaste() {
  var result = collectImportedResult('blood-imp-');
  if(!result) return;
  persistBloodResult(result);
  document.getElementById('blood-paste-preview').style.display = 'none';
  document.getElementById('blood-paste-text').value = '';
  document.getElementById('blood-paste-status').innerHTML = '<span style="color:var(--sage)">&#10003; Saved for '+fmtDate(result.date)+'</span>';
  setTimeout(function(){ document.getElementById('blood-paste-status').textContent=''; }, 3000);
}

function persistBloodResult(result) {
  var s = getSettings();
  s.bloodResults = s.bloodResults || [];
  s.bloodResults.push(result);
  s.bloodResults.sort(function(a,b){ return a.date.localeCompare(b.date); });
  saveSettings(s);
  renderBloodHistory();
  toast('Blood results saved ✓');
}


// ═══════════════════════════════════════════════════════════════
// HEALTH TAB
// ═══════════════════════════════════════════════════════════════
function renderHealth() {
  renderMedList();
  renderLogMeds();
  renderBloodHistory();
  renderPeriForm();
  renderScoreHist();
  updateScoreDonut();
  renderSettingsTagGrid(); // custom tags not in health but keep in sync
  // Sleep mode and notif toggle not on health tab — skip
  // Populate profile fields not needed here
  var s = getSettings();
  var nt = document.getElementById('notif-toggle');
  if(nt) nt.checked = !!(s.notifEnabled);
  applySleepMode(getSleepMode());
  // Blood date default
  var bdEl = document.getElementById('blood-date');
  if(bdEl && !bdEl.value) bdEl.value = tod();
  // Init blood tab
  switchBloodTab('import');
}
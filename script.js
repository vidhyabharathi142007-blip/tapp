const fabricWidthCm = 112; // common fabric width ~112 cm

const designs = {
  blouse: [
    {
      id: 'simple-blouse',
      name: 'Simple Blouse',
      desc: 'எளிய பிளவுஸ் - தொடக்கங்களுக்கு ஒத்தது',
      steps: [
        'முன்பகுதி மற்றும் பின்பகுதிக்கு தகுந்த அகலத்தை 1/4 கல்வி + ஈஸ் தந்தெல்லாம் வெட்டவும்.',
        'க்கை குடில் 6-8 இஞ்ச், சீம் அலவன்ஸ் 1 இஞ்ச். தயார் பாகங்களைக் கூட்டி சீவைப்பாய்க்கவும்.'
      ]
    },
    {
      id: 'designer-blouse',
      name: 'Designer Blouse',
      desc: 'கைக்கூலி மற்றும் டேலி உள்ள வடிவம்',
      steps: [
        'முன்பகுதியில் பிளக்ஸ்/டக்ஜர் சேர்க்கவும்.',
        'கைகுடலை சான்றிதழ் படி சுருக்கு அமைக்கவும்.'
      ]
    }
  ],
  shirt: [
    {
      id: 'regular-shirt',
      name: 'Regular Shirt',
      desc: 'ஆடம்பரமில்லாத நாளாந்து ஷர்ட்',
      steps: [
        'முன் பிளாக், பின்பிளாக், தொப்பை, கால் ஆக வெளிச்சம் வெட்டவும்.',
        'கைநீளம் அளவின்படி செமர்கள் சேர்க்கவும்.'
      ]
    }
  ],
  kurti: [
    {
      id: 'straight-kurti',
      name: 'Straight Kurti',
      desc: 'நேராக சிலர் விரும்பும் குர்தி',
      steps: [
        'மொத்த நீளம் + ஹெம்Allowance சேர்த்து துணியைக் கணக்கிடுங்கள்.',
        'பக்க சீவுகள் 1"-1.5" விட்டு முடிக்கவும்.'
      ]
    }
  ],
  pants: [
    {
      id: 'simple-pants',
      name: 'Simple Pants',
      desc: 'எளிய பாண்ட் - தொடக்கருக்கு',
      steps: [
        'உடல் உயரம் மற்றும் கால் நீளம் அடிப்படையில் கடைபிடியுங்கள்.',
        'பக்க சீம்கள் மற்றும் கால் முடி ஊசி இடத்தை சரி பாருங்கள்.'
      ]
    }
  ]
};

let lastText = '';

function $(id){return document.getElementById(id)}

function onDressChange(){
  const type = $('dressType').value;
  const container = $('measurements');
  container.innerHTML = '';

  const fields = {
    blouse: [
      {id:'bust', label:'Bust (இஞ்ச்)' , placeholder:'Ex: 36'},
      {id:'length', label:'Blouse Length (இஞ்ச்)', placeholder:'Ex: 15'}
    ],
    shirt: [
      {id:'chest', label:'Chest (இஞ்ச்)', placeholder:'Ex: 38'},
      {id:'length', label:'Shirt Length (இஞ்ச்)', placeholder:'Ex: 28'},
      {id:'sleeve', label:'Sleeve Length (இஞ்ச்)', placeholder:'Ex: 24'}
    ],
    kurti: [
      {id:'bust', label:'Bust (இஞ்ச்)', placeholder:'Ex: 36'},
      {id:'length', label:'Kurti Length (இஞ்ச்)', placeholder:'Ex: 38'}
    ],
    pants: [
      {id:'waist', label:'Waist (இஞ்ச்)', placeholder:'Ex: 30'},
      {id:'hip', label:'Hip (இஞ்ச்)', placeholder:'Ex: 38'},
      {id:'inseam', label:'Inseam / Leg Length (இஞ்ச்)', placeholder:'Ex: 30'}
    ]
  };

  (fields[type] || []).forEach(f=>{
    const lbl = document.createElement('label'); lbl.textContent = f.label;
    const inp = document.createElement('input'); inp.type='number'; inp.id=f.id; inp.placeholder=f.placeholder;
    container.appendChild(lbl); container.appendChild(inp);
  });

  renderDesigns(type);
}

function renderDesigns(type){
  const list = $('designList'); list.innerHTML='';
  const arr = designs[type]||[];
  arr.forEach(d=>{
    const card = document.createElement('div'); card.className='design-card';
    const h = document.createElement('strong'); h.textContent = d.name; card.appendChild(h);
    const p = document.createElement('div'); p.textContent = d.desc; card.appendChild(p);
    const btn = document.createElement('button'); btn.textContent='வடிவத்தைப் பார்';
    btn.onclick = ()=> showTutorial(type,d.id);
    card.appendChild(btn);
    list.appendChild(card);
  });
}

function getMeasurements(){
  const inputs = $('measurements').querySelectorAll('input');
  const out = {};
  inputs.forEach(i=> out[i.id]=parseFloat(i.value)||0);
  // also compute cm values
  for(const k in out){ out[k+'_cm']=Math.round(out[k]*2.54); }
  return out;
}

function roundUpQuarter(m){
  return Math.ceil(m*4)/4;
}

function calculateFabric(){
  const type = $('dressType').value;
  const m = getMeasurements();
  let meters = 0;

  if(type==='blouse'){
    const length_cm = (m.length_cm || 38) ;
    meters = Math.max((length_cm + 25)/100, 1.2); // min 1.2 m
  } else if(type==='shirt'){
    const length_cm = (m.length_cm || 70);
    meters = Math.max((length_cm + 35)/100, 2.2);
  } else if(type==='kurti'){
    const length_cm = (m.length_cm || 95);
    meters = Math.max((length_cm + 40)/100, 2.8);
  } else if(type==='pants'){
    const inseam_cm = (m.inseam_cm || 76);
    meters = Math.max((inseam_cm*2 + 30)/100, 2.0);
  }

  meters = roundUpQuarter(meters);

  const text = `அளவுகள் படி பரிந்துரைக்கப்படும் துணி: ${meters.toFixed(2)} மீ.`;
  lastText = text + '\n(ஆன்லைனில் கொடுக்கப்படும் அளவுகள் ஒரே அணுகுமுறை; பயிற்சியாளர் ஆலோசனை பெறவும்)';
  $('fabricResult').innerText = lastText;
}

function showTutorial(type, designId){
  const tut = $('tutorial'); tut.innerHTML='';
  const design = (designs[type]||[]).find(d=>d.id===designId);
  if(!design) return;

  const title = document.createElement('h3'); title.textContent = design.name; tut.appendChild(title);

  const steps = document.createElement('ol');
  design.steps.forEach(s=>{ const li = document.createElement('li'); li.textContent=s; steps.appendChild(li); });
  tut.appendChild(steps);

  // simple paper-model SVG
  const svgWrap = document.createElement('div'); svgWrap.className='pattern';
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS,'svg'); svg.setAttribute('viewBox','0 0 400 280');

  const rect = document.createElementNS(svgNS,'rect'); rect.setAttribute('x','20'); rect.setAttribute('y','20'); rect.setAttribute('width','360'); rect.setAttribute('height','220'); rect.setAttribute('fill','#fff'); rect.setAttribute('stroke','#333'); svg.appendChild(rect);
  const txt = document.createElementNS(svgNS,'text'); txt.setAttribute('x','200'); txt.setAttribute('y','150'); txt.setAttribute('text-anchor','middle'); txt.setAttribute('font-size','16'); txt.textContent='Paper model: follow step sizes'; svg.appendChild(txt);

  svgWrap.appendChild(svg); tut.appendChild(svgWrap);

  const speakBtn = document.createElement('button'); speakBtn.textContent='கதை தமிழ் மூலம் கேளுங்கள்';
  speakBtn.onclick = ()=> speakText([`அடுத்து செய்ய வேண்டியவைகள்:`].concat(design.steps).join('\n'));
  tut.appendChild(speakBtn);
}

function speakText(txt){
  if(!('speechSynthesis' in window)) return alert('இந்த உலாவியில் பேச்சுக் செயலி கிடைக்கவில்லை');
  const u = new SpeechSynthesisUtterance(txt);
  u.lang='ta-IN'; u.rate=0.9; speechSynthesis.cancel(); speechSynthesis.speak(u);
}

// attach events
window.addEventListener('DOMContentLoaded', ()=>{
  onDressChange();
  $('calcBtn').onclick = ()=> calculateFabric();
  $('resetBtn').onclick = ()=> { document.querySelectorAll('input').forEach(i=>i.value=''); $('fabricResult').innerText=''; $('tutorial').innerHTML=''; };
  $('speakBtn').onclick = ()=> speakText(lastText||'மொத்த கணக்குகள் கிடைக்கவில்லை');
});

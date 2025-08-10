
/* Clinic Beauty — Single-page JS (no backend)
   - LocalStorage used for cart, journey, chat
   - Find Best Price opens Google search
   - AI Analyze & Checkout are placeholders
*/

// ----- DATA -----
const PRODUCTS = [
  { 
id:'hyd-serum', title:'Hyaluronic Acid Serum', type:'skincare',
img:'/2/Hy.jpg',
price:35, desc:'Hydration booster, lightweight serum.', bestSearch:'Hyaluronic+Acid+Serum+best+price'},

{ id:'gentle-cleanser', title:'Gentle Face Cleanser', type:'skincare',
img:'/2/G.jpg',
price:22, desc:'Mild foaming cleanser for daily use.', bestSearch:'Gentle+Face+Cleanser+best+price'},

{ id:'matte-foundation', title:'Matte Liquid Foundation', type:'makeup',
img:'/2/f.jpg',
price:30, desc:'Full coverage yet breathable foundation.', bestSearch:'Matte+Liquid+Foundation+best+price'},

{ id:'lux-lipstick', title:'Luxury Velvet Lipstick', type:'makeup',
img:'/2/L.jpg',
price:28, desc:'Creamy, pigmented, long-lasting lipstick.', bestSearch:'Luxury+Velvet+Lipstick+best+price'}
];

// ----- Utils -----
const $ = id => document.getElementById(id);
const q = sel => document.querySelector(sel);

// ----- App state persisted in localStorage -----
let cart = JSON.parse(localStorage.getItem('cb_cart') || '[]');
let journey = JSON.parse(localStorage.getItem('cb_journey') || '[]');
let chat = JSON.parse(localStorage.getItem('cb_chat') || '[]');

// ----- Render shop -----
function renderShop(){
const grid = $('shopGrid');
grid.innerHTML = '';
PRODUCTS.forEach(p=>{
const card = document.createElement('div');
card.className='product-card';
card.innerHTML = `
<img src="${p.img}" alt="">
<div style="font-weight:900;margin-top:8px">${p.title}</div>
<div style="color:#6b6b6b;font-size:13px">${p.desc}</div>
<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px">
<div style="font-weight:900">$${p.price}</div>
<div style="display:flex;gap:8px">
<button class="btn gold" data-add="${p.id}">Add</button>
<button class="btn outline" data-find="${p.id}">Find Best Price</button>
</div>
</div>
    `;
grid.appendChild(card);
  });
  // attach events
document.querySelectorAll('[data-add]').forEach(btn=>{
btn.onclick = ()=>{ addToCart(btn.dataset.add); };
  });
document.querySelectorAll('[data-find]').forEach(btn=>{
btn.onclick = ()=>{ findBestPrice(btn.dataset.find); };
  });
}

// ----- Cart functions -----
function addToCart(id){
const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
cart.push(p);
localStorage.setItem('cb_cart', JSON.stringify(cart));
renderCart();
alert(`${p.title} added to cart`);
}
function renderCart(){
const el = $('cartItems'); el.innerHTML='';
if(!cart.length){ el.textContent='Your cart is empty.'; $('cartTotal').textContent='$0'; return; }
let sum=0;
cart.forEach((c, i)=>{
    const row = document.createElement('div'); row.style.display='flex'; row.style.justifyContent='space-between';
    row.style.padding='8px 0'; row.style.borderBottom='1px dashed rgba(0,0,0,0.04)';
    row.innerHTML = `<div style="font-weight:800">${c.title}</div><div>$${c.price} <button data-rm="${i}" style="margin-left:8px">✕</button></div>`;
    el.appendChild(row); sum+=c.price;
  });
  $('cartTotal').textContent = '$' + sum;
  document.querySelectorAll('[data-rm]').forEach(b=>b.onclick = ()=>{ cart.splice(+b.dataset.rm,1); localStorage.setItem('cb_cart',JSON.stringify(cart)); renderCart(); });
}

// ----- Find best price -----
function findBestPrice(id){
  const p = PRODUCTS.find(x=>x.id===id); if(!p) return;
  const query = encodeURIComponent(p.bestSearch || p.title);
  window.open('https://www.google.com/search?q='+query,'_blank');
}

// ----- Skin Test logic -----
const skincareData = {
  dry: {
products: ['Hyaluronic Acid Serum', 'Rich moisturizer', 'Glycerin cream'],
tips: ['Drink plenty of water', 'Apply moisturizer right after shower'],
avoid: ['Harsh foaming cleansers', 'Very hot water']
  },
oily: {
products: ['Gel cleanser', 'Oil-free moisturizer', 'Salicylic acid spot treatment'],
tips: ['Wash twice daily', 'Use oil-absorbing sheets'],
avoid: ['Heavy creams', 'High-sugar greasy diet']
  },
  normal: {
    products: ['Light daily moisturizer', 'Vitamin C serum', 'Daily SPF'],
    tips: ['Keep a steady routine', 'Use sunscreen daily'],
    avoid: ['Skipping moisturizer', 'Sun without protection']
  },
  combination: {
    products: ['Gentle cleanser', 'Gel moisturizer for T-zone', 'Cream for cheeks'],
    tips: ['Balance products per area', 'Avoid harsh products'],
    avoid: ['Using heavy cream on T-zone', 'Full-face strong peeling agents']
  }
};

$('skinForm').addEventListener('submit', function(e){
  e.preventDefault();
  const t = $('q1').value; const c = $('q2').value;
  if(!t){ alert('Choose a skin type'); return; }
  let text = '';
  if(t==='dry') text = 'Dry skin: use richer emollients and hyaluronic serums.';
  if(t==='oily') text = 'Oily skin: gentle gel cleansers and oil-free moisturizers.';
  if(t==='normal') text = 'Normal skin: balanced routine and daily SPF.';
  if(t==='combination') text = 'Combination: T-zone oil control + hydrating cheeks.';
  if(c==='acne') text += ' Tip: consider salicylic acid. ';
  if(c==='sensitive') text += ' Tip: avoid fragrance & strong acids; patch-test.';
  $('resultText').textContent = text;

  // populate suggestions
  const data = skincareData[t];
  if(data){
    $('suggestions').classList.remove('hidden');
    $('tips').classList.remove('hidden');
    $('avoid').classList.remove('hidden');

    const pg = $('productsGrid'); pg.innerHTML='';
    data.products.forEach(name=>{
      const p = PRODUCTS.find(x=>x.title.toLowerCase().includes(name.split(' ')[0].toLowerCase())) || PRODUCTS[0];
      const card = document.createElement('div'); card.className='product-card';
      card.innerHTML = `<img src="${p.img}" alt=""><div style="font-weight:900;margin-top:8px">${p.title}</div><div style="font-weight:900">$${p.price}</div>
        <div style="display:flex;gap:8px;margin-top:8px"><button class="btn gold" data-add="${p.id}">Add</button><button class="btn outline" data-find="${p.id}">Find Best Price</button></div>`;
      pg.appendChild(card);
    });
    // attach local events
    pg.querySelectorAll('[data-add]').forEach(b=>b.onclick = ()=>addToCart(b.dataset.add));
    pg.querySelectorAll('[data-find]').forEach(b=>b.onclick = ()=>findBestPrice(b.dataset.find));

    // tips & avoid
    $('tipsList').innerHTML = ''; $('avoidList').innerHTML = '';
    data.tips.forEach(tip=>{ const li = document.createElement('li'); li.textContent=tip; $('tipsList').appendChild(li); });
    data.avoid.forEach(ax=>{ const li = document.createElement('li'); li.textContent=ax; $('avoidList').appendChild(li); });
  }
});

$('resetTest').onclick = ()=>{
  $('q1').value=''; $('q2').value=''; $('resultText').textContent='Answer the test to see tailored advice.';
  $('suggestions').classList.add('hidden'); $('tips').classList.add('hidden'); $('avoid').classList.add('hidden');
};

// ----- Journey -----
function renderJourney(){
  const el = $('journeyList'); el.innerHTML='';
  if(!journey.length){ el.textContent = 'No entries yet.'; return; }
  journey.forEach((j,i)=>{
    const div = document.createElement('div'); div.className='journey-entry';
    div.innerHTML = `<div style="font-weight:900">${j.date}</div><div style="color:#6b6b6b">${j.note}</div>${j.img?`<img src="${j.img}" style="width:100%;margin-top:8px;border-radius:8px">`:''}`;
    el.appendChild(div);
  });
}
$('addJourney').onclick = ()=>{
  const note = $('journeyNote').value.trim(); const file = $('journeyImage').files[0];
  if(!note && !file){ alert('Add a note or image'); return; }
  const entry = { date: new Date().toISOString().slice(0,10), note: note || '' };
  if(file){
    const reader = new FileReader();
    reader.onload = () => { entry.img = reader.result; journey.unshift(entry); localStorage.setItem('cb_journey',JSON.stringify(journey)); renderJourney(); $('journeyNote').value=''; $('journeyImage').value=''; };
    reader.readAsDataURL(file);
  } else { journey.unshift(entry); localStorage.setItem('cb_journey',JSON.stringify(journey)); $('journeyNote').value=''; renderJourney(); }
};
renderJourney();

// ----- AI Analyze placeholder -----
$('aiAnalyze').onclick = ()=>{
  const f = $('aiImage').files[0];
  if(!f){ alert('Upload an image to analyze (placeholder).'); return; }
  alert('AI Skin Analysis placeholder — integrate a vision API and show results here.');
};

// ----- Contact form (mailto placeholder) -----
$('contactForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = $('cname').value, email = $('cemail').value, msg = $('cmsg').value;
  const subject = encodeURIComponent('Clinic Beauty Inquiry from '+name);
  const body = encodeURIComponent('Name: '+name+'\nEmail: '+email+'\n\n'+msg);
  window.location.href = `mailto:hello@clinicbeauty.example?subject=${subject}&body=${body}`;
});

// ----- Chat (localStorage simple) -----
function renderChat(){ const box = $('chatBox'); box.innerHTML=''; if(!chat.length){ box.textContent='No messages yet.'; return; }
  chat.slice().reverse().forEach(m=>{
    const d = document.createElement('div'); d.className='chat-msg';
    d.innerHTML = `<div style="font-weight:900">${m.name} <span style="font-weight:600;color:#6b6b6b;font-size:12px">${new Date(m.time).toLocaleString()}</span></div><div style="color:#6b6b6b;margin-top:6px">${m.text}</div>`;
    box.appendChild(d);
  });
}
$('sendChat').onclick = ()=>{
  const name = $('chatName').value.trim() || 'Guest';
  const text = $('chatMsg').value.trim();
  if(!text) return;
  const msg = { name, text, time: new Date().toISOString() };
  chat.push(msg); localStorage.setItem('cb_chat', JSON.stringify(chat)); $('chatMsg').value=''; renderChat();
};
// init
renderChat();

// ----- Suggest product -----
$('suggestBtn').onclick = ()=>{
  const name = $('suggestName').value.trim(), link = $('suggestLink').value.trim();
  if(!name) return alert('Enter product name');
  alert('Suggestion received (placeholder): '+name + (link?('\nLink: '+link):''));
  $('suggestName').value=''; $('suggestLink').value='';
};

// ----- Checkout (placeholder) -----
$('checkout').onclick = ()=>{
  if(!cart.length) return alert('Cart is empty');
  alert('Checkout placeholder — integrate payment gateway. order total: ' + document.getElementById('cartTotal').textContent);
};

// ----- Book buttons -----
$('bookBtn').onclick = ()=>{ window.location.hash='#contact'; window.scrollTo({top:document.body.scrollTop + 500, behavior:'smooth'}); }
$('bookNow').onclick = ()=>{ alert('Booking placeholder — replace with real booking flow'); }
$('freeConsult').onclick = ()=>{ alert('Free consult placeholder — doctor will contact within 48 hours'); }

// ----- initial render -----
renderShop(); renderCart();

// ----- small enhancements (enter key send chat) -----
$('chatMsg').addEventListener('keypress', e=>{ if(e.key==='Enter'){ e.preventDefault(); $('sendChat').click(); } });
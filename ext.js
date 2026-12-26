Object.assign(D,{'সাপ্লায়ার':'Supplier','নতুন সাপ্লায়ার':'New supplier','সাপ্লায়ারের নাম':'Supplier name','সাপ্লায়ার সেভ করুন':'Save supplier','সাপ্লায়ার ছাড়া':'No supplier','পরিশোধিত টাকা':'Amount paid','সাপ্লায়ার পাওনা':'Supplier dues','বাকি পরিশোধ করুন':'Pay supplier','বাকিতে কিনলে সাপ্লায়ার বাছুন':'Choose a supplier for unpaid purchases','সাম্প্রতিক কেনা':'Recent purchases','বারকোড':'Barcode','বারকোড লিখুন বা স্ক্যান করুন':'Type or scan barcode','যোগ করুন':'Add','ক্যামেরা দিয়ে স্ক্যান':'Scan with camera','বন্ধ করুন':'Close','পণ্য পাওয়া যায়নি':'Product not found','পণ্য খুঁজুন':'Search products','গত ৭ দিনের বিক্রি':'Sales, last 7 days','অ্যাপ লক':'App lock','PIN (৪-৮ সংখ্যা, খালি দিলে বন্ধ)':'PIN (4-8 digits, empty turns it off)','PIN সেভ করুন':'Save PIN','PIN দিন':'Enter PIN','খুলুন':'Unlock','ভুল PIN':'Wrong PIN','সেভ হয়েছে':'Saved','ক্যামেরা চালু হয়নি':'Camera did not start'});

const baseState=state;
state=()=>{
  const s=baseState();s.sup={};s.owed={};
  for(const e of s.list){
    if(e.type==='supplier')s.sup[e.name]=e.phone;
    if(e.type==='product'&&s.p[e.pid]&&e.code!==undefined)s.p[e.pid].code=e.code;
    if(e.type==='stock'&&e.paid!==undefined){
      if(e.method==='cash')s.cash-=e.paid;
      if(e.supplier)s.owed[e.supplier]=(s.owed[e.supplier]||0)+e.cost-e.paid;
    }
    if(e.type==='spay'){s.owed[e.supplier]-=e.amount;if(e.method==='cash')s.cash-=e.amount}
  }
  return s;
};
const methods=()=>({cash:PAY.cash,mobile:PAY.mobile});
const names=o=>Object.fromEntries(Object.keys(o).map(k=>[k,k]));
views.stock=s=>{
  const ps=Object.values(s.p),opts=Object.fromEntries(ps.map(p=>[p.pid,p.name])),owed=Object.entries(s.owed).filter(x=>x[1]>0);
  return card(T('নতুন পণ্য বা দাম পরিবর্তন'),form('product',inp('name',T('পণ্যের নাম'))+inp('price',T('বিক্রয়মূল্য (৳)'),'number')+inp('min',T('সর্বনিম্ন স্টক'),'number')+inp('code',T('বারকোড'),'text',''),T('পণ্য সেভ করুন')))
  +card(T('মাল কেনা'),form('stock',sel('pid',opts)+inp('qty',T('পরিমাণ'),'number')+inp('cost',T('মোট ক্রয়মূল্য (৳)'),'number')+inp('paid',T('পরিশোধিত টাকা'),'number')+sel('method',methods())+sel('supplier',{'':T('সাপ্লায়ার ছাড়া'),...names(s.sup)}),T('স্টক যোগ করুন')))
  +card(T('পণ্য তালিকা'),`<input data-search placeholder="${T('পণ্য খুঁজুন')}">`+ps.map(p=>`<div class="item">${row(`${esc(p.name)}<small>${tk(p.price)} ${esc(p.code||'')}</small>`,`<span class="${p.stock<=p.min?'low':''}">${p.stock}</span>`)}</div>`).join(''))
  +card(T('নতুন সাপ্লায়ার'),form('supplier',inp('name',T('সাপ্লায়ারের নাম'))+inp('phone',T('মোবাইল নম্বর'),'tel',''),T('সাপ্লায়ার সেভ করুন')))
  +card(T('সাপ্লায়ার পাওনা'),owed.map(x=>row(esc(x[0]),tk(x[1]))).join('')+(owed.length?form('spay',sel('supplier',names(Object.fromEntries(owed)))+inp('amount',T('টাকা'),'number')+sel('method',methods()),T('বাকি পরিশোধ করুন')):''))
  +card(T('সাম্প্রতিক কেনা'),s.list.filter(e=>e.type==='stock'||e.type==='spay').slice(-10).reverse().map(e=>row(`${esc(e.supplier||s.p[e.pid]?.name)}<small>${day(e.at)}</small>`,tk(e.cost??e.amount),`<button data-void="${e.id}">${T('বাতিল')}</button>`)).join(''));
};
actions.supplier=d=>{const name=d.name.trim();if(!name)throw T('সাপ্লায়ারের নাম');return add({type:'supplier',name,phone:d.phone})};
actions.product=(d,s)=>{
  const name=d.name.trim(),code=d.code.trim(),old=Object.values(s.p).find(p=>p.name===name);
  if(!name||paisa(d.price)<=0||(code&&Object.values(s.p).some(p=>p.code===code&&p!==old)))throw T('নাম ও দাম দিন')+' / '+T('বারকোড');
  return add({type:'product',pid:old?.pid||uid(),name,code:code||old?.code||'',price:paisa(d.price),min:+d.min});
};
actions.stock=d=>{
  const qty=+d.qty,cost=paisa(d.cost),paid=paisa(d.paid);
  if(!d.pid||!Number.isInteger(qty)||qty<1)throw T('পণ্য ও পূর্ণ সংখ্যায় পরিমাণ দিন');
  if(paid<0||paid>cost)throw T('সঠিক পরিমাণ দিন');
  if(paid<cost&&!d.supplier)throw T('বাকিতে কিনলে সাপ্লায়ার বাছুন');
  return add({type:'stock',pid:d.pid,qty,cost,paid,method:d.method,supplier:d.supplier});
};
actions.spay=(d,s)=>{const amount=paisa(d.amount);if(amount<=0||amount>s.owed[d.supplier])throw T('সঠিক পরিমাণ দিন');return add({type:'spay',supplier:d.supplier,amount,method:d.method})};
const addCode=code=>{
  const s=state(),p=Object.values(s.p).find(p=>p.code&&p.code===code.trim());
  if(!p)throw T('পণ্য পাওয়া যায়নি');
  actions.cart({pid:p.pid,qty:1},s);
};
actions.scan=d=>{addCode(d.code);document.querySelector('[name=code]')?.focus()};
actions.pin=async d=>{
  if(d.pin&&!/^\d{4,8}$/.test(d.pin))throw T('PIN (৪-৮ সংখ্যা, খালি দিলে বন্ধ)');
  cfg.pin=d.pin?await hash(d.pin):'';saveCfg();alert(T('সেভ হয়েছে'));render();
};
const hash=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].join('.');
const {home,sale,set}=views;
views.home=s=>{
  const days=[...Array(7)].map((_,i)=>day(Date.now()-(6-i)*864e5));
  const v=days.map(d=>s.list.filter(e=>e.type==='sale'&&day(e.at)===d).reduce((n,e)=>n+e.total,0)),max=Math.max(...v,1);
  return home(s)+card(T('গত ৭ দিনের বিক্রি'),`<div class="bars">${v.map((n,i)=>`<div title="${tk(n)}"><i style="height:${n/max*100}px"></i>${days[i].slice(8)}</div>`).join('')}</div>`);
};
views.sale=s=>card(T('বারকোড'),form('scan',inp('code',T('বারকোড লিখুন বা স্ক্যান করুন')),T('যোগ করুন'))+('BarcodeDetector'in window?`<button data-act="camera">${T('ক্যামেরা দিয়ে স্ক্যান')}</button>`:''))+sale(s);
views.set=s=>set(s)+card(T('অ্যাপ লক'),form('pin',inp('pin',T('PIN (৪-৮ সংখ্যা, খালি দিলে বন্ধ)'),'password',''),T('PIN সেভ করুন')));

function overlay(html){const o=document.createElement('div');o.className='over';o.innerHTML=html;document.body.append(o);return o}
async function camera(){
  let stream;
  try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}})}catch{return alert(T('ক্যামেরা চালু হয়নি'))}
  const o=overlay(`<video autoplay playsinline muted></video><button>${T('বন্ধ করুন')}</button>`),v=o.querySelector('video');
  const stop=()=>{stream.getTracks().forEach(t=>t.stop());o.remove()};
  o.querySelector('button').onclick=stop;v.srcObject=stream;
  const det=new BarcodeDetector();
  (async function loop(){
    if(!o.isConnected)return;
    const [found]=await det.detect(v).catch(()=>[]);
    if(found){stop();try{addCode(found.rawValue)}catch(x){alert(x)}}else setTimeout(loop,250);
  })();
}
document.addEventListener('click',e=>{if(e.target.dataset.act==='camera')camera()});
document.addEventListener('input',e=>{
  if(!e.target.matches('[data-search]'))return;
  const q=e.target.value.toLowerCase();
  document.querySelectorAll('.item').forEach(x=>x.hidden=!x.textContent.toLowerCase().includes(q));
});
if(cfg.pin){
  const o=overlay(`<b>${T('PIN দিন')}</b><input type="password" inputmode="numeric"><button>${T('খুলুন')}</button>`);
  o.querySelector('button').onclick=async()=>await hash(o.querySelector('input').value)===cfg.pin?o.remove():alert(T('ভুল PIN'));
}

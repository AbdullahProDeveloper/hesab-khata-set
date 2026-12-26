const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const tk=n=>(T('৳'))+(n/100).toLocaleString('en-IN',{maximumFractionDigits:2});
const paisa=v=>Math.round(Number(v||0)*100);
const uid=()=>'e'+Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const day=d=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dhaka'}).format(new Date(d));
const cfg=JSON.parse(localStorage.getItem('cfg')||'{}');
const saveCfg=()=>localStorage.setItem('cfg',JSON.stringify(cfg));
const D={"রিপোর্ট ডাউনলোড": "Download report", "হালখাতা শপ": "Halkhata Shop", "নগদ": "Cash", "বাকি": "Credit", "মোবাইল ব্যাংকিং": "Mobile banking", "এখনো কিছু নেই": "Nothing yet", "আজকের বিক্রি": "Today's sales", "ক্যাশবাক্সে আছে": "Cash in box", "আজকের হিসাব": "Today's summary", "খরচ": "Expense", "নিট লাভ": "Net profit", "মোট বাকি পাওনা": "Total due", "স্টক কম": "Low stock", "টি": " pcs", "স্টক": "Stock", "পণ্য বাছাই": "Choose product", "পরিমাণ": "Quantity", "কার্টে যোগ করুন": "Add to cart", "কার্ট": "Cart", "বাদ": "Remove", "উপমোট": "Subtotal", "পেমেন্ট": "Payment", "ছাড় (৳)": "Discount (৳)", "ক্রেতার নাম (বাকি/মোবাইলে আবশ্যক)": "Customer name (for credit/mobile)", "মোবাইল নম্বর": "Mobile number", "ট্রানজেকশন আইডি (মোবাইল ব্যাংকিং)": "Transaction ID (mobile banking)", "বিক্রি সম্পন্ন করুন": "Complete sale", "নতুন পণ্য বা দাম পরিবর্তন": "New product or price change", "পণ্যের নাম": "Product name", "বিক্রয়মূল্য (৳)": "Selling price (৳)", "সর্বনিম্ন স্টক": "Minimum stock", "পণ্য সেভ করুন": "Save product", "মাল কেনা": "Purchase", "মোট ক্রয়মূল্য (৳)": "Total purchase cost (৳)", "নগদে কেনা": "Paid in cash", "অন্যভাবে পরিশোধ": "Paid another way", "স্টক যোগ করুন": "Add stock", "পণ্য তালিকা": "Products", "বাকি আদায়": "Collect due", "জমার পরিমাণ": "Amount received", "টাকা জমা নিন": "Receive money", "খরচের বিবরণ": "Expense details", "টাকা": "Amount", "খরচ সেভ করুন": "Save expense", "ক্যাশবাক্স": "Cashbox", "বর্তমান নগদ": "Current cash", "ক্যাশে টাকা রাখলাম": "Cash in", "ক্যাশ থেকে তুললাম": "Cash out", "কারণ": "Reason", "সেভ করুন": "Save", "সাম্প্রতিক লেনদেন": "Recent transactions", "বিক্রি": "Sale", "জমা": "Received", "রসিদ": "Receipt", "বাতিল": "Cancel", "মোবাইল অ্যাপ": "Mobile app", "অ্যাপ ইনস্টল করুন": "Install app", "দোকান": "Shop", "দোকানের নাম": "Shop name", "লাইট / ডার্ক মোড": "Light / dark mode", "সিঙ্ক": "Sync", "অ্যাপস স্ক্রিপ্ট ওয়েব অ্যাপ লিংক": "Apps Script web app link", "ওয়েব অ্যাপ লিংক": "web app link", "গোপন কী": "Secret key", "সেভ ও সিঙ্ক করুন": "Save and sync", "সিঙ্ক বাকি": "Waiting to sync", "ব্যাকআপ": "Backup", "ব্যাকআপ ডাউনলোড": "Download backup", "ব্যাকআপ থেকে ফিরিয়ে আনুন": "Restore from backup", "হোম": "Home", "হিসাব": "Accounts", "সেটিংস": "Settings", "অনলাইন": "Online", "অফলাইন": "Offline", "পণ্য ও পরিমাণ দিন": "Enter product and quantity", "যথেষ্ট স্টক নেই": "Not enough stock", "কার্ট খালি": "Cart is empty", "ক্রেতার নাম দিন": "Enter customer name", "মোবাইল নম্বর ও ট্রানজেকশন আইডি দিন": "Enter mobile number and transaction ID", "এই ট্রানজেকশন আইডি আগে ব্যবহার হয়েছে": "Transaction ID already used", "ছাড় মোটের বেশি": "Discount exceeds total", "বিক্রি সেভ হয়েছে": "Sale saved", "নাম ও দাম দিন": "Enter name and price", "পণ্য ও পূর্ণ সংখ্যায় পরিমাণ দিন": "Enter product and whole quantity", "সঠিক পরিমাণ দিন": "Enter a valid amount", "টাকার পরিমাণ দিন": "Enter an amount", "এই লেনদেন বাতিল করবেন?": "Cancel this transaction?", "এই লেনদেন বাতিল করবেন": "Cancel this transaction", "মোট": "Total", "ছাড়": "Discount", "সেভ হয়নি": "Not saved", "ব্যাকআপ যোগ হয়েছে": "Backup added", "ফাইলটি সঠিক নয়": "Invalid file", "এখন সিঙ্ক করা যাচ্ছে না": "Cannot sync now", "সিঙ্ক হচ্ছে": "Syncing", "সিঙ্ক হয়েছে": "Synced", "সিঙ্ক সফল": "Sync complete", "সিঙ্ক হয়নি": "Sync failed", "গোপন কী ভুল": "Wrong secret key", "রিপোর্ট": "Report", "শুরুর তারিখ": "From date", "শেষ তারিখ": "To date", "রিপোর্ট ডাউনলোড (CSV)": "Download report (CSV)"};
const T=x=>cfg.lang==='en'?D[x]??x:x;
document.documentElement.lang=cfg.lang||'bn';
const PAY={cash:(T('নগদ')),credit:(T('বাকি')),mobile:(T('মোবাইল ব্যাংকিং'))};
let db,events=[],tab='home',cart=[],installEvent,syncing=false;

// Every change is a new record. Balances are always calculated from records.
const req=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});
function put(list){
  return new Promise((ok,no)=>{const t=db.transaction('events','readwrite');
    list.forEach(e=>t.objectStore('events').put(e));t.oncomplete=ok;t.onabort=()=>no(t.error)});
}
async function refresh(){events=(await req(db.transaction('events').objectStore('events').getAll())).sort((a,b)=>a.at.localeCompare(b.at))}
async function add(e){
  try{await put([{...e,id:uid(),at:new Date().toISOString(),sent:0}])}catch(x){alert((T('সেভ হয়নি')+': ')+x.message);throw x}
  await refresh();render();sync();
}
function state(){
  const voided=new Set(events.filter(e=>e.type==='void').map(e=>e.ref));
  const s={p:{},due:{},cash:0,list:events.filter(e=>!voided.has(e.id))};
  const owe=(c,n)=>s.due[c]=(s.due[c]||0)+n;
  for(const e of s.list){
    if(e.type==='product')s.p[e.pid]={stock:0,value:0,...s.p[e.pid],pid:e.pid,name:e.name,price:e.price,min:e.min};
    if(e.type==='stock'&&s.p[e.pid]){s.p[e.pid].stock+=e.qty;s.p[e.pid].value+=e.cost;if(e.cash)s.cash-=e.cost}
    if(e.type==='sale'){
      e.items.forEach(i=>{const p=s.p[i.pid];if(p){p.stock-=i.qty;p.value-=i.cost}});
      if(e.method==='cash')s.cash+=e.total;
      if(e.method==='credit')owe(e.customer,e.total);
    }
    if(e.type==='pay'){owe(e.customer,-e.amount);if(e.method==='cash')s.cash+=e.amount}
    if(e.type==='expense'&&e.method==='cash')s.cash-=e.amount;
    if(e.type==='cash')s.cash+=e.amount;
  }
  return s;
}
const row=(a,b,extra='')=>`<div class="row"><span>${a}</span><span>${b} ${extra}</span></div>`;
const card=(title,body)=>`<section class="card"><h2>${title}</h2>${body||('<p>'+T('এখনো কিছু নেই')+'</p>')}</section>`;
const inp=(name,label,type='text',more='required')=>`<input name="${name}" placeholder="${label}" aria-label="${label}" type="${type}" ${type==='number'?'step="any" min="0"':''} ${more}>`;
const sel=(name,o)=>`<select name="${name}">${Object.entries(o).map(([v,t])=>`<option value="${esc(v)}">${esc(t)}</option>`).join('')}</select>`;
const form=(id,body,btn)=>`<form data-f="${id}">${body}<button>${btn}</button></form>`;

const views={
home(s){
  const today=s.list.filter(e=>day(e.at)===day(Date.now()));
  const sales=today.filter(e=>e.type==='sale'),sum=(a,k)=>a.reduce((n,e)=>n+e[k],0);
  const exp=sum(today.filter(e=>e.type==='expense'),'amount'),total=sum(sales,'total');
  return `<section class="card hero">${T('আজকের বিক্রি')}<b>${tk(total)}</b>${T('ক্যাশবাক্সে আছে')} ${tk(s.cash)}</section>`
  +card((T('আজকের হিসাব')),Object.entries(PAY).map(([k,v])=>row(v,tk(sum(sales.filter(e=>e.method===k),'total')))).join('')+row((T('খরচ')),tk(exp))+row((T('নিট লাভ')),tk(total-sum(sales,'cost')-exp))+row((T('মোট বাকি পাওনা')),tk(Object.values(s.due).reduce((a,b)=>a+b,0))))
  +card((T('স্টক কম')),Object.values(s.p).filter(p=>p.stock<=p.min).map(p=>row(esc(p.name),`<span class="low">${p.stock}${T('টি')}</span>`)).join(''));
},
sale(s){
  const opts=Object.fromEntries(Object.values(s.p).map(p=>[p.pid,`${p.name} · ${tk(p.price)} · ${T('স্টক')} ${p.stock}`]));
  return card((T('পণ্য বাছাই')),form('cart',sel('pid',opts)+inp('qty',(T('পরিমাণ')),'number','required value="1"'),(T('কার্টে যোগ করুন'))))
  +card((T('কার্ট')),cart.map((c,i)=>row(`${esc(c.name)} × ${c.qty}`,tk(c.price*c.qty),`<button data-remove="${i}">${T('বাদ')}</button>`)).join('')+(cart.length?row(('<b>'+T('উপমোট')+'</b>'),tk(cart.reduce((n,c)=>n+c.price*c.qty,0))):''))
  +card((T('পেমেন্ট')),form('sale',inp('discount',(T('ছাড় (৳)')),'number','')+sel('method',PAY)+inp('customer',(T('ক্রেতার নাম (বাকি/মোবাইলে আবশ্যক)')),'text','')+inp('phone',(T('মোবাইল নম্বর')),'tel','')+inp('ref',(T('ট্রানজেকশন আইডি (মোবাইল ব্যাংকিং)')),'text',''),(T('বিক্রি সম্পন্ন করুন'))));
},
stock(s){
  const ps=Object.values(s.p),opts=Object.fromEntries(ps.map(p=>[p.pid,p.name]));
  return card((T('নতুন পণ্য বা দাম পরিবর্তন')),form('product',inp('name',(T('পণ্যের নাম')))+inp('price',(T('বিক্রয়মূল্য (৳)')),'number')+inp('min',(T('সর্বনিম্ন স্টক')),'number'),(T('পণ্য সেভ করুন'))))
  +card((T('মাল কেনা')),form('stock',sel('pid',opts)+inp('qty',(T('পরিমাণ')),'number')+inp('cost',(T('মোট ক্রয়মূল্য (৳)')),'number')+sel('cash',{yes:(T('নগদে কেনা')),no:(T('অন্যভাবে পরিশোধ'))}),(T('স্টক যোগ করুন'))))
  +card((T('পণ্য তালিকা')),ps.map(p=>row(`${esc(p.name)}<small>${tk(p.price)}</small>`,`${p.stock}${T('টি')}`)).join(''));
},
money(s){
  const due=Object.entries(s.due).filter(d=>d[1]>0);
  return card((T('বাকি আদায়')),due.map(d=>row(esc(d[0]),tk(d[1]))).join('')+(due.length?form('pay',sel('customer',Object.fromEntries(due.map(d=>[d[0],d[0]])))+inp('amount',(T('জমার পরিমাণ')),'number')+sel('method',{cash:PAY.cash,mobile:PAY.mobile}),(T('টাকা জমা নিন'))):''))
  +card((T('খরচ')),form('expense',inp('title',(T('খরচের বিবরণ')))+inp('amount',(T('টাকা')),'number')+sel('method',{cash:PAY.cash,mobile:PAY.mobile}),(T('খরচ সেভ করুন'))))
  +card((T('ক্যাশবাক্স')),row((T('বর্তমান নগদ')),tk(s.cash))+form('cash',sel('dir',{1:(T('ক্যাশে টাকা রাখলাম')),[-1]:(T('ক্যাশ থেকে তুললাম'))})+inp('amount',(T('টাকা')),'number')+inp('note',(T('কারণ'))),(T('সেভ করুন'))))
  +card((T('রিপোর্ট')),form('report',inp('from',(T('শুরুর তারিখ')),'date')+inp('to',(T('শেষ তারিখ')),'date'),(T('রিপোর্ট ডাউনলোড')+' (CSV)')))
  +card((T('সাম্প্রতিক লেনদেন')),s.list.filter(e=>['sale','pay','expense','cash'].includes(e.type)).slice(-15).reverse().map(e=>row(`${esc(e.type==='sale'?(T('বিক্রি')+' ')+(e.customer||''):e.type==='pay'?(T('জমা')+' ')+e.customer:e.title||e.note)}<small>${day(e.at)}</small>`,tk(e.total??e.amount),(e.type==='sale'?`<button data-print="${e.id}">${T('রসিদ')}</button> `:'')+`<button data-void="${e.id}">${T('বাতিল')}</button>`)).join(''));
},
set(){
  return card('Language / ভাষা',`<button data-act="lang">${cfg.lang==='en'?'বাংলা':'English'}</button>`)
  +card((T('মোবাইল অ্যাপ')),`<button data-act="install">${T('অ্যাপ ইনস্টল করুন')}</button>`)
  +card((T('দোকান')),form('shop',inp('shop',(T('দোকানের নাম')),'text',`value="${esc(cfg.shop||'')}"`),(T('সেভ করুন')))+`<button data-act="dark">${T('লাইট / ডার্ক মোড')}</button>`)
  +card(('Google Sheet '+T('সিঙ্ক')),form('sync',inp('url',('Apps Script '+T('ওয়েব অ্যাপ লিংক')),'url',`value="${esc(cfg.url||'')}"`)+inp('key',(T('গোপন কী')),'password',`value="${esc(cfg.key||'')}"`),(T('সেভ ও সিঙ্ক করুন')))+`<p>${T('সিঙ্ক বাকি')}: ${events.filter(e=>!e.sent).length}${T('টি')}</p>`)
  +card((T('ব্যাকআপ')),`<button data-act="export">${T('ব্যাকআপ ডাউনলোড')}</button><label>${T('ব্যাকআপ থেকে ফিরিয়ে আনুন')}<input type="file" id="file" accept=".json"></label>`);
}};
const TABS={home:(T('হোম')),sale:(T('বিক্রি')),stock:(T('স্টক')),money:(T('হিসাব')),set:(T('সেটিংস'))};
function render(){
  $('shop').textContent=cfg.shop||(T('হালখাতা শপ'));
  document.documentElement.toggleAttribute('data-dark',!!cfg.dark);
  $('view').innerHTML=views[tab](state());
  $('nav').innerHTML=Object.entries(TABS).map(([k,v])=>`<button data-tab="${k}" class="${k===tab?'on':''}">${v}</button>`).join('');
  status();
}
const status=t=>$('net').textContent=t||(navigator.onLine?(T('অনলাইন')):(T('অফলাইন')));

const actions={
  cart(d,s){
    const p=s.p[d.pid],qty=Number(d.qty),old=cart.find(c=>c.pid===d.pid);
    if(!p||!Number.isInteger(qty)||qty<1)throw(T('পণ্য ও পরিমাণ দিন'));
    if(qty+(old?.qty||0)>p.stock)throw(T('যথেষ্ট স্টক নেই'));
    old?old.qty+=qty:cart.push({pid:p.pid,name:p.name,price:p.price,qty});render();
  },
  async sale(d,s){
    if(!cart.length)throw(T('কার্ট খালি'));
    const customer=d.customer.trim();
    if(d.method!=='cash'&&!customer)throw(T('ক্রেতার নাম দিন'));
    if(d.method==='mobile'&&!(d.ref.trim()&&d.phone.trim()))throw(T('মোবাইল নম্বর ও ট্রানজেকশন আইডি দিন'));
    if(d.method==='mobile'&&s.list.some(e=>e.ref===d.ref.trim()))throw(T('এই ট্রানজেকশন আইডি আগে ব্যবহার হয়েছে'));
    const items=cart.map(c=>{const p=s.p[c.pid];if(c.qty>p.stock)throw p.name+(': '+T('স্টক কম'));
      return{...c,cost:Math.round(p.value*c.qty/p.stock)}});
    const sum=items.reduce((n,i)=>n+i.price*i.qty,0),discount=paisa(d.discount);
    if(discount>sum)throw(T('ছাড় মোটের বেশি'));
    const sold=cart;cart=[];
    try{await add({type:'sale',items,discount,total:sum-discount,cost:items.reduce((n,i)=>n+i.cost,0),method:d.method,customer,phone:d.phone.trim(),ref:d.ref.trim()})}catch(x){cart=sold;throw x}
    alert((T('বিক্রি সেভ হয়েছে')));
  },
  product(d,s){
    const name=d.name.trim(),old=Object.values(s.p).find(p=>p.name===name);
    if(!name||paisa(d.price)<=0)throw(T('নাম ও দাম দিন'));
    return add({type:'product',pid:old?.pid||uid(),name,price:paisa(d.price),min:Number(d.min)});
  },
  stock(d){
    if(!d.pid||!Number.isInteger(+d.qty)||+d.qty<1)throw(T('পণ্য ও পূর্ণ সংখ্যায় পরিমাণ দিন'));
    return add({type:'stock',pid:d.pid,qty:+d.qty,cost:paisa(d.cost),cash:d.cash==='yes'});
  },
  pay(d,s){const amount=paisa(d.amount);if(amount<=0||amount>s.due[d.customer])throw(T('সঠিক পরিমাণ দিন'));return add({type:'pay',customer:d.customer,amount,method:d.method})},
  expense(d){if(paisa(d.amount)<=0)throw(T('টাকার পরিমাণ দিন'));return add({type:'expense',title:d.title,amount:paisa(d.amount),method:d.method})},
  cash(d){if(paisa(d.amount)<=0)throw(T('টাকার পরিমাণ দিন'));return add({type:'cash',amount:paisa(d.amount)*d.dir,note:d.note})},
  report(d,s){
    const q=v=>'"'+String(v??'').replace(/^[=+\-@]/,"'$&").replace(/"/g,'""')+'"';
    const rows=s.list.filter(e=>['sale','pay','expense','cash','stock','spay'].includes(e.type)&&day(e.at)>=d.from&&day(e.at)<=d.to)
      .map(e=>[day(e.at),e.type,e.customer||e.title||e.note||e.supplier||s.p[e.pid]?.name,e.method,(e.total??e.amount??e.cost)/100].map(q).join(','));
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\ufeffdate,type,details,method,amount\n'+rows.join('\n')]));
    a.download=`report-${d.from}-${d.to}.csv`;a.click();
  },
  shop(d){cfg.shop=d.shop.trim();saveCfg();render()},
  sync(d){cfg.url=d.url.trim();cfg.key=d.key;saveCfg();return sync(true)}
};
let busy=false;
$('view').addEventListener('submit',async e=>{
  e.preventDefault();if(busy)return;busy=true;
  try{await actions[e.target.dataset.f](Object.fromEntries(new FormData(e.target)),state())}
  catch(x){alert(x.message||x)}
  busy=false;
});
document.addEventListener('click',e=>{
  const d=e.target.dataset;
  if(d.tab){tab=d.tab;render()}
  if(d.remove){cart.splice(+d.remove,1);render()}
  if(d.void&&confirm((T('এই লেনদেন বাতিল করবেন?'))))add({type:'void',ref:d.void});
  if(d.print){
    const s=events.find(x=>x.id===d.print);
    $('print').innerHTML=`<h2>${esc(cfg.shop||(T('হালখাতা শপ')))}</h2><p>${T('রসিদ')} ${s.id}<br>${new Date(s.at).toLocaleString(cfg.lang==='en'?'en-GB':'bn-BD',{timeZone:'Asia/Dhaka'})}<br>${esc(s.customer)} ${esc(s.phone)}</p>`+s.items.map(i=>row(`${esc(i.name)} × ${i.qty}`,tk(i.price*i.qty))).join('')+row((T('ছাড়')),tk(s.discount))+row(('<b>'+T('মোট')+'</b>'),tk(s.total))+`<p>${PAY[s.method]}</p>`;
    print();
  }
  if(d.act==='lang'){cfg.lang=cfg.lang==='en'?'bn':'en';saveCfg();location.reload()}
  if(d.act==='dark'){cfg.dark=!cfg.dark;saveCfg();render()}
  if(d.act==='install'){
    if(installEvent){installEvent.prompt();installEvent=null}
    else alert(cfg.lang==='en'?'If not installed yet: Chrome menu > Add to Home screen. iPhone: Safari > Share > Add to Home Screen.':'অ্যাপ আগে ইনস্টল না হলে: Chrome মেনু > Add to Home screen। iPhone: Safari > Share > Add to Home Screen।');
  }
  if(d.act==='export'){
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(events)]));
    a.download=`backup-${day(Date.now())}.json`;a.click();
  }
});
document.addEventListener('change',async e=>{
  if(e.target.id!=='file')return;
  try{
    const list=JSON.parse(await e.target.files[0].text());
    if(!Array.isArray(list)||!list.every(x=>/^e[a-z0-9]+$/.test(x.id)&&x.type&&x.at))throw Error();
    await put(list.map(x=>({...x,sent:0})));await refresh();render();alert((T('ব্যাকআপ যোগ হয়েছে')));sync();
  }catch{alert((T('ফাইলটি সঠিক নয়')))}
});
async function sync(manual){
  if(!cfg.url||!navigator.onLine||syncing){if(manual)alert((T('এখন সিঙ্ক করা যাচ্ছে না')));return}
  syncing=true;status((T('সিঙ্ক হচ্ছে')+'…'));
  try{
    const r=await(await fetch(cfg.url,{method:'POST',body:JSON.stringify({key:cfg.key,events:events.filter(x=>!x.sent)})})).json();
    if(r.error)throw Error(T(r.error));
    await put(r.events.map(x=>({...x,sent:1})));await refresh();
    // Do not redraw while the user is typing.
    if(!document.activeElement.closest('form'))render();
    status((T('সিঙ্ক হয়েছে')));if(manual){render();alert((T('সিঙ্ক সফল')))}
  }catch(x){status((T('সিঙ্ক বাকি')));if(manual)alert((T('সিঙ্ক হয়নি')+': ')+x.message)}
  syncing=false;
}
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEvent=e});
addEventListener('online',()=>{status();sync()});addEventListener('offline',()=>status());
if('serviceWorker'in navigator)navigator.serviceWorker.register('sw.js');
(async()=>{
  const o=indexedDB.open('halkhata',1);o.onupgradeneeded=()=>o.result.createObjectStore('events',{keyPath:'id'});
  db=await req(o);navigator.storage?.persist?.();await refresh();render();sync();
})();

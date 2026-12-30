const $=s=>document.querySelector(s), icons={
pin:'M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0M15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
heart:'M12 21 3 12C-3 4 7-1 12 6 17-1 27 4 21 12Z',
search:'M18 10a8 8 0 1 1-16 0 8 8 0 1 1 16 0M16 16l6 6',
clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
bike:'M7 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M23 18a3 3 0 1 1-6 0 3 3 0 1 1 6 0M4 18h9l5-9m2 9L17 4h-4M3 8h9M1 12h7',
star:'M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1Z',
arrow:'M4 12h16m-6-6 6 6-6 6',close:'M5 5l14 14M5 19 19 5',
WhatsApp:'M3 21l1-5a9.5 9.5 0 1 1 4 4ZM8 7q-2 6 7 10l2-2-3-2-1 1-3-3 1-1-2-3Z',
X:'M3 3h5l13 18h-5ZM3 21l7-8M14 10l7-7',
Facebook:'M14 22V13h3l1-4h-4V7q0-2 2-2h2V2h-4q-4 0-4 5v2H7v4h3v9Z'}
function icon(k){return '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[k]+'"/></svg>'}
const input=$('input'),grid=$('#restaurants .grid'),dialog=$('dialog'),buttons=[...document.querySelectorAll('nav button')]
$('.find').insertAdjacentHTML('afterbegin',icon('search'))
const url=encodeURIComponent(location.origin+location.pathname)
for(let [name,link] of Object.entries({WhatsApp:'https://wa.me/?text=',X:'https://twitter.com/intent/tweet?url=',Facebook:'https://www.facebook.com/sharer/sharer.php?u='}))$('#social').innerHTML+='<a target="_blank" rel="noopener" aria-label="'+name+' par bhejo" href="'+link+url+'">'+icon(name)+'<span>'+name+'</span></a>'
let saved=new Set(),filter=0
try{saved=new Set(JSON.parse(localStorage.glaFavourites||'[]'))}catch{}
const time=h=>(h%12||12)+' '+(h>=12&&h<24?'PM':'AM')
const hours=s=>time(s.start)+' – '+time(s.end)+(s.end<s.start?' (agli subah)':'')
const external=(u,t,c='')=>`<a class="${c}" target="_blank" rel="noopener" href="${u}">${t} ↗</a>`
const escapeHTML = value => value.replace(/[&<>]/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[char]));
const menuPrice = (min, max) => min ? '₹' + min + (max ? ' / ₹' + max : '') : '';
function show(s){
const provider=s.provider||'Swiggy';
const map='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(s.name+' '+(s.id?'':'Food Court Chaumuhan ' )+'GLA University Mathura')+(s.id?'&query_place_id='+s.id:'')
dialog.innerHTML=`<div class="row"><h3 id="name">${s.name}</h3><button class="close" aria-label="Band karo">${icon('close')}</button></div>
<p>${s.place}, Mathura</p><p>Roz khulti hai · ${hours(s)}</p>
<p>${s.phone?'+91 '+s.phone:'Is outlet ka phone number nahi mila.'}</p>
<div class="actions">${s.phone?'<a class="action primary" href="tel:+91'+s.phone+'">Call karo</a>':''}${external(map,'Raasta dekho','action')}</div>
<h4>Delivery milegi?</h4><p>${s.phoneDelivery?'Free home delivery · Call karke order karo':s.delivery?'Order online · '+provider+' · '+external(s.url,'delivery check karo'):'Pakka pata nahi. Call karke poochho.'}</p>
<h4>Menu aur daam</h4>
${s.olderMenu?'<p>Yeh purani menu photos hain. Aaj ke daam order link par dekho.</p>':''}
${s.menuPages?'<div class="actions">'+s.menuPages.map((page,i)=>external(page,'Menu '+(i+1),'action')).join('')+'</div>':''}
${s.menuSource?external(s.menuSource,'Menu photo ka source','action menu-image'):''}
${s.menu.length?`<p>${s.phoneDelivery?'Daam shop ke menu se hain.':s.delivery?'Listed prices · '+provider:'Canteen ne online daam nahi diye hain. Call karke poochho.'}</p>
 ${s.menuImage?external(s.menuImage,'Menu image','action menu-image'):''}<ul>${s.menu.map(([dish,cost,max])=>'<li>'+escapeHTML(dish)+'<b>'+menuPrice(cost,max)+'</b></li>').join('')}</ul>${s.url?external(s.url,s.delivery?(s.provider?'RestroIQ par menu dekho':'Swiggy par menu dekho'):'Canteen ki website dekho'):''}`:'<p>Online menu nahi mila. Aaj kya mil raha hai aur kitne ka hai, call karke poochho.</p>'}`
dialog.querySelector('button').onclick=()=>dialog.close()
translate(dialog);dialog.showModal();dialog.scrollTop=0
}
function render(){
const h=new Date(Date.now()+19800000).getUTCHours(),clean=t=>t.toLowerCase().replace(/chai/g,'tea').replace(/momos/g,'momo').replace(/\s/g,''),q=clean(input.value)
buttons.forEach((b,i)=>{b.classList.toggle('active',filter===i);b.setAttribute('aria-pressed',filter===i)})
grid.innerHTML=''
shops.forEach(s=>{
let open=s.end<s.start?h>=s.start||h<s.end:h>=s.start&&h<s.end
let items=s.menu.filter(([d,p])=>filter!==3||(p&&p<=100))
let match=items.find(([d])=>clean(d).includes(q))
if((!match&&!clean(s.name+" "+s.place+" "+englishText(s.place)).includes(q))||filter===1&&!open||filter===2&&!s.delivery||filter===3&&!items.length||filter===4&&!saved.has(s.name))return
let card=document.createElement('article'),[dish,p,max]=match||items[0]||['Menu ke liye call karo'],liked=saved.has(s.name)
card.innerHTML=`<div class="row"><span class="state ${open?'open':''}">${open?'Abhi khuli hai':'Abhi band hai'} · ${hours(s)}</span><button class="heart ${liked?'liked':''}" aria-label="${s.name} ko pasandida banao" aria-pressed="${liked}">${icon('heart')}</button></div>
<h3>${s.name}</h3><p>${s.place}<br>Delivery · ${s.phoneDelivery?'Free home delivery':s.delivery?(s.provider?'RestroIQ':'Swiggy par dekho'):'Call karke poochho'}</p>
<div class="row dish">${dish}<b>${menuPrice(p,max)}</b></div>
<button class="view">${s.menu.length?'Menu aur jaankari':'Jaankari dekho'} →</button>`
card.querySelector('.heart').onclick=()=>{liked?saved.delete(s.name):saved.add(s.name);try{localStorage.glaFavourites=JSON.stringify([...saved])}catch{}render()}
card.querySelector('.view').onclick=()=>show(s);grid.append(card)
})
if(!grid.children.length){grid.innerHTML='<div><p>'+(filter===4&&!saved.size?'Dil par tap karke apni pasandida shops yahaan rakho.':'Koi shop nahi mili. Doosra naam ya filter aazmaao.')+'</p><button class="reset">Sabhi shops dekho</button></div>';$('.reset').onclick=()=>{filter=0;input.value='';render()}}
translate(grid)
}
buttons.forEach((b,i)=>b.onclick=()=>{filter=i;render()})
input.oninput=render
function route(){
const local = location.hash === '#local-shops';
const dir = local || ['#shops','#budget'].includes(location.hash);
$('#restaurants').hidden = local;
$('#local-shops').hidden = !local;
document.querySelectorAll('.directory-tabs a').forEach(link => {
  link.setAttribute('aria-current', (link.hash === '#local-shops') === local ? 'page' : 'false');
});
dialog.close();$('#intro').hidden=dir;$('#directory').hidden=!dir
$('.top').href=dir?'#intro':'#shops';$('.top').innerHTML=dir?'← Wapas jaao':'Shops yahaa hain <span>↗</span>'
translate($('.header-actions'));
filter=location.hash==='#budget'?3:0;input.value='';render();window.scrollTo(0,0)
}
document.querySelector('a[href="#top"]').onclick=e=>{e.preventDefault();window.scrollTo(0,0)}
window.onhashchange=route;route()
for (const selector of ['#intro', '#directory nav', '#restaurants h2', '.directory-tabs', '#local-shops', '#directory .hint', '.find', '.bottom-panels', 'footer']) translate($(selector))
setInterval(()=>{if(!document.hidden&&!dialog.open&&!grid.contains(document.activeElement))render()},60000)

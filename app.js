const $ = s => document.querySelector(s), all = s => document.querySelectorAll(s);
const { name: rep, phone, address } = window.lotContact;
const items = [["Cars","Car","Bring the year, make and model. Check the VIN against your title and clear personal belongings out of the cabin."],["Pickups","Pickup","Measure the full length, including hitch or rack. Empty the bed and secure any permanently mounted accessories."],["SUVs","SUV","Include roof racks and rear carriers in your measurements. Remove loose gear and lock the cargo area."],["Motorcycles","Motorcycle","Confirm a stable parking surface. Bring a lock and suitable stand. Check the rider’s license and insurance before any off-site ride."],["Trailers","Trailer","Measure from the coupler to the rear, including ramps. Bring a hitch lock and wheel chocks, and secure any ramps."],["Boats","Boat on a trailer","Boats must be secured on trailers. Include the tongue and motor in your measurements. Bring separate ownership papers for the boat, outboard and trailer, as applicable."],["RVs","RV","Specify motorhome or towable and give the total length and width. Keep awnings and slides in. No camping or utility hookups."]];
all('[data-call]').forEach(a => {a.href = 'tel:+1'+phone.replace(/\D/g, '');a.setAttribute('aria-label', 'Call '+rep+' at '+phone)});
all('[data-name]').forEach(e=>e.textContent=rep);
all('[data-tel]').forEach(e=>e.textContent=phone);
all('[data-address]').forEach(e=>e.textContent=address);
all('[data-map]').forEach(a=>a.href='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(address));
function menu(open){$('nav').classList.toggle('open',open);$('.menu').setAttribute('aria-expanded',open);$('.menu use').setAttribute('href', open?'#i-close':'#i-menu')}
$('.menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('.menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)});
const sel=$('#category'),when=$('#when'),req=$('#request');
const today= new Intl.DateTimeFormat('sv-SE',{timeZone:'America/Chicago'}).format(new Date());
when.min=today;
function update(){
 const [plural,singular,tip]=items[sel.value];
 $('#advice').textContent=tip;
 const date=when.value&&when.validity.valid ? ' beginning '+new Date(when.value+'T12:00:00').toLocaleDateString('en-US',{dateStyle:'long'}):'';
 const selected = Array.from(all('#request .add-ons input:checked'), item => item.value);
 const services = selected.length ? ' I’d also like to ask about '+new Intl.ListFormat('en-US').format(selected)+'.' : '';
 const item = (singular==='RV' || singular==='SUV') ? singular : singular.toLowerCase();
 $('#message').textContent='Hi '+rep.split(' ')[0]+', I’m interested in a $50 weekly spot at Royal Fix Park-N-Sell for my '+item+date+'. Do you have space, and when could I bring it by?'+services;
 $('#status').textContent='No message or booking is sent from this page.';
}
function ask(i){if(i!==undefined)sel.value=i;update();req.showModal()}
all('.ask').forEach(b=>b.onclick=()=>ask());all('.type').forEach(b=>b.onclick=()=>ask(b.dataset.index));
sel.onchange=update;when.oninput=update;
all('#request .add-ons input').forEach(input=>input.addEventListener('change',update));
$('#copy').onclick=async()=>{
 if(!when.reportValidity())return;
 update();
 try{await navigator.clipboard.writeText($('#message').textContent);$('#status').textContent='Inquiry copied. Paste it into your messaging app to send it.'}
 catch{ $('#msgPreview').open=true; const range=document.createRange();range.selectNodeContents($('#message'));const selection=window.getSelection();selection.removeAllRanges();selection.addRange(range);$('#status').textContent='Select and copy the message above.'}
};
all('dialog').forEach(d=>{d.querySelector('.x').onclick=()=>d.close();d.addEventListener('click',e=>{if(e.target===d){let r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}})});
$('.make').onclick=()=>$('#maker').showModal();
$('#contact').oninput=()=>$('#contact').setCustomValidity('');
$('#signform').onsubmit=async e=>{
 e.preventDefault();
 const number=$('#contact').value.replace(/\D/g,'').replace(/^1(?=\d{10}$)/,'');
 if(number.length!==10){$('#contact').setCustomValidity('Enter a 10-digit US phone number.');$('#contact').reportValidity();return}
 await document.fonts.ready;
 const logo=$('.brand img');await logo.decode();
 const c=document.createElement('canvas');c.width=2200;c.height=1700;
 const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.strokeStyle='#111';g.lineWidth=16;g.strokeRect(70,70,2060,1560);
 function line(txt,y,size,col='#111'){g.font='bold '+size+'px Display, Arial, sans-serif';g.fillStyle=col;g.textAlign='center';g.fillText(txt,1100,y,1910)}
 g.drawImage(logo,480,98,620,158);
 g.font='italic bold 140px Display, Arial, sans-serif';
 g.fillStyle='#16171c';g.textAlign='left';g.fillText('Park-N-Sell',1140,225,596);
 line('FOR SALE',682,515,'#b11819');line($('#vehicle').value.trim().toUpperCase(),899,200);
 line('$'+Number($('#price').value).toLocaleString('en-US'),1215,362);
 g.fillStyle='#101214';g.fillRect(70,1260,2060,370);line(number.slice(0,3)+'-'+number.slice(3,6)+'-'+number.slice(6),1550,304,'#fff');
 $('#png').href=$('#proof').src=c.toDataURL();
 $('#preview').hidden=false;
 $('#made').textContent='Save the image and print on one landscape letter sheet.';
 $('#png').focus();$('#made').scrollIntoView({block:'nearest'});
};
$('#signform').oninput=()=>{$('#preview').hidden=true;$('#made').textContent='Your details stay on this device.'};

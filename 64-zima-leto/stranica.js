(function(){
var $=function(i){return document.getElementById(i)},all=function(s){return [].slice.call(document.querySelectorAll(s))},tiho=matchMedia('(prefers-reduced-motion:reduce)').matches;
all('.dn-k input').forEach(function(x){x.addEventListener('change',function(){all('[data-den]').forEach(function(d){d.hidden=d.dataset.den!==x.value})})});
var w=$('w'),svoe=false;w.addEventListener('input',function(){svoe=!!w.value.trim();if(svoe)all('.z-f .zh input').forEach(function(z){z.checked=false})});
all('.z-f .zh input').forEach(function(z){z.addEventListener('change',function(){if(!svoe)w.value=z.value})});
all('[data-tarif]').forEach(function(a){a.addEventListener('click',function(){$('tar').hidden=false;$('tar').firstChild.textContent='Тариф: '+a.dataset.tarif})});
function mod(){var d=/^#shag\d$/.test(location.hash)&&$(location.hash.slice(1));if(d){d.open=true;d.scrollIntoView({behavior:'instant'})}}
all('a[href^="#shag"]').forEach(function(a){a.addEventListener('click',function(){$(a.getAttribute('href').slice(1)).open=true})});mod();addEventListener('load',mod);
var st=$('stick'),vid={};if('IntersectionObserver'in window){var io=new IntersectionObserver(function(e){e.forEach(function(x){vid[x.target.dataset.v]=x.target.dataset.v==='0'?x.intersectionRatio>.97:x.isIntersecting});st.classList.toggle('on',!Object.keys(vid).some(function(q){return vid[q]}))},{threshold:[0,.9,.98]});
 [document.querySelector('.hero .btn'),$('zapis'),document.querySelector('.ft')].forEach(function(x,i){x.dataset.v=i;io.observe(x)})}
(function(){var a=$('zv');if(!a)return;var b=$('pl-b'),r=$('pl-r'),t=$('pl-t'),g=all('.gla button'),put=a.getAttribute('src'),est=0,s0=0;a.controls=false;a.hidden=true;$('pl-u').hidden=false;
function vid(s){r.value=s;r.parentNode.style.setProperty('--p',(s/220.6*100)+'%');t.textContent=Math.floor(s/60)+':'+('0'+Math.floor(s%60)).slice(-2);r.setAttribute('aria-valuetext',t.textContent);var k=-1;g.forEach(function(x,i){if(+x.dataset.s<=s+.3)k=i});g.forEach(function(x,i){x.classList.toggle('on',i===k&&s>0)})}
function vidK(){var p=est===2&&!a.paused&&!a.ended;b.classList.toggle('on',p);b.classList.toggle('zhd',est===1);b.setAttribute('aria-label',est===1?'Запись загружается':p?'Остановить голосовое':'Слушать голосовое')}
function pusk(){if(est===2){a.play().catch(vidK);return}if(est)return;est=1;vidK();a.src='data:audio/wav;base64,UklGRnQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YVAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==';a.play().catch(function(){}); // тишина в момент нажатия разрешает звук на айфоне
 fetch(put).then(function(q){if(!q.ok)throw 0;return q.blob()}).then(function(q){a.src=URL.createObjectURL(q)},function(){a.src=put}).then(function(){a.addEventListener('loadedmetadata',function(){est=2;a.currentTime=s0;vidK();a.play().catch(vidK)},{once:true});a.load()})}
function na(s){s0=s;vid(s);if(est===2)a.currentTime=s}
a.addEventListener('timeupdate',function(){if(est===2)vid(a.currentTime)});['play','playing','pause','ended'].forEach(function(e){a.addEventListener(e,vidK)});
b.addEventListener('click',function(){est===2&&!a.paused?a.pause():pusk()});r.addEventListener('input',function(){na(+r.value)});
g.forEach(function(x){x.addEventListener('click',function(){na(+x.dataset.s);pusk()})})})();
function er(i,t){var e=$(i);$(i+'-e').textContent=t;if(t)e.setAttribute('aria-invalid','true');else e.removeAttribute('aria-invalid');return t?e:null}
$('f').addEventListener('submit',function(e){e.preventDefault();
 var b=[er('im',$('im').value.trim()?'':'Напишите имя'),er('te',$('te').value.replace(/\D/g,'').length>=10?'':'Проверьте телефон: нужно не меньше 10 цифр'),er('so',$('so').checked?'':'Поставьте отметку о согласии')].filter(Boolean);
 if(b.length){b[0].focus();return}
 $('f').hidden=true;$('f').reset();$('done').hidden=false;$('done').focus({preventScroll:true});$('zapis').scrollIntoView({behavior:tiho?'auto':'smooth'})});
all('.pv-l,.tr-l').forEach(function(l){var s=l.parentNode.querySelector('.pv-sch')||(l.nextElementSibling&&l.nextElementSibling.querySelector('.pv-sch'));if(!s)return;var k=[].slice.call((l.querySelector('.tr-v ol')||l).children),i=s.querySelector('i'),c=s.querySelector('.pv-c'),m=all('.p4a-m a'),mm=l.closest('.p4a');
function v(){var x=l.scrollLeft,n=0,d=1e9;k.forEach(function(q,j){var r=Math.abs(q.offsetLeft-k[0].offsetLeft-x);if(r<d){d=r;n=j}});if(x>8&&x+l.clientWidth>=l.scrollWidth-4)n=k.length-1;c.textContent=(n+1)+' из '+k.length;i.style.setProperty('--d',100/k.length+'%');i.style.setProperty('--x',n*100+'%');if(mm)m.forEach(function(a,j){a.classList.toggle('on',k[n].classList.contains('c'+(j+1)))})}
l.addEventListener('scroll',function(){requestAnimationFrame(v)},{passive:true});v()});
function tab(b){var g=b.parentNode;[].forEach.call(g.children,function(x){var on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$(x.getAttribute('aria-controls')).hidden=!on})}
all('.p4v-k button').forEach(function(b){b.addEventListener('click',function(){tab(b)});b.addEventListener('keydown',function(e){var n=e.key==='ArrowRight'?b.nextElementSibling:e.key==='ArrowLeft'?b.previousElementSibling:null;if(n){tab(n);n.focus()}})});
all('.p4v-d').forEach(function(d){d.addEventListener('click',function(){var b=$(d.dataset.k);tab(b);b.focus({preventScroll:true});b.parentNode.parentNode.scrollIntoView({behavior:tiho?'auto':'smooth'})})});
all('a[href*="shag"],a[href^="#ned"]').forEach(function(a){a.addEventListener('click',function(e){var t=$(a.getAttribute('href').slice(1));if(!t)return;e.preventDefault();var h={behavior:tiho?'auto':'smooth'},l=t.closest('.pv-l'),p=t.closest('.p4v-p');if(p)tab($(p.getAttribute('aria-labelledby')));if(l){var c=t.closest('.pv-l>li');l.scrollTo({left:c.offsetLeft-l.firstElementChild.offsetLeft,behavior:h.behavior});if(!a.closest('.p4a-m'))l.parentNode.scrollIntoView(h)}else t.scrollIntoView(h);history.replaceState(null,'','#'+t.id)})});
all('.dni').forEach(function(d){var n=Math.round((Date.parse(d.dataset.start)-Date.parse(new Date(Date.now()+108e5).toISOString().slice(0,10)))/864e5);if(n<0){d.hidden=true;return}if(!n)return;var b=d.querySelector('b'),s=b.nextElementSibling,q=n%100,r=n%10;b.textContent=n;s.textContent=(q>10&&q<15||r>4||!r?'дней':r===1?'день':'дня')+' до старта';d.classList.add('idet')});
if('IntersectionObserver' in window&&$('stick')){var vid=[],io=new IntersectionObserver(function(r){r.forEach(function(x){var i=vid.indexOf(x.target);if(x.isIntersecting&&i<0)vid.push(x.target);if(!x.isIntersecting&&i>=0)vid.splice(i,1)});$('stick').classList.toggle('spr',vid.length>0)},{rootMargin:'-45% 0px -45% 0px'});all('.pv-l,.tr-l').forEach(function(l){io.observe(l)})}
})();

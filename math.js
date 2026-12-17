(function(){
var page=location.pathname.split('/').pop()||'index.html';
var nav=document.querySelector('nav');
if(nav){[['interactive.html','Interactive'],['folding.html','Folding demo']].forEach(function(e){if(!nav.querySelector("a[href='"+e[0]+"']")){var l=document.createElement('a');l.href=e[0];l.textContent=e[1];nav.appendChild(l);}});}
var T={'stage1.html':['exp1','Experiment 1 — flatten a corner with w ↦ w^(1/α) and apply Schwarz reflection'],'stage2.html':['exp2','Experiment 2 — watch arg F′(z) and the turning angles of the polygon'],'stage3.html':['exp3','Experiment 3 — the substitution u = −1/z and the Liouville estimate']};
if(T[page]&&nav){var d=document.createElement('div');d.className='box';d.innerHTML="<b>Interactive.</b> <a href='interactive.html#"+T[page][0]+"'>"+T[page][1]+" →</a>";nav.insertAdjacentElement('afterend',d);}
if(page==='interactive.html'){
var B={tab1:['stage2.html','Stage 2 — the argument of F′ and the turning angles'],tab2:['stage1.html#st1','Stage 1 — Lemma 1, local corner straightening'],tab3:['stage3.html','Stage 3 — behaviour at ∞']};
for(var id in B){var p=document.querySelector('#'+id+' .card > p');if(p){p.insertAdjacentHTML('beforeend'," <a href='"+B[id][0]+"'>Read the proof: "+B[id][1]+" →</a>");}}
var go=function(){var m=location.hash.match(/^#exp([123])$/);if(m&&typeof showTab==='function')showTab({1:2,2:1,3:3}[m[1]]);};
go();window.addEventListener('hashchange',go);
}
})();
renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}]});

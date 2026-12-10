(function(){
var p=document.querySelector('pre');
if(!p||location.hostname.indexOf('accordiespartiti')<0){alert('Apri prima la pagina di una canzone su accordiespartiti.it');return;}
function tx(s){var e=document.querySelector(s);return e?e.textContent.replace(/\s+/g,' ').replace(/^ | $/g,''):'';}
var k=document.querySelector('.chiave'),t=tx('\x23post-title')||tx('h1'),a=tx('\x23category-name');
var c=(p.textContent||'').replace(/\u00a0/g,' ').replace(/^\s*\n/,'').replace(/\s+$/,'');
var out='\x23ACCORDI\nTitolo: '+t+'\nAutore: '+a+'\nTonalit\u00e0: '+(k&&k.getAttribute('name')||'')+'\n---\n'+c;
var d=document.createElement('div');
d.style.cssText='position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,.6);z-index:2147483647;display:flex;align-items:center;justify-content:center;font:18px Helvetica,Arial,sans-serif';
d.innerHTML='<div style="background:rgb(255,255,255);border-radius:14px;padding:24px;width:360px;text-align:center;color:rgb(34,34,34)"><div style="font-weight:bold;font-size:22px"></div><div style="color:rgb(119,119,119);margin:4px 0 18px"></div><button style="font:inherit;font-weight:bold;background:rgb(194,65,12);color:rgb(255,255,255);border:0;border-radius:10px;padding:14px;width:312px">Copia per DannyChords</button><div style="margin-top:16px;color:rgb(136,136,136);font-size:16px;padding:6px">Chiudi</div></div>';
var box=d.firstChild;box.childNodes[0].textContent=t||'Senza titolo';box.childNodes[1].textContent=a+(k?' \u00b7 '+k.getAttribute('name'):'');
d.onclick=function(e){if(e.target===d||e.target===box.childNodes[3])d.parentNode.removeChild(d);};
box.childNodes[2].onclick=function(){
var ta=document.createElement('textarea');ta.value=out;ta.style.cssText='position:fixed;top:0;left:0;opacity:0;font-size:16px';
document.body.appendChild(ta);ta.focus();ta.setSelectionRange(0,out.length);
var ok=false;try{ok=document.execCommand('copy');}catch(x){}
document.body.removeChild(ta);
if(!ok&&navigator.clipboard){navigator.clipboard.writeText(out);ok=true;}
box.childNodes[2].textContent=ok?'Copiata!':'Non riesco a copiare';
box.childNodes[1].textContent=ok?'Ora apri DannyChords e tocca \u00abIncolla\u00bb':'Copia il testo a mano';
};
document.body.appendChild(d);
})();

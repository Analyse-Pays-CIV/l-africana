(function(){
"use strict";
var TEL="33618364947", KEY="africana_panier_v1";
var cart={}; // key -> {name,opt,price,qty}
try{var s=localStorage.getItem(KEY); if(s) cart=JSON.parse(s)||{};}catch(e){}
function save(){try{localStorage.setItem(KEY,JSON.stringify(cart));}catch(e){}}
function fmt(n){var r=Math.round(n*100)/100; return (r%1===0?String(r):r.toFixed(2).replace(".",","))+" €";}
function num(t){return parseFloat(String(t).replace("€","").replace(",",".").trim());}
function count(){var c=0;for(var k in cart)c+=cart[k].qty;return c;}
function total(){var t=0;for(var k in cart)t+=cart[k].qty*cart[k].price;return t;}
function setQty(key,item,d){
  var c=cart[key]||(cart[key]={name:item.name,opt:item.opt,price:item.price,qty:0});
  c.qty=Math.max(0,c.qty+d); if(c.qty===0) delete cart[key];
  save(); refresh();
}
var controls=[]; // {key,item,el}
function build(){
  var rows=document.querySelectorAll("ul.plats li");
  rows.forEach(function(li){
    var l=li.querySelector(".ligne"); if(!l) return;
    var name=l.querySelector("h3").textContent.trim();
    var ptxt=l.querySelector(".prix").textContent;
    var opts=[];
    if(ptxt.indexOf("/")>-1){var p=ptxt.replace("€","").split("/").map(num); opts=[{opt:"verre",price:p[0]},{opt:"bouteille",price:p[1]}];}
    else opts=[{opt:"",price:num(ptxt)}];
    var box=document.createElement("span"); box.className="cmd";
    opts.forEach(function(o){
      var item={name:name,opt:o.opt,price:o.price}; var key=name+"|"+o.opt;
      var w=document.createElement("span"); w.className="stp";
      var minus=document.createElement("button"); minus.type="button"; minus.className="mn"; minus.setAttribute("aria-label","Retirer "+name); minus.textContent="−";
      var q=document.createElement("span"); q.className="q";
      var plus=document.createElement("button"); plus.type="button"; plus.className="pl"; plus.setAttribute("aria-label","Ajouter "+name+(o.opt?" ("+o.opt+")":"")); plus.textContent=o.opt?("+ "+o.opt):"+";
      minus.onclick=function(){setQty(key,item,-1);}; plus.onclick=function(){setQty(key,item,1);};
      w.appendChild(minus); w.appendChild(q); w.appendChild(plus); box.appendChild(w);
      controls.push({key:key,w:w,q:q,minus:minus,plus:plus,opt:o.opt});
    });
    l.appendChild(box);
  });
}
var bar,sheet,list,totEl,msg;
function ui(){
  bar=document.createElement("div"); bar.className="barre-cmd"; bar.hidden=true;
  bar.innerHTML='<div><strong id="bc-n">0 article</strong><span id="bc-t"></span></div><button type="button" class="btn" id="bc-open">Voir ma commande</button>';
  document.body.appendChild(bar);
  sheet=document.createElement("div"); sheet.className="feuille"; sheet.hidden=true; sheet.setAttribute("role","dialog"); sheet.setAttribute("aria-modal","true"); sheet.setAttribute("aria-label","Ma commande");
  sheet.innerHTML='<div class="fond" data-close></div><div class="boite"><div class="ent"><h2>Ma commande</h2><button type="button" class="x" data-close aria-label="Fermer">×</button></div><div id="fl"></div><div class="tot"><span>Total</span><strong id="ft"></strong></div>'
  +'<div class="mode"><label><input type="radio" name="mode" value="À emporter" checked> À emporter</label><label><input type="radio" name="mode" value="Sur place"> Sur place</label></div>'
  +'<label class="ch">Votre nom<input id="f-nom" autocomplete="name" placeholder="Prénom"></label>'
  +'<label class="ch">Téléphone<input id="f-tel" type="tel" autocomplete="tel" placeholder="06 ..."></label>'
  +'<label class="ch" id="l-heure">Heure souhaitée<input id="f-heure" type="time"></label>'
  +'<label class="ch" id="l-table" hidden>Numéro de table (si vous êtes déjà installé)<input id="f-table" inputmode="numeric" placeholder="Ex. 4"></label>'
  +'<label class="ch">Note (allergies, cuisson, sans piment...)<textarea id="f-note" rows="2"></textarea></label>'
  +'<a class="btn envoi" id="f-send" href="#" target="_blank" rel="noopener">Envoyer ma commande sur WhatsApp</a>'
  +'<p class="aide" id="f-msg">La commande est envoyée à L\'AFRICANA par WhatsApp. Paiement sur place ou au retrait. Le restaurant vous confirme l\'heure.</p>'
  +'<button type="button" class="vider" id="f-clear">Vider la commande</button></div>';
  document.body.appendChild(sheet);
  list=sheet.querySelector("#fl"); totEl=sheet.querySelector("#ft"); msg=sheet.querySelector("#f-msg");
  document.getElementById("bc-open").onclick=function(){sheet.hidden=false;document.body.classList.add("noscroll");refresh();};
  sheet.querySelectorAll("[data-close]").forEach(function(e){e.onclick=function(){sheet.hidden=true;document.body.classList.remove("noscroll");};});
  sheet.querySelectorAll("input[name=mode]").forEach(function(r){r.onchange=function(){var sp=r.value==="Sur place"&&r.checked; if(r.checked){document.getElementById("l-table").hidden=!sp;document.getElementById("l-heure").hidden=sp;} refresh();};});
  ["f-nom","f-tel","f-heure","f-table","f-note"].forEach(function(id){document.getElementById(id).oninput=refresh;});
  document.getElementById("f-clear").onclick=function(){cart={};save();refresh();sheet.hidden=true;document.body.classList.remove("noscroll");};
}
function lines(){
  var out=[]; Object.keys(cart).forEach(function(k){var c=cart[k]; out.push(c);}); return out;
}
function refresh(){
  controls.forEach(function(c){var q=cart[c.key]?cart[c.key].qty:0; c.q.textContent=q||""; c.w.classList.toggle("on",q>0);});
  var n=count(),t=total();
  bar.hidden=n===0;
  document.getElementById("bc-n").textContent=n+(n>1?" articles":" article");
  document.getElementById("bc-t").textContent=" · "+fmt(t);
  if(!sheet) return;
  list.innerHTML="";
  lines().forEach(function(c){
    var key=c.name+"|"+c.opt; var r=document.createElement("div"); r.className="fl";
    r.innerHTML='<span class="fn"></span><span class="fq"><button type="button" class="mn">−</button><b>'+c.qty+'</b><button type="button" class="pl">+</button></span><span class="fp">'+fmt(c.qty*c.price)+'</span>';
    r.querySelector(".fn").textContent=c.name+(c.opt?" ("+c.opt+")":"");
    r.querySelector(".mn").onclick=function(){setQty(key,c,-1);};
    r.querySelector(".pl").onclick=function(){setQty(key,c,1);};
    list.appendChild(r);
  });
  totEl.textContent=fmt(t);
  var mode=sheet.querySelector("input[name=mode]:checked").value;
  var nom=document.getElementById("f-nom").value.trim(), tel=document.getElementById("f-tel").value.trim();
  var heure=document.getElementById("f-heure").value, tab=document.getElementById("f-table").value.trim(), note=document.getElementById("f-note").value.trim();
  var L=["Commande L'AFRICANA","Mode : "+mode];
  if(nom)L.push("Nom : "+nom); if(tel)L.push("Tél : "+tel);
  if(mode==="Sur place"){ if(tab)L.push("Table : "+tab);} else if(heure)L.push("Heure souhaitée : "+heure);
  L.push("");
  lines().forEach(function(c){L.push(c.qty+" x "+c.name+(c.opt?" ("+c.opt+")":"")+" — "+fmt(c.qty*c.price));});
  L.push("","Total : "+fmt(t)); if(note)L.push("Note : "+note);
  var a=document.getElementById("f-send");
  var ok=n>0&&nom.length>0;
  a.href=ok?("https://wa.me/"+TEL+"?text="+encodeURIComponent(L.join("\n"))):"#";
  a.classList.toggle("off",!ok);
  a.onclick=function(e){if(!ok){e.preventDefault(); msg.textContent=n===0?"Ajoutez au moins un plat.":"Indiquez votre prénom pour envoyer la commande.";}};
}
function init(){build();ui();refresh();}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();

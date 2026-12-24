(function(){
"use strict";
// Endereço do formulário no Brevo (lista "RMP Master Turma 1 - inscricoes pela pagina")
var ACAO = "https://efc33a6d.sibforms.com/serve/MUIFALl06ZBuF7nO9jwSypB-WxmclOwS4TMVvqxpdv51LjX3-V85nyKndBNW6qZkyM34LbiQREIsLUMn3Smg5u_3aLcrbOjHgQnHcgvrnu0DSYzvA2CJDXL2jdSachfPY401JIK-dumC_Ogn0003KgJ-nyrnsxbcIjcF8te-S_EHyG_wmueWldoA3FW63QMHzWBkyHKImMSSvRoa";

var D = [
 ["Curiosidade","Tem quem se levante para aprender."],
 ["Família","Tem quem se levante para cuidar dos filhos."],
 ["Independência","Tem quem se levante para fazer do próprio jeito."],
 ["Poder","Tem quem se levante para fazer acontecer."],
 ["Ordem","Tem quem se levante para ver cada coisa no lugar."],
 ["Honra","Tem quem se levante para cumprir a palavra."],
 ["Idealismo","Tem quem se levante por um mundo mais justo."],
 ["Contato social","Tem quem se levante pela companhia dos amigos."],
 ["Status","Tem quem se levante pelo respeito que conquistou."],
 ["Vingança","Tem quem se levante para competir e vencer."],
 ["Aceitação","Tem quem se levante para se sentir aceito."],
 ["Poupança","Tem quem se levante para guardar o que é precioso."],
 ["Atividade física","Tem quem se levante para sentir o corpo em movimento."],
 ["Alimentação","Tem quem se levante pelo sabor do primeiro café."],
 ["Romance","Tem quem se levante pela beleza e pelo amor."],
 ["Tranquilidade","Tem quem se levante por um pouco de paz."]
];
// Posição das janelas na foto de 1920 x 1080
var X = [[680,771],[825,907],[960,1042],[1100,1187]], Y = [[257,357],[424,526],[591,692],[752,855]];
var $ = function(id){return document.getElementById(id)}, cx = $("janelas"), bt = [], atual = 0, minha = -1, mexeu = false;
function nn(i){return ("0"+(i+1)).slice(-2)}

D.forEach(function(d,i){
  var x = X[i%4], y = Y[i>>2], b = document.createElement("button");
  b.type = "button"; b.className = "jan" + (i===12||i===13 ? " folha" : "");
  b.setAttribute("aria-label","Janela "+(i+1)+": "+d[0]);
  b.style.cssText = "left:"+x[0]/19.2+"%;top:"+y[0]/10.8+"%;width:"+(x[1]-x[0])/19.2+"%;height:"+(y[1]-y[0])/10.8+"%;--img:url(img/t"+nn(i)+".webp)";
  b.addEventListener("click",function(){mexeu = true; acende(i)});
  cx.appendChild(b); bt.push(b);
});

function acende(i){
  atual = i;
  bt.forEach(function(b,k){b.classList.remove("chama"); b.classList.toggle("sel",k===i)});
  bt[i].classList.add("on");
  $("aceso-img").src = "img/j"+nn(i)+".webp";
  $("aceso-nome").textContent = D[i][0];
  $("aceso-frase").textContent = D[i][1];
  conta();
}
function conta(){
  var n = bt.filter(function(b){return b.classList.contains("on")}).length;
  $("aceso-conta").textContent = n===16 ? "O prédio inteiro acordou" : n===1 ? "1 janela acesa" : n+" janelas acesas";
  $("todas").hidden = n===16;
}
acende(0);
setTimeout(function(){ if(!mexeu) [5,6,9].forEach(function(k){bt[k].classList.add("chama")}) },1600);

$("todas").addEventListener("click",function(){
  mexeu = true;
  bt.forEach(function(b,k){setTimeout(function(){b.classList.add("on"); conta()},k*110)});
});
$("escolher").addEventListener("click",function(){
  minha = atual;
  $("chip-img").src = "img/t"+nn(minha)+".webp";
  $("chip-nome").textContent = D[minha][0];
  $("chip").hidden = false;
  $("vaga").scrollIntoView();
});

$("tocar").addEventListener("click",function(){
  var f = document.createElement("iframe");
  f.src = "https://www.youtube-nocookie.com/embed/YraAM49pjRQ?autoplay=1&rel=0";
  f.title = "Dezesseis janelas"; f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen"; f.allowFullscreen = true;
  this.replaceWith(f);
});

var ZAP = "https://wa.me/556192932356?text=" + encodeURIComponent("Olá! Quero me inscrever na Formação RMP Master.");
$("form").addEventListener("submit",function(ev){
  ev.preventDefault();
  var n = $("nome"), e = $("email"), f = $("fone"), er = $("erro"), falha = null;
  var nome = n.value.trim().replace(/\s+/g," "), mail = e.value.trim(), fone = f.value.trim();
  [n,e,f].forEach(function(c){c.removeAttribute("aria-invalid")});
  if(nome.indexOf(" ")<0) falha = [n,"Escreva o seu nome completo, com sobrenome."];
  else if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(mail)) falha = [e,"Confira o e-mail: falta alguma parte do endereço."];
  else if(fone.replace(/\D/g,"").length<10) falha = [f,"Escreva o WhatsApp com DDD."];
  if(falha){er.textContent = falha[1]; falha[0].setAttribute("aria-invalid","true"); falha[0].focus(); return}
  er.textContent = "";
  var bt = $("enviar"); bt.disabled = true; bt.textContent = "Enviando…";
  var c = nome.indexOf(" "), d = new FormData();
  d.append("RMP_JANELA", minha<0 ? "" : D[minha][0]);
  d.append("NOME", nome.slice(0,c)); d.append("SOBRENOME", nome.slice(c+1));
  d.append("MBA_WHATSAPP", fone); d.append("EMAIL", mail);
  d.append("email_address_check",""); d.append("locale","pt");
  fetch(ACAO+"?isAjax=1",{method:"POST",body:d}).then(function(r){return r.json()}).then(function(j){
    if(!j.success) throw new Error("recusado");
    $("ok-nome").textContent = nome.slice(0,c);
    $("form").hidden = true; $("ok").hidden = false; $("ok").focus();
  }).catch(function(){
    bt.disabled = false; bt.textContent = "Quero a minha vaga";
    er.innerHTML = 'O envio não foi concluído. Tente de novo ou <a href="'+ZAP+'">peça a sua vaga pelo WhatsApp</a>.';
  });
});
})();

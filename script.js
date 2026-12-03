// ================= EDITE AQUI =================
// Use a imagem local; deixe vazio para exibir as iniciais.
const FOTO="foto.webp";
const C={
  whatsapp:"5586994391122",   // DDI+DDD+número, só dígitos
  avatar:FOTO,                  // ex.: "carlos.jpg" (foto vertical, rosto centralizado)
  links:[                     // url vazia = não aparece
    {t:"E-mail",u:"mailto:carloseugeniomendes.p.l@gmail.com"},
    {t:"LinkedIn",u:"https://www.linkedin.com/in/carlos-eugenio-landim/"},
    {t:"Instagram",u:"https://www.instagram.com/eugeniomendesp/"}
  ]
};
// TRABALHOS REAIS (máx. 3). Lista vazia = seção e menu não aparecem. Campos vazios são omitidos.
// Modelo: {nome:"", descricao:"", imagem:"", problema:"", solucao:"", resultado:"", tags:[], link:""}
const W=[];
// Add real testimonials here; the carousel controls appear automatically from two items.
const T=[
  {
    before:"Carlos é fora de série, além de entender demais sobre o assunto em si, o que traz muita segurança na hora de solicitar algo, porque ele realmente sabe o que está fazendo, o acompanhamento é sensacional, sempre responde rápido e de forma eficiente. Desde que a gente começou a trabalhar com ele a parte tecnológica da empresa deu ",
    highlight:"um salto gigantesco",
    after:", só tenho a agradecer por essa parceria!",
    author:"Tráfego Negócios Físicos",
    handle:"@trafegonegociosfisicos"
  }
];
// ==============================================

const S=[
 ["Automação","Menos trabalho manual. Mais tempo para o que importa.","Automatizo processos e conecto as ferramentas que você já usa no negócio.","Quero automatizar meu processo","s1",
  `<svg class="flow-icon" width="220" height="56" viewBox="0 0 220 56" aria-hidden="true"><path class="icon-line" d="M26 28H110M110 28H194"/><circle cx="24" cy="28" r="14" fill="#fff" class="icon-line"/><circle cx="110" cy="28" r="14" fill="var(--acc)"/><circle cx="196" cy="28" r="14" fill="#fff" class="icon-line"/></svg>`],
 ["Dados","Entenda onde seus leads estão e o que está funcionando.","Crio dashboards de tráfego pago para acompanhar seu funil e facilitar suas decisões.","Quero entender meus dados","s2",
  `<svg width="120" height="56" viewBox="0 0 120 56" aria-hidden="true"><g fill="#0e1116"><rect x="0" y="30" width="20" height="26" rx="4"/><rect x="32" y="14" width="20" height="42" rx="4"/><rect x="64" y="22" width="20" height="34" rx="4"/></g><rect x="96" y="0" width="20" height="56" rx="4" fill="var(--acc)"/></svg>`],
 ["Agentes de IA","Coloque a IA para trabalhar no seu negócio.","Crio agentes especializados para executar tarefas, organizar informações e apoiar sua operação.","Quero um agente de IA","s3",
  `<svg width="150" height="56" viewBox="0 0 150 56" aria-hidden="true"><rect x="0" y="0" width="100" height="24" rx="12" fill="var(--gr)"/><rect x="50" y="32" width="100" height="24" rx="12" fill="var(--acc)"/></svg>`],
 ["Landing pages","Uma página feita para apresentar sua oferta e gerar contatos.","Crio landing pages rápidas, atrativas e pensadas para conversão.","Quero uma landing page","s4",
  `<svg class="page-icon" width="260" height="150" viewBox="0 0 260 150" aria-hidden="true"><rect class="icon-line" x="2" y="2" width="256" height="146" rx="14" fill="var(--bg)"/><path class="icon-line" d="M2 32H258"/><circle cx="20" cy="17" r="4" fill="#0e1116"/><circle cx="34" cy="17" r="4" fill="#0e1116"/><rect x="24" y="50" width="120" height="14" rx="7" fill="#0e1116"/><rect x="24" y="74" width="170" height="8" rx="4" fill="var(--line)"/><rect x="24" y="92" width="90" height="26" rx="13" fill="var(--acc)"/></svg>`]
];
const hello="Olá, vim do seu link da bio";
const wa=m=>`https://api.whatsapp.com/send/?phone=${C.whatsapp}&text=${encodeURIComponent(m)}&type=phone_number&app_absent=0`;
// Vercel Analytics: fila de eventos + clique em qualquer link do WhatsApp
window.va=window.va||function(){(window.vaq=window.vaq||[]).push(arguments)};
document.addEventListener("click",e=>{
 const a=e.target.closest('a[href*="whatsapp.com"],a[href*="wa.me"]');
 if(a)window.va("event",{name:"WhatsApp",origem:a.id||a.closest("section,dialog")?.id||"outro"});
});
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));

if(C.avatar)["av","av2"].forEach(i=>$(i).innerHTML=`<img src="${esc(C.avatar)}" alt="Carlos Eugênio">`);
$("wa").href=wa(hello);$("cta").href=wa(hello);

$("svcs").innerHTML=S.map((s,i)=>
 `<article class="b ${s[4]}"><div class="service-visual"><small>0${i+1}</small>${s[5]}</div><div class="service-copy"><h3>${s[0]}</h3><strong>${s[1]}</strong><p>${s[2]}</p><a class="btn" target="_blank" rel="noopener" href="${wa(`Olá, vim do seu link da bio. ${s[3]} (${s[0]}).`)}">${s[3]}</a></div></article>`).join("");

let testimonialIndex=0;
const testimonialQuote=$("testimonial-quote");
const testimonialDots=$("testimonial-dots");
const testimonialControls=$("testimonial-controls");
function renderTestimonial(index){
 const testimonial=T[index];
 testimonialQuote.innerHTML=`${esc(testimonial.before)}<mark>${esc(testimonial.highlight)}</mark>${esc(testimonial.after)}`;
 $("testimonial-author").textContent=testimonial.author;
 $("testimonial-handle").textContent=testimonial.handle;
 testimonialDots.querySelectorAll("button").forEach((dot,dotIndex)=>{
  dot.setAttribute("aria-current",String(dotIndex===index));
 });
}
if(T.length>1){
 testimonialControls.hidden=false;
 testimonialDots.innerHTML=T.map((_,index)=>`<button class="carousel-dot" type="button" aria-label="Ir para depoimento ${index+1}" aria-current="${index===testimonialIndex}"></button>`).join("");
 $("testimonial-prev").onclick=()=>{testimonialIndex=(testimonialIndex+T.length-1)%T.length;renderTestimonial(testimonialIndex)};
 $("testimonial-next").onclick=()=>{testimonialIndex=(testimonialIndex+1)%T.length;renderTestimonial(testimonialIndex)};
 testimonialDots.querySelectorAll("button").forEach((dot,index)=>dot.onclick=()=>{testimonialIndex=index;renderTestimonial(testimonialIndex)});
}
renderTestimonial(testimonialIndex);

const real=W.filter(w=>w.nome).slice(0,3);
if(real.length){
 $("trabalhos").hidden=false;$("nt").hidden=false;
 const f=(l,v)=>v?`<div><b>${l}</b>${esc(v)}</div>`:"";
 $("works").innerHTML=real.map(w=>`<article class="work">${w.imagem?`<div class="im"><img loading="lazy" src="${esc(w.imagem)}" alt="${esc(w.nome)}"></div>`:""}<div><h3>${esc(w.nome)}</h3>${w.descricao?`<p class="d">${esc(w.descricao)}</p>`:""}${w.problema||w.solucao?`<div class="ps">${f("O problema",w.problema)}${f("O que foi feito",w.solucao)}</div>`:""}${w.resultado?`<p class="res">${esc(w.resultado)}</p>`:""}${(w.tags||[]).length?`<div class="tg">${w.tags.map(t=>`<span>${esc(t)}</span>`).join("")}</div>`:""}${w.link?`<p class="project-link"><a class="btn" href="${esc(w.link)}" target="_blank" rel="noopener">Ver projeto</a></p>`:""}</div></article>`).join("");
}

$("links").innerHTML=C.links.filter(l=>l.u).map(l=>`<a target="_blank" rel="noopener" href="${l.u==="wa"?wa(hello):esc(l.u)}">${l.t}</a>`).join("");

const DIAGNOSTIC={
 title:"Qual serviço faz sentido para você?",
 description:"Responda cinco perguntas rápidas e receba uma direção para o seu negócio. Leva cerca de um minuto.",
 services:{"0":"Automação","1":"Dados","2":"Agentes de IA","3":"Landing pages"},
 start:"r",
 nodes:{
  r:{question:"O que mais te toma tempo hoje?",options:[
   {text:"Tarefas manuais e repetitivas",next:"A2",service:0},
   {text:"Informação espalhada em vários lugares",next:"D2",service:1},
   {text:"Responder as mesmas demandas",next:"I2",service:2},
   {text:"Apresentar minha oferta online",next:"L2",service:3}
  ]},
  A2:{question:"Que tipo de trabalho manual mais pesa?",options:[
   {text:"Copiar dados entre ferramentas",next:"A3"},
   {text:"Avisar, cobrar e acompanhar clientes",next:"A3"},
   {text:"Montar relatórios e planilhas",next:"D3",service:1},
   {text:"Tratar os leads que chegam",next:"A3"}
  ]},
  A3:{question:"Quantas ferramentas estão envolvidas?",options:[
   {text:"Duas ou três, como planilha e WhatsApp",next:"A4"},
   {text:"Mais de três",next:"A4"},
   {text:"Uso um CRM e quero conectá-lo",next:"A4"},
   {text:"Ainda não sei listar",next:"A4"}
  ]},
  A4:{question:"Como esse processo roda hoje?",options:[
   {text:"Uma pessoa faz tudo à mão",next:"P"},
   {text:"A equipe divide e acontecem falhas",next:"P"},
   {text:"Já tem algo automático, mas quebra",next:"P"},
   {text:"Ainda não existe um processo definido",next:"P"}
  ]},
  D2:{question:"O que você quer enxergar?",options:[
   {text:"De onde vêm meus leads",next:"D3"},
   {text:"Quanto cada anúncio rende",next:"D3"},
   {text:"Onde meu funil trava",next:"D3"},
   {text:"Tudo isso junto",next:"D3"}
  ]},
  D3:{question:"Onde estão seus números hoje?",options:[
   {text:"No gerenciador de anúncios",next:"D4"},
   {text:"Em planilhas",next:"D4"},
   {text:"No CRM",next:"D4"},
   {text:"Espalhados, sem controle",next:"D4"}
  ]},
  D4:{question:"Você investe em tráfego pago?",options:[
   {text:"Sim, hoje",next:"P"},
   {text:"Estou começando agora",next:"P"},
   {text:"Ainda não, mas quero começar",next:"P",service:3},
   {text:"Não pretendo",next:"P",service:0}
  ]},
  I2:{question:"O que o agente faria por você?",options:[
   {text:"Atender e tirar dúvidas de clientes",next:"I3"},
   {text:"Qualificar leads e agendar conversas",next:"I3"},
   {text:"Organizar e resumir informações",next:"I3"},
   {text:"Executar tarefas internas",next:"I3"}
  ]},
  I3:{question:"Por onde chegam as demandas?",options:[
   {text:"WhatsApp",next:"I4"},
   {text:"Instagram",next:"I4"},
   {text:"E-mail",next:"I4"},
   {text:"Vários canais",next:"I4"}
  ]},
  I4:{question:"O que o agente precisaria consultar?",options:[
   {text:"Perguntas frequentes e preços",next:"P"},
   {text:"CRM ou planilhas",next:"P"},
   {text:"Documentos da empresa",next:"P"},
   {text:"Ainda não sei",next:"P"}
  ]},
  L2:{question:"O que você quer divulgar?",options:[
   {text:"Um serviço",next:"L3"},
   {text:"Um produto",next:"L3"},
   {text:"Um evento ou lançamento",next:"L3"},
   {text:"Minha empresa",next:"L3"}
  ]},
  L3:{question:"De onde virão os acessos?",options:[
   {text:"Anúncios pagos",next:"L4"},
   {text:"Instagram",next:"L4"},
   {text:"Indicação e WhatsApp",next:"L4"},
   {text:"Ainda não sei",next:"L4"}
  ]},
  L4:{question:"O que a página precisa gerar?",options:[
   {text:"Contatos no WhatsApp",next:"P"},
   {text:"Cadastro de leads",next:"P"},
   {text:"Agendamentos",next:"P"},
   {text:"Vendas diretas",next:"P"}
  ]},
  P:{question:"Qual é o seu prazo?",options:[
   {text:"Urgente, até 2 semanas",next:null},
   {text:"Neste mês",next:null},
   {text:"Nos próximos 3 meses",next:null},
   {text:"Estou só pesquisando",next:null}
  ]}
 }
};
const SERVICE_DETAILS={
  "0":{description:"Automatize tarefas repetitivas e conecte as ferramentas que já usa."},
  "1":{description:"Organize seus indicadores para entender os leads, anúncios e pontos de melhoria."},
  "2":{description:"Use um agente de IA para atender, organizar informações ou apoiar tarefas da operação."},
  "3":{description:"Apresente sua oferta com uma página pensada para gerar contatos e conversões."}
};
let currentNode=DIAGNOSTIC.start,selectedService=null,ans=[];
const quiz=$("quiz");
const diagnosticDialog=$("diagnostic-dialog");
const diagnosticStart=$("diagnostic-start");
const TOTAL_QUESTIONS=5;
const bar=n=>`<div class="steps" role="progressbar" aria-label="Progresso do diagnóstico" aria-valuemin="0" aria-valuemax="${TOTAL_QUESTIONS}" aria-valuenow="${n}">${Array.from({length:TOTAL_QUESTIONS},(_,j)=>`<i class="${j<n?"on":""}"></i>`).join("")}</div>`;
const promptTitle=$("diagnostic-prompt-title");
const titleParts=DIAGNOSTIC.title.split("sentido");
promptTitle.append(document.createTextNode(titleParts[0]));
const emphasizedTitle=document.createElement("span");
emphasizedTitle.className="sr";
emphasizedTitle.textContent="sentido";
promptTitle.append(emphasizedTitle,document.createTextNode(titleParts[1]||""));
$("diagnostic-prompt-description").textContent=DIAGNOSTIC.description;
function startDiagnostic(){
 currentNode=DIAGNOSTIC.start;selectedService=null;ans=[];
 show();
 diagnosticDialog.showModal();
 quiz.querySelector(".qt").focus();
}
diagnosticStart.onclick=startDiagnostic;
$("diagnostic-close").onclick=()=>diagnosticDialog.close();
document.addEventListener("keydown",event=>{
 if(event.key==="Escape"&&diagnosticDialog.open){
  event.preventDefault();
  diagnosticDialog.close();
 }
});
diagnosticDialog.addEventListener("close",()=>diagnosticStart.focus());
function show(){
 const node=DIAGNOSTIC.nodes[currentNode];
 const questionNumber=ans.length+1;
 quiz.innerHTML=`${bar(questionNumber)}<div class="st"><p class="n">Pergunta ${questionNumber} de ${TOTAL_QUESTIONS}</p><p class="qt" tabindex="-1">${esc(node.question)}</p>${node.options.map((option,j)=>`<button class="opt" type="button"><span aria-hidden="true">${"ABCD"[j]}</span>${esc(option.text)}</button>`).join("")}</div>`;
 quiz.querySelector(".qt").focus();
 quiz.querySelectorAll(".opt").forEach((button,j)=>button.onclick=()=>{
  const option=node.options[j];
  if(option.service!==undefined)selectedService=String(option.service);
  ans.push({question:node.question,answer:option.text});
  if(option.next===null)end();
  else{currentNode=option.next;show()}
 });
}
function end(){
 const serviceName=DIAGNOSTIC.services[selectedService];
 const serviceDetails=SERVICE_DETAILS[selectedService];
 const message="Olá, fiz o diagnóstico e gostaria de conversar sobre "+serviceName+".\n\n"+ans.map(a=>`• ${a.question} ${a.answer}`).join("\n");
 quiz.innerHTML=`${bar(TOTAL_QUESTIONS)}<div class="st"><p class="n">SUA RECOMENDAÇÃO</p><p class="qt" tabindex="-1">${esc(serviceName)}</p><p class="recommendation-copy">${esc(serviceDetails.description)}</p><div class="sum">${ans.map(a=>`<div><b>${esc(a.question)}</b>${esc(a.answer)}</div>`).join("")}</div><a class="btn p" target="_blank" rel="noopener" href="${wa(message)}">Conversar sobre ${esc(serviceName)} no WhatsApp</a> <button class="btn" id="again" type="button">Refazer diagnóstico</button></div>`;
 quiz.querySelector(".qt").focus();
 $("again").onclick=startDiagnostic;
}

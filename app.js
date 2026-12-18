const subjects = [
  {name:"Direito Tributário",hours:5},
  {name:"Contabilidade Geral",hours:5},
  {name:"Legislação Tributária",hours:5},
  {name:"Auditoria",hours:3},
  {name:"Tecnologia da Informação",hours:3},
  {name:"Contabilidade Avançada",hours:3},
  {name:"Contabilidade de Custos",hours:2},
  {name:"Estatística",hours:2},
  {name:"Direito Constitucional",hours:2},
  {name:"Direito Administrativo",hours:2},
  {name:"Português",hours:1},
  {name:"Direito Financeiro",hours:1},
  {name:"RLM e Matemática Financeira",hours:1},
  {name:"Economia e Administração Pública",hours:1}
];
const KEY = "ciclo-sefaz-v1";
let completed = new Set(JSON.parse(localStorage.getItem(KEY) || "[]"));
const root = document.getElementById("subjects");

function save(){ localStorage.setItem(KEY, JSON.stringify([...completed])); }
function render(){
  root.innerHTML = "";
  subjects.forEach((subject, i) => {
    const section = document.createElement("article");
    section.className = "subject";
    const head = document.createElement("div");
    head.className = "subject-head";
    const name = document.createElement("div");
    name.className = "subject-name";
    name.textContent = `${i+1}. ${subject.name}`;
    const count = document.createElement("div");
    count.className = "subject-count";
    const doneForSubject = Array.from({length:subject.hours},(_,j)=>`${i}-${j}`).filter(k=>completed.has(k)).length;
    count.textContent = `${doneForSubject}/${subject.hours} blocos`;
    head.append(name,count);
    const blocks = document.createElement("div");
    blocks.className = "blocks";
    for(let j=0;j<subject.hours;j++){
      const key = `${i}-${j}`;
      const btn = document.createElement("button");
      btn.className = "block" + (completed.has(key) ? " done" : "");
      btn.textContent = j+1;
      btn.setAttribute("aria-label", `${subject.name}, bloco ${j+1}: ${completed.has(key)?"concluído":"pendente"}`);
      btn.setAttribute("aria-pressed", completed.has(key) ? "true" : "false");
      btn.addEventListener("click",()=>{
        completed.has(key) ? completed.delete(key) : completed.add(key);
        save(); render();
      });
      blocks.append(btn);
    }
    section.append(head,blocks);
    root.append(section);
  });
  const total = subjects.reduce((sum,s)=>sum+s.hours,0);
  const n = completed.size;
  const pct = Math.round(n/total*100);
  document.getElementById("progressText").textContent = `${n}/${total}`;
  document.getElementById("percentText").textContent = `${pct}%`;
  document.getElementById("progressBar").style.width = `${pct}%`;
  document.getElementById("remainingText").textContent = `${total-n} blocos restantes`;
}
function reset(){
  if(confirm("Reiniciar o ciclo e desmarcar todos os blocos?")){
    completed.clear(); save(); render();
  }
}
document.getElementById("resetBtn").addEventListener("click",reset);
document.getElementById("clearBtn").addEventListener("click",()=>{
  if(completed.size && confirm("Desmarcar todos os blocos concluídos?")){
    completed.clear(); save(); render();
  }
});
render();

if("serviceWorker" in navigator){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}
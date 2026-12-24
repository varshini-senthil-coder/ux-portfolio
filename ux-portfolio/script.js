// Before/After navigation demo
const before = ["Home","About","Products","Services","Solutions","Pricing","Plans","Blog","News","Press","Careers","FAQ","Support","Contact"];
const after = ["Product","Pricing","Resources","Support","Contact"];
const nav = document.getElementById("mockNav");
const panel = document.getElementById("panel");
const note = document.getElementById("note");
const tabs = { before: document.getElementById("t-before"), after: document.getElementById("t-after") };
const data = {
  before: {items: before, note: "14 equal-weight items with overlapping names. Users scanned the whole bar to find Pricing.", stats: ["14","38 s","2 of 5"]},
  after:  {items: after,  note: "5 grouped items with clear labels. Pricing is easy to spot and larger to tap.", stats: ["5","11 s","5 of 5"]}
};
function show(v){
  const d = data[v];
  nav.innerHTML = d.items.map(i => `<li class="${v==="after"&&i==="Pricing"?"key":""}">${i}</li>`).join("");
  panel.className = "mock " + v;
  note.textContent = d.note;
  ["s1","s2","s3"].forEach((id,k)=> document.getElementById(id).textContent = d.stats[k]);
  for (const k in tabs) tabs[k].setAttribute("aria-selected", k===v);
}
tabs.before.onclick = () => show("before");
tabs.after.onclick = () => show("after");
show("before");

// Theme toggle (remembers choice)
const root = document.documentElement, tbtn = document.getElementById("theme");
function setTheme(t){
  root.dataset.theme = t;
  tbtn.textContent = t==="dark" ? "Light mode" : "Dark mode";
  tbtn.setAttribute("aria-pressed", t==="dark");
  try{ localStorage.setItem("theme", t); }catch(e){}
}
let saved=null; try{ saved = localStorage.getItem("theme"); }catch(e){}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark":"light"));
tbtn.onclick = () => setTheme(root.dataset.theme==="dark" ? "light":"dark");

// Contact form validation
document.getElementById("form").addEventListener("submit", e => {
  e.preventDefault();
  const f = id => document.getElementById(id);
  const rules = [
    ["name", v=>v.trim()?"":"Enter your name."],
    ["email", v=>/^\S+@\S+\.\S+$/.test(v)?"":"Enter a valid email, like name@example.com."],
    ["msg", v=>v.trim().length>=10?"":"Write at least 10 characters."]
  ];
  let ok = true;
  rules.forEach(([id,check])=>{
    const msg = check(f(id).value);
    f("e-"+id).textContent = msg;
    f(id).setAttribute("aria-invalid", !!msg);
    if (msg) ok = false;
  });
  f("ok").textContent = ok ? "Message ready. Connect a form service to send it." : "";
  if (ok) e.target.reset();
});

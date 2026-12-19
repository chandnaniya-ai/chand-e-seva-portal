const SERVICES = [
  ["RC मोबाइल नंबर अपडेट","🚗","आरसी में मोबाइल नंबर अपडेट संबंधी सहायता"],
  ["RTO टैक्स","🚘","वाहन टैक्स संबंधी सहायता"],
  ["भुगतान सेवा","💳","भुगतान प्रक्रिया की जानकारी और सहायता"],
  ["आधार मोबाइल नंबर लिंक","🪪","आधार से जुड़े मोबाइल अपडेट की जानकारी"],
  ["आधार में मोबाइल नंबर पता करना","🔎","आधार मोबाइल अपडेट/जाँच संबंधी मार्गदर्शन"],
  ["RC निकालना","📄","आरसी की कॉपी प्राप्त करने में सहायता"],
  ["Family ID","👨‍👩‍👧","परिवार पहचान पत्र संबंधी सहायता"],
  ["PUCC प्रमाणपत्र","🌿","वाहन प्रदूषण प्रमाणपत्र संबंधी सेवा"]
];
const KEY = "chandEsevaDemoApplications";
const readApps = () => { try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch{return []} };
const saveApps = apps => localStorage.setItem(KEY,JSON.stringify(apps));
const grid=document.getElementById("serviceGrid"), select=document.getElementById("serviceSelect");
SERVICES.forEach(([name,icon,desc])=>{
  const card=document.createElement("article");card.className="service";
  card.innerHTML=`<div class="ico">${icon}</div><h3>${name}</h3><p>${desc}</p><button type="button">आवेदन करें</button>`;
  card.querySelector("button").addEventListener("click",()=>{select.value=name;document.getElementById("apply").scrollIntoView({behavior:"smooth"});});
  grid.appendChild(card);
  const opt=document.createElement("option");opt.value=name;opt.textContent=name;select.appendChild(opt);
});
document.getElementById("applicationForm").addEventListener("submit",e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget).entries());
  const apps=readApps();const id="CES"+Date.now().toString().slice(-8);
  apps.unshift({id,...data,status:"नया आवेदन",payment:"भुगतान की पुष्टि बाकी",created:new Date().toLocaleString("hi-IN")});saveApps(apps);
  document.getElementById("formMessage").className="message success";
  document.getElementById("formMessage").textContent=`आपका डेमो आवेदन दर्ज हुआ। आवेदन नंबर: ${id} — इसे संभालकर रखें।`;
  e.currentTarget.reset();
});
document.getElementById("trackForm").addEventListener("submit",e=>{
  e.preventDefault();const id=document.getElementById("trackId").value.trim();const app=readApps().find(a=>a.id.toLowerCase()===id.toLowerCase());const out=document.getElementById("trackResult");
  if(!app){out.className="message error";out.textContent="यह आवेदन नंबर इस ब्राउज़र के डेमो रिकॉर्ड में नहीं मिला।";return;}
  out.className="message success";out.textContent=`${app.name} — ${app.service} | स्थिति: ${app.status} | भुगतान: ${app.payment} | आवेदन नंबर: ${app.id}`;
});
document.getElementById("loadAdmin").addEventListener("click",renderAdmin);
function renderAdmin(){
 const area=document.getElementById("adminArea"),apps=readApps();
 if(!apps.length){area.innerHTML="<p class='muted'>अभी कोई डेमो आवेदन नहीं है।</p>";return;}
 const table=document.createElement("table");table.className="admin-list";
 table.innerHTML="<thead><tr><th>आवेदन नंबर</th><th>नाम / मोबाइल</th><th>सेवा</th><th>जानकारी</th><th>स्थिति बदलें</th><th>भुगतान</th></tr></thead>";
 const tbody=document.createElement("tbody");
 apps.forEach(app=>{
  const tr=document.createElement("tr");
  const vals=[app.id,`${app.name} / ${app.phone}`,app.service,app.details];
  vals.forEach(v=>{const td=document.createElement("td");td.textContent=v;tr.appendChild(td);});
  const statusTd=document.createElement("td"),s=document.createElement("select");
  ["नया आवेदन","जाँच में","ग्राहक से जानकारी चाहिए","काम पूरा","अस्वीकृत"].forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=v;o.selected=app.status===v;s.appendChild(o)});
  s.addEventListener("change",()=>{const all=readApps();const x=all.find(a=>a.id===app.id);if(x)x.status=s.value;saveApps(all);});
  statusTd.appendChild(s);tr.appendChild(statusTd);
  const payTd=document.createElement("td"),p=document.createElement("select");
  ["भुगतान की पुष्टि बाकी","भुगतान प्राप्त (मैन्युअल पुष्टि)","भुगतान वापस"].forEach(v=>{const o=document.createElement("option");o.value=v;o.textContent=v;o.selected=app.payment===v;p.appendChild(o)});
  p.addEventListener("change",()=>{const all=readApps();const x=all.find(a=>a.id===app.id);if(x)x.payment=p.value;saveApps(all);});
  payTd.appendChild(p);tr.appendChild(payTd);tbody.appendChild(tr);
 });
 table.appendChild(tbody);area.replaceChildren(table);
}

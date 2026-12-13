let services = [
  { id:"91043", date:"2026-12-14", start:"10:00", end:"20:00", unit:"SAN 1", vehicle:"NKTW", role:"SAN 1", location:"WRK Süd", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 10.1000.S1KS", team:[{name:"Stadlmann, Martin",role:"NKTW Fahrer",number:"60087"},{name:"Pröll, Tobias",role:"SAN 1",number:"91043"},{name:"Tosunovic, Sedina",role:"SAN 2",number:"78181"}] },
  { id:"91043", date:"2026-12-15", start:"07:00", end:"19:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 12.W.S1KS" },
  { id:"91043", date:"2026-12-18", start:"07:00", end:"19:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 12.0700.S1KS" },
  { id:"91043", date:"2026-12-19", start:"07:00", end:"19:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 12.0700.S1KS" },
  { id:"91043", date:"2026-12-21", start:"07:00", end:"19:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 12.0700.S1KS" },
  { id:"91043", date:"2026-12-22", start:"07:00", end:"19:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 12.0700.S1KS" },
  { id:"91043", date:"2026-12-23", start:"07:00", end:"19:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 12.W.S1KS" },
  { id:"91043", date:"2026-12-28", start:"06:00", end:"16:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 10.0600.S1KS" },
  { id:"91043", date:"2026-12-29", start:"06:00", end:"16:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 10.0600.S1KS" },
  { id:"91043", date:"2026-12-30", start:"07:00", end:"19:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 12.0700.S1KS" },
  { id:"91043", date:"2026-12-31", start:"07:00", end:"19:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 12.W.S1KS" },
  { id:"91043", date:"2027-01-05", start:"10:00", end:"20:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 10.1000.S1KS" },
  { id:"91043", date:"2027-01-09", start:"06:00", end:"18:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 12.0600.S1KS" },
  { id:"91043", date:"2027-01-10", start:"07:00", end:"19:00", unit:"", vehicle:"", role:"", location:"", status:"confirmed", name:"RD-S1-Süd (Gruppe 4) - 12.0700.S1KS" }
];

const table=document.getElementById("servicesTable");
const emptyState=document.getElementById("emptyState");
const calendarView=document.getElementById("calendarView");
const detailPanel=document.getElementById("detailPanel");
const overlay=document.getElementById("overlay");

function formatDate(dateString){const date=new Date(`${dateString}T12:00:00`);return date.toLocaleDateString("de-DE",{weekday:"short",day:"2-digit",month:"2-digit",year:"numeric"});}
function hours(start,end){const [sh,sm]=start.split(":").map(Number);const [eh,em]=end.split(":").map(Number);return (eh*60+em-sh*60-sm)/60;}
function getFiltered(){
  const from=document.getElementById("fromDate").value,to=document.getElementById("toDate").value;
  const number=document.getElementById("serviceNumber").value.trim(),unit=document.getElementById("unitFilter").value;
  return services.filter(s=>(!from||s.date>=from)&&(!to||s.date<=to)&&(!number||s.id.includes(number))&&(!unit||s.unit===unit));
}
function render(){
  const filtered=getFiltered();
  table.innerHTML=filtered.map(s=>{
    const key=`${s.id}-${s.date}`;
    const team=s.team||[];
    const teamHtml=team.length?team.map(p=>`<div class="team-person"><div class="mini-avatar">${p.name.split(",").map(v=>v.trim()[0]).join("").slice(0,2)}</div><div><strong>${p.name}</strong><span>${p.role}${p.number?` · ${p.number}`:""}</span></div></div>`).join(""):"<div class=\"team-person\"><div><strong>Keine Besetzung geladen</strong><span>Im MPO aktualisieren</span></div></div>";
    return `<tr data-id="${s.id}"><td><div class="service-main"><strong>${s.id}</strong><span>${formatDate(s.date)}</span></div></td><td><div class="time-main"><strong>${s.start} – ${s.end}</strong><span>${hours(s.start,s.end).toFixed(1).replace(".",",")} Stunden</span></div></td><td><div class="service-main"><strong>${s.unit||"Einheit"}</strong><span>${s.vehicle||s.name}</span></div></td><td class="function-cell"><button class="function-button" type="button" data-team-key="${key}" aria-expanded="false"><span>${s.role||"Funktion"}</span><span class="chevron">⌄</span></button><div class="team-popover" id="team-${key}">${teamHtml}</div></td><td><span class="status ${s.status}"><span class="status-dot"></span>${s.status==="confirmed"?"Bestätigt":"Offen"}</span></td></tr>`;
  }).join("");
  emptyState.hidden=filtered.length!==0;
  document.querySelector(".table-wrap").hidden=filtered.length===0;
  const total=filtered.reduce((sum,s)=>sum+hours(s.start,s.end),0);
  document.getElementById("hoursCount").textContent=total.toFixed(2).replace(".",",");
  document.getElementById("serviceCount").textContent=String(filtered.length);
  document.getElementById("utilization").textContent=filtered.length?"100,00 %":"0,00 %";
  renderCalendar(filtered);
}
function renderCalendar(filtered){
  const start=new Date("2026-12-14T12:00:00"),cells=[];
  for(let i=0;i<35;i++){
    const date=new Date(start);date.setDate(start.getDate()+i);
    const key=date.toISOString().slice(0,10);
    const day=filtered.filter(s=>s.date===key);
    cells.push(`<div class="calendar-day"><strong>${date.toLocaleDateString("de-DE",{day:"2-digit",month:"2-digit"})}</strong>${day.map(s=>`<div class="calendar-event" data-id="${s.id}">${s.start}<br>${s.unit} · ${s.role}</div>`).join("")}</div>`);
  }
  calendarView.innerHTML=cells.join("");
}
function openDetails(id){
  const s=services.find(item=>item.id===id);if(!s)return;
  document.getElementById("detailTitle").textContent=`Dienst ${s.id}`;
  detailPanel.classList.add("open");overlay.classList.add("open");
}
function closeDetails(){detailPanel.classList.remove("open");overlay.classList.remove("open");}
["fromDate","toDate","serviceNumber","unitFilter"].forEach(id=>document.getElementById(id).addEventListener(id==="serviceNumber"?"input":"change",render));
document.getElementById("clearFilters").addEventListener("click",()=>{document.getElementById("fromDate").value="";document.getElementById("toDate").value="";document.getElementById("serviceNumber").value="";document.getElementById("unitFilter").value="";render();});
document.getElementById("todayButton").addEventListener("click",()=>{document.getElementById("fromDate").value="2026-12-14";document.getElementById("toDate").value="2027-01-10";render();showToast("Aktuelle Woche geladen");});
table.addEventListener("click",e=>{
  const functionButton=e.target.closest(".function-button");
  if(functionButton){
    e.stopPropagation();
    const popover=document.getElementById(`team-${functionButton.dataset.teamKey}`);
    const opening=!popover.classList.contains("open");
    document.querySelectorAll(".team-popover.open").forEach(p=>p.classList.remove("open"));
    document.querySelectorAll(".function-button.open").forEach(b=>{b.classList.remove("open");b.setAttribute("aria-expanded","false");});
    if(opening){popover.classList.add("open");functionButton.classList.add("open");functionButton.setAttribute("aria-expanded","true");}
    return;
  }
  const row=e.target.closest("tr");if(row)openDetails(row.dataset.id);
});
calendarView.addEventListener("click",e=>{const item=e.target.closest("[data-id]");if(item)openDetails(item.dataset.id);});
document.querySelectorAll(".view-toggle button").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll(".view-toggle button").forEach(i=>i.classList.remove("active"));button.classList.add("active");const calendar=button.dataset.view==="calendar";calendarView.hidden=!calendar;document.querySelector(".table-wrap").hidden=calendar;}));
document.getElementById("closeDetail").addEventListener("click",closeDetails);overlay.addEventListener("click",closeDetails);
document.getElementById("menuButton").addEventListener("click",()=>{document.getElementById("sidebar").classList.toggle("open");overlay.classList.toggle("open");});
function showToast(message){const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),2200);}
function updateLiveStatus(){document.getElementById("lastUpdate").textContent=new Date().toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit"});showToast("Dienste automatisch aktualisiert");}

window.addEventListener("message",(event)=>{
  if(event.origin!=="https://portal.wrk.at"||event.data?.type!=="mpo-shifts")return;
  const live=event.data.services;
  if(!Array.isArray(live))return;
  const existingTeams=new Map(services.filter(s=>s.team?.length).map(s=>[s.date,s.team]));
  services=live.map(s=>{
    const start=new Date(s.startTime),end=new Date(s.endTime);
    const unit=s.normUnitsOfEvent?.[0]?.baseNormUnit?.name||s.normUnitsOfEvent?.[0]?.name||"";
    const assignment=s.normUnitsOfEvent?.[0]?.shiftAssignment;
    const location=s.normUnitsOfEvent?.[0]?.workLocation?.name||assignment?.shiftId&&"WRK";
    return {
      id:String(s.employmentNumber||s.id),
      date:start.toISOString().slice(0,10),
      start:start.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit",hour12:false}),
      end:end.toLocaleTimeString("de-DE",{hour:"2-digit",minute:"2-digit",hour12:false}),
      unit,
      vehicle:unit?`${unit} - Einsatzfahrzeug`:"",
      role:s.normUnitsOfEvent?.[0]?.name||"",
      location:location||"",
      status:s.manuallyModified?"pending":"confirmed",
      name:s.info||"",
      team:existingTeams.get(start.toISOString().slice(0,10))||(s.normUnitsOfEvent||[]).map(n=>{
        const employee=n.shiftAssignment?.employment?.employee;
        return {
          name:employee?`${employee.lastName}, ${employee.firstName}`:"",
          role:n.name||n.baseNormUnit?.name||"",
          number:n.shiftAssignment?.employment?.employmentNumber?String(n.shiftAssignment.employment.employmentNumber):""
        };
      }).filter(p=>p.name)
    };
  });
  document.getElementById("fromDate").value=services[0]?.date||document.getElementById("fromDate").value;
  document.getElementById("toDate").value=services.at(-1)?.date||document.getElementById("toDate").value;
  try { localStorage.setItem("mpo-services", JSON.stringify(live)); } catch (_) {}
  render();
  updateLiveStatus();
});

try {
  const cached=JSON.parse(localStorage.getItem("mpo-services"));
  if(Array.isArray(cached)&&cached.length){
    window.dispatchEvent(new MessageEvent("message",{origin:"https://portal.wrk.at",data:{type:"mpo-shifts",services:cached}}));
  }
} catch (_) {}

render();setInterval(updateLiveStatus,60000);

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

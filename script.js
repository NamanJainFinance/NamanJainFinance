document.getElementById("year").textContent = new Date().getFullYear();
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false");
  }));
}

const inr = value => new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:0}).format(value);
const parseNumeric = value => Number(String(value ?? "").replace(/,/g,""));
const val = id => parseNumeric(document.getElementById(id)?.value);
const formatIndianInput = value => {
  const raw=String(value).replace(/,/g,"").replace(/[^0-9.]/g,"");
  if(!raw) return "";
  const parts=raw.split(".");
  const whole=parts.shift();
  const grouped=whole ? Number(whole).toLocaleString("en-IN",{maximumFractionDigits:0}) : "";
  return parts.length ? grouped+"."+parts.join("") : grouped;
};
document.querySelectorAll("#sip-monthly,#cagr-start,#cagr-end,#emi-principal").forEach(input=>{
  input.type="text";input.inputMode="decimal";
  input.value=formatIndianInput(input.value);
  input.addEventListener("input",()=>{const formatted=formatIndianInput(input.value);input.value=formatted;});
});
const showError = (id, message) => { const el=document.getElementById(id); if(el) el.textContent=message; };

const openCalculatorResults = (type, values) => {
  const params = new URLSearchParams({type, ...Object.fromEntries(Object.entries(values).map(([key,value]) => [key,String(value)]))});
  window.location.href = `calculator-results.html?${params.toString()}`;
};

document.getElementById("sip-calculate")?.addEventListener("click", () => {
  const p=val("sip-monthly"), annual=val("sip-rate"), years=val("sip-years");
  if (!(p>0) || !(annual>=0) || !(years>0) || ![p,annual,years].every(Number.isFinite)) return showError("sip-result","Please enter valid positive amounts and a valid rate/period.");
  openCalculatorResults("sip",{monthly:p,rate:annual,years});
});
document.getElementById("cagr-calculate")?.addEventListener("click", () => {
  const start=val("cagr-start"), end=val("cagr-end"), years=val("cagr-years");
  if (!(start>0) || !(end>0) || !(years>0) || ![start,end,years].every(Number.isFinite)) return showError("cagr-result","Enter positive beginning and ending values and a positive period.");
  openCalculatorResults("cagr",{start,end,years});
});
document.getElementById("emi-calculate")?.addEventListener("click", () => {
  const principal=val("emi-principal"), annual=val("emi-rate"), years=val("emi-years");
  if (!(principal>0) || !(annual>=0) || !(years>0) || ![principal,annual,years].every(Number.isFinite)) return showError("emi-result","Please enter a positive loan amount and tenure, with a valid interest rate.");
  openCalculatorResults("emi",{principal,rate:annual,years});
});

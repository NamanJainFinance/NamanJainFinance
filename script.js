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
const val = id => Number(document.getElementById(id)?.value);
const showError = (id, message) => { const el=document.getElementById(id); if(el) el.textContent=message; };

document.getElementById("sip-calculate")?.addEventListener("click", () => {
  const p=val("sip-monthly"), annual=val("sip-rate"), years=val("sip-years");
  if (!(p>0) || !(annual>=0) || !(years>0) || ![p,annual,years].every(Number.isFinite)) return showError("sip-result","Please enter valid positive amounts and a valid rate/period.");
  const n=Math.round(years*12), annualRate=annual/100;
  const r=Math.pow(1+annualRate,1/12)-1;
  // Matches Groww's published convention: effective monthly rate and contributions at the beginning of each month.
  const fv = r===0 ? p*n : p*((Math.pow(1+r,n)-1)/r)*(1+r);
  const invested=p*n, gains=fv-invested;
  showError("sip-result",`Estimated corpus: ${inr(fv)} · Invested: ${inr(invested)} · Estimated gain: ${inr(gains)}`);
});
document.getElementById("cagr-calculate")?.addEventListener("click", () => {
  const start=val("cagr-start"), end=val("cagr-end"), years=val("cagr-years");
  if (!(start>0) || !(end>=0) || !(years>0) || ![start,end,years].every(Number.isFinite)) return showError("cagr-result","Enter a beginning value above zero, a non-negative ending value and a positive period.");
  const rate=(Math.pow(end/start,1/years)-1)*100;
  showError("cagr-result",`CAGR: ${rate.toFixed(2)}% per year`);
});
document.getElementById("emi-calculate")?.addEventListener("click", () => {
  const principal=val("emi-principal"), annual=val("emi-rate"), years=val("emi-years");
  if (!(principal>0) || !(annual>=0) || !(years>0) || ![principal,annual,years].every(Number.isFinite)) return showError("emi-result","Please enter a positive loan amount and tenure, with a valid interest rate.");
  const n=Math.round(years*12), r=annual/100/12;
  const emi=r===0?principal/n:principal*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1);
  const total=emi*n;
  showError("emi-result",`Monthly EMI: ${inr(emi)} · Total repayment: ${inr(total)} · Total interest: ${inr(total-principal)}`);
});
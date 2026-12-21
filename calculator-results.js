const params=new URLSearchParams(window.location.search);
const type=params.get("type");
const initial=Object.fromEntries(params.entries());
const money=value=>new Intl.NumberFormat("en-IN",{style:"currency",currency:"INR",maximumFractionDigits:0}).format(value);
const fmt=value=>new Intl.NumberFormat("en-IN",{maximumFractionDigits:2}).format(value);
const set=(id,value)=>{const el=document.getElementById(id);if(el)el.textContent=value;};
const metric=(label,value)=>`<div class="metric"><span>${label}</span><strong>${value}</strong></div>`;
const assumption=(label,value)=>`<div class="assumption-row"><span>${label}</span><strong>${value}</strong></div>`;
const moneyKeys=new Set(["monthly","start","end","principal"]);
const parseNumeric=value=>Number(String(value??"").replace(/,/g,""));
const formatIndianInput=value=>{
 const raw=String(value).replace(/,/g,"").replace(/[^0-9.]/g,"");if(!raw)return "";
 const parts=raw.split("."),whole=parts.shift(),grouped=whole?Number(whole).toLocaleString("en-IN",{maximumFractionDigits:0}):"";
 return parts.length?grouped+"."+parts.join(""):grouped;
};
const field=(key,label,value,step="any",min="0")=>{
 const isMoney=moneyKeys.has(key),shown=isMoney?formatIndianInput(value):value;
 return `<label class="result-field"><span>${label}</span><input type="${isMoney?"text":"number"}" ${isMoney?'inputmode="decimal" class="money-input"':""} name="${key}" value="${shown}" min="${min}" step="${step}" required></label>`;
};
const renderChart=(series,labels)=>{
  const w=760,h=260,left=82,right=18,top=18,bottom=38,plotW=w-left-right,plotH=h-top-bottom;
  const max=Math.max(1,...series.flatMap(s=>s.values))*1.08;
  const x=i=>left+(i/Math.max(1,labels.length-1))*plotW;
  const y=v=>top+plotH-(v/max)*plotH;
  const colors=["#4b8767","#b2c8b8","#7898a2"];
  let grid="";
  for(let i=0;i<=4;i++){const yy=top+(plotH/4)*i;grid+=`<line x1="${left}" y1="${yy}" x2="${w-right}" y2="${yy}" stroke="#e9eee9" stroke-width="1"/><text x="${left-9}" y="${yy+4}" text-anchor="end" font-size="10" fill="#8a968e">${money(max*(1-i/4))}</text>`;}
  const lines=series.map((s,i)=>{const pts=s.values.map((v,j)=>`${x(j)},${y(v)}`).join(" ");return `<polyline points="${pts}" fill="none" stroke="${colors[i]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x(s.values.length-1)}" cy="${y(s.values[s.values.length-1])}" r="4" fill="${colors[i]}"/>`;}).join("");
  const ticks=labels.map((l,i)=>`<text x="${x(i)}" y="${h-10}" text-anchor="middle" font-size="10" fill="#849087">${l}</text>`).join("");
  document.getElementById("results-chart").innerHTML=`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${grid}${lines}${ticks}</svg>`;
  document.getElementById("chart-legend").innerHTML=series.map((s,i)=>`<span class="legend-item"><i class="legend-dot" style="background:${colors[i]}"></i>${s.name}</span>`).join("");
};
const invalid=()=>{document.querySelector(".results-page").innerHTML='<a class="back-link" href="index.html#toolkit">← Back to Finance Toolkit</a><h1>Calculation details unavailable</h1><p class="results-lede">Please return to the Finance Toolkit and enter your values again.</p>';};
document.getElementById("year").textContent=new Date().getFullYear();
const form=document.getElementById("result-inputs");
const inputGrid=document.getElementById("input-grid");
const paramsForType={
 sip:[["monthly","Monthly SIP (₹)",initial.monthly||5000,"1","1"],["rate","Expected annual return (%)",initial.rate??12,"0.1","0"],["years","Investment period (years)",initial.years||10,"1","1"]],
 cagr:[["start","Beginning value (₹)",initial.start||100000,"any","0.01"],["end","Ending value (₹)",initial.end||180000,"any","0.01"],["years","Period (years)",initial.years||5,"any","0.01"]],
 emi:[["principal","Loan amount (₹)",initial.principal||1000000,"1","1"],["rate","Annual interest rate (%)",initial.rate??9,"0.1","0"],["years","Loan tenure (years)",initial.years||5,"1","0.1"]]
};
if(!paramsForType[type])invalid();
else{
 const labels={sip:["FINANCE TOOLKIT / SIP CALCULATOR","Your SIP projection","A long-term illustration of how regular monthly investments may grow."],cagr:["FINANCE TOOLKIT / CAGR CALCULATOR","Your annualised growth","The compounded annual rate that connects your beginning value to your ending value."],emi:["FINANCE TOOLKIT / LOAN & EMI CALCULATOR","Your loan repayment breakdown","A view of the monthly instalment and the total cost of borrowing."]}[type];
 set("result-kicker",labels[0]);set("result-title",labels[1]);set("result-lede",labels[2]);
 inputGrid.innerHTML=paramsForType[type].map(([key,label,value,step,min])=>field(key,label,value,step,min)).join("");
 inputGrid.querySelectorAll(".money-input").forEach(input=>input.addEventListener("input",()=>{input.value=formatIndianInput(input.value);}));
 const calculate=()=>{
  const values=Object.fromEntries(new FormData(form).entries());
  const v=Object.fromEntries(Object.entries(values).map(([k,n])=>[k,parseNumeric(n)]));
  if(Object.values(v).some(n=>!Number.isFinite(n))||Object.values(v).some(n=>n<0)||!v.years||v.years<=0||(type==="sip"&&v.monthly<=0)||(type==="cagr"&&(v.start<=0||v.end<=0))||(type==="emi"&&v.principal<=0)){
   form.reportValidity();return;
  }
  const years=v.years,labels=[],series=[];
  const yearlyPoints=()=>{const count=Math.max(1,Math.ceil(years));return Array.from({length:count+1},(_,i)=>Math.min(i,years));};
  if(type==="sip"){
   const p=v.monthly,rate=v.rate,n=Math.round(years*12),r=Math.pow(1+rate/100,1/12)-1;
   const corpus=r===0?p*n:p*((Math.pow(1+r,n)-1)/r)*(1+r),invested=p*n,gain=corpus-invested;
   set("primary-label","TOTAL CORPUS");set("primary-value",money(corpus));set("primary-subtitle","Projected value at the end of your investment period");
   document.getElementById("result-metrics").innerHTML=metric("TOTAL INVESTED",money(invested))+metric("ESTIMATED RETURNS",money(gain))+metric("MONTHLY SIP",money(p))+metric("ASSUMED ANNUAL RETURN",fmt(rate)+"%");
   set("chart-title","Your corpus over time");
   const ts=yearlyPoints(),investedValues=[],corpusValues=[];
   ts.forEach(t=>{const months=Math.round(t*12);labels.push(t===0?"Start":fmt(t)+"y");investedValues.push(p*months);corpusValues.push(r===0?p*months:p*((Math.pow(1+r,months)-1)/r)*(1+r));});
   series.push({name:"Amount invested",values:investedValues},{name:"Projected corpus",values:corpusValues});
   set("insight-title","Consistency builds the corpus");set("insight-copy",`At your assumed ${fmt(rate)}% annual return, the projected total corpus is ${money(corpus)}. You would contribute ${money(invested)} yourself, with an estimated ${money(gain)} arising from compounding. This is a mathematical illustration, not a promised return; market-linked SIP outcomes can be higher or lower.`);
   document.getElementById("assumptions-list").innerHTML=assumption("Monthly investment",money(p))+assumption("Expected annual return",fmt(rate)+"%")+assumption("Investment period",fmt(years)+" years")+assumption("Contribution timing","Beginning of each month")+assumption("Rate convention","Effective monthly rate");
   set("results-disclaimer","SIP projections are illustrative and assume a constant return. Mutual fund returns are market-linked and not guaranteed.");
  }else if(type==="cagr"){
   const start=v.start,end=v.end,rate=(Math.pow(end/start,1/years)-1)*100;
   set("primary-label","COMPOUND ANNUAL GROWTH RATE");set("primary-value",fmt(rate)+"%");set("primary-subtitle","Annualised growth over the selected period");
   document.getElementById("result-metrics").innerHTML=metric("BEGINNING VALUE",money(start))+metric("ENDING VALUE",money(end))+metric("ABSOLUTE CHANGE",money(end-start))+metric("PERIOD",fmt(years)+" years");
   set("chart-title","Illustrative compound growth path");
   const ts=yearlyPoints(),vals=[];ts.forEach(t=>{labels.push(t===0?"Start":fmt(t)+"y");vals.push(start*Math.pow(1+rate/100,t));});vals[vals.length-1]=end;series.push({name:"Illustrative value",values:vals});
   set("insight-title","What the CAGR means");set("insight-copy",`Your investment grew from ${money(start)} to ${money(end)} over ${fmt(years)} years. That is equivalent to a steady compounded growth rate of ${fmt(rate)}% per year. CAGR smooths the journey: it does not mean the value actually increased by the same percentage every year.`);
   document.getElementById("assumptions-list").innerHTML=assumption("Beginning value",money(start))+assumption("Ending value",money(end))+assumption("Period",fmt(years)+" years")+assumption("Method","Compounded annual growth");
   set("results-disclaimer","CAGR is a historical or assumed annualised measure. It does not show interim volatility or predict future performance.");
  }else{
   const principal=v.principal,rate=v.rate,n=Math.round(years*12),r=rate/1200,emi=r===0?principal/n:principal*r*Math.pow(1+r,n)/(Math.pow(1+r,n)-1),total=emi*n,interest=total-principal;
   set("primary-label","MONTHLY EMI");set("primary-value",money(emi));set("primary-subtitle","Equal monthly repayment over the selected tenure");
   document.getElementById("result-metrics").innerHTML=metric("LOAN PRINCIPAL",money(principal))+metric("TOTAL REPAYMENT",money(total))+metric("TOTAL INTEREST",money(interest))+metric("NUMBER OF EMIs",fmt(n));
   set("chart-title","Outstanding loan balance over time");
   const ts=yearlyPoints(),balances=[];ts.forEach(t=>{const months=Math.round(t*12),bal=r===0?Math.max(0,principal-emi*months):Math.max(0,principal*Math.pow(1+r,months)-emi*(Math.pow(1+r,months)-1)/r);labels.push(t===0?"Start":fmt(t)+"y");balances.push(bal);});balances[balances.length-1]=0;series.push({name:"Outstanding balance",values:balances});
   set("insight-title","How much does borrowing cost?");set("insight-copy",`At a fixed ${fmt(rate)}% annual interest rate, your estimated EMI is ${money(emi)}. Across ${n} monthly payments, you would repay ${money(total)}, including ${money(interest)} in interest. Actual lender quotations may differ due to fees, rate changes, rounding and loan-specific terms.`);
   document.getElementById("assumptions-list").innerHTML=assumption("Loan amount",money(principal))+assumption("Annual interest rate",fmt(rate)+"%")+assumption("Tenure",fmt(years)+" years")+assumption("Interest method","Monthly reducing balance")+assumption("Repayment frequency","Monthly");
   set("results-disclaimer","This estimate assumes a fixed rate and equal monthly repayments. It excludes processing fees, insurance, taxes and lender-specific charges.");
  }
  renderChart(series,labels);
  const next=new URLSearchParams({type,...Object.fromEntries(Object.entries(v).map(([k,n])=>[k,String(n)]))});
  history.replaceState(null,"",`calculator-results.html?${next.toString()}`);
 };
 form.addEventListener("submit",event=>{event.preventDefault();calculate();});
 calculate();
}

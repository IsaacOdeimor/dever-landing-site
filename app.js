(() => {
  const Q = [
    {q:"Should I invest $25,000 now, or wait for a market pullback?",l:"Analyzed 12 market signals",
     a:"Timing a pullback rarely beats time in the market. Investing 40% today and dollar-cost averaging the remaining 60% over 3–6 months lowers regret risk while keeping you exposed to long-term growth.",
     p:40,f1:"40% invest today",f2:"60% DCA over 3–6 mo",c:["Live market data","Schedule transfers"]},
    {q:"Can I afford a $60,000 car next year without touching my emergency fund?",l:"Reviewed 14 months of cash flow",
     a:"Your surplus averages $2,350 a month after bills and savings. Setting aside $1,700 builds a $20,000 down payment in 12 months while your 6-month emergency fund stays intact. Financing the rest fits your budget.",
     p:33,f1:"$20k down payment",f2:"$40k financed over 4 yrs",c:["Linked accounts","Auto loan rates"]},
    {q:"How much should I put into my 401(k) to retire at 60?",l:"Projected 3 retirement scenarios",
     a:"At your current income, contributing 14% captures the full employer match and puts you on track for roughly $1.9M by 60. Raising it 1% each year closes the remaining gap with barely noticeable take-home change.",
     p:70,f1:"14% you contribute",f2:"6% employer match",c:["Payroll details","Retirement model"]}
  ];
  const $ = id => document.getElementById(id);
  const q=$("q"),a=$("a"),qt=$("qtext"),caret=document.querySelector(".caret"),card=a.querySelector(".card");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sleep = ms => new Promise(r => setTimeout(r, reduce ? Math.min(ms,50) : ms));
  let run = 0;
  const reset = () => {
    [q,a].forEach(e => e.classList.remove("in","out"));
    qt.textContent=""; caret.classList.remove("off"); card.classList.remove("done");
    $("label").textContent="Analyzing…"; $("atext").textContent="";
    ["atext","alloc"].forEach(i=>$(i).classList.remove("on")); document.querySelector(".chips").classList.remove("on");
    $("fill").style.width="0";
  };
  async function play(d, my) {
    const live = () => my === run;
    reset(); await sleep(400); if(!live()) return;
    q.classList.add("in");
    for (const ch of d.q) { qt.textContent += ch; await sleep(reduce?0:28 + Math.random()*22); if(!live()) return; }
    caret.classList.add("off"); await sleep(500);
    $("f1").textContent=d.f1; $("f2").textContent=d.f2; $("c1").textContent=d.c[0]; $("c2").textContent=d.c[1];
    a.classList.add("in"); await sleep(1500); if(!live()) return;
    card.classList.add("done"); $("label").textContent=d.l;
    $("atext").textContent=d.a; $("atext").classList.add("on"); await sleep(700);
    $("alloc").classList.add("on"); requestAnimationFrame(()=>requestAnimationFrame(()=>$("fill").style.width=d.p+"%"));
    await sleep(500); document.querySelector(".chips").classList.add("on");
    await sleep(5200); if(!live()) return;
    q.classList.add("out"); a.classList.add("out"); await sleep(700);
  }
  (async () => {
    let i = 0;
    for (;;) { const my = ++run; await play(Q[i++ % Q.length], my); }
  })();
})();

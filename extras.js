(function(){
/* ---------- styles ---------- */
var st=document.createElement("style");
st.textContent=':root{--edu:#5d7c3f}:root[data-theme="dark"]{--edu:#9dbb7d}.book[data-s="edu"]{--c:var(--edu)}'+
'.card{background:var(--surface);border:1px solid var(--line);border-radius:6px;padding:1rem 1.1rem}'+
'.card h3{font:700 1.1rem var(--serif);margin:0 0 .5rem}.card p{margin:.3rem 0}'+
'.card label{display:block;font-size:.92rem;color:var(--muted);margin:.6rem 0 .2rem}'+
'.card select,.card input{width:100%;padding:.55rem .7rem;font:inherit;color:var(--ink);background:var(--bg);border:1px solid var(--line);border-radius:6px}'+
'.out{margin:.9rem 0 0!important;padding:.7rem .9rem;border-left:5px solid var(--accent);background:var(--bg);border-radius:4px;font-size:.96rem}'+
'.small{color:var(--muted);font-size:.9rem}.card a{font-weight:600}';
document.head.appendChild(st);

/* ---------- new guides and terms ---------- */
SHELVES.edu="Education and development";CODE.edu="ED";
function g(s,l,t,d,p){R.push({s:s,l:l,t:t,d:d,p:p})}
g("quant",1,"t-tests explained","Comparing two means.",["One-sample compares a mean with a known value; independent-samples compares two separate groups; paired compares the same people twice (before and after).","Degrees of freedom: n minus 1 (one-sample, paired) or n1 + n2 minus 2 (independent groups with equal variances).","Assumptions: independent observations and roughly normal data (or about 30 or more per group). Use Welch's t-test if group variances differ.","Report t, df, p and an effect size, for example t(48) = 2.35, p = .023, d = 0.66."]);
g("quant",1,"z-tests explained","When the population spread is known.",["Use a z-test when the population standard deviation is known, or for large samples and proportions.","z = (sample mean minus population mean) divided by (standard deviation / square root of n).","For a two-tailed test at α = .05, reject the null hypothesis if |z| is greater than 1.96.","Most student projects use t-tests instead, because the population standard deviation is rarely known."]);
g("quant",1,"Critical values and rejection regions","The cut-off your test statistic must pass.",["A critical value marks the edge of the rejection region. If your statistic is beyond it, reject the null hypothesis.","It depends on α, on one or two tails, and (for t, F and chi-square) on degrees of freedom.","Common two-tailed z cut-offs: 1.645 (α = .10), 1.96 (α = .05), 2.576 (α = .01).","The critical value method and the p-value method give the same decision. Try both in the calculators below."]);
g("quant",2,"Simple and multiple regression","Predicting a numeric outcome.",["Simple regression has one predictor; multiple regression has several.","Each coefficient (b) is the expected change in the outcome for a one-unit rise in that predictor, holding the others constant. R² is the share of variance explained.","Check assumptions: linear relationship, independent errors, equal spread of residuals, roughly normal residuals, and predictors that are not too closely related (VIF).","Report b, standard error, p and R². Observational data cannot prove cause. Use logistic regression for yes/no outcomes."]);
g("quant",2,"ANOVA","Comparing three or more group means.",["ANOVA avoids running many t-tests, which would inflate your chance of a false positive.","One-way ANOVA has one factor (for example, three teaching methods). Factorial ANOVA has two or more factors and can show interactions.","A significant F only says that some groups differ. Follow up with post hoc tests such as Tukey to see which.","Assumptions: independent observations, roughly normal data, similar variances. Kruskal-Wallis is a non-parametric alternative. Report F(df1, df2), p and an effect size such as η²."]);
g("quant",2,"Questionnaire validation","Showing your instrument is sound.",["Content validity: ask 3 to 5 experts to rate whether each item is relevant and clear.","Pilot with people like your real sample, then reword unclear items.","Reliability: calculate Cronbach's alpha for each multi-item scale; about .70 or higher is a common rule of thumb.","Construct validity: use factor analysis if you have enough respondents.","If you adapt an existing scale, credit the authors and translate carefully (translate, then back-translate)."]);
g("qual",2,"Grounded theory","Building theory from data.",["The aim is to develop a theory grounded in your data, not to test an existing one.","Collect and analyse data in rounds. Each round tells you who or what to study next (theoretical sampling).","Coding moves from open codes to linked categories to a core category. Compare constantly and write memos.","Name your tradition (Glaser and Strauss, Corbin, or Charmaz) and explain why. Expect it to take longer than thematic analysis."]);
g("qual",2,"Case study design","Studying one case in depth.",["A case is a bounded unit in its real context: a school, a programme, a community or a policy.","Choose a single case or multiple cases, and say why each was selected.","Use several sources: interviews, documents, observation and records.","Aim for analytic generalisation (ideas that may apply elsewhere), not statistical generalisation."]);
g("write",2,"Writing a methodology chapter","Explain and justify every choice.",["Restate your aim and questions, then briefly state your paradigm (for example positivist, interpretivist or pragmatic).","Describe design, setting, participants and sampling, instruments, procedure and analysis.","Justify each choice by linking it to your questions and citing method sources.","Cover validity and reliability (or trustworthiness), ethics and limitations. Use past tense in a thesis and future tense in a proposal."]);
g("edu",1,"Evaluating an education programme","Did it work, and why?",["Start with a theory of change: inputs, activities, outputs, outcomes, impact.","Choose an indicator for each level and take baseline measures before the programme starts.","Compare with a similar group where possible, or compare before and after.","Combine test scores with teacher and learner voices, and plan for dropout over time."]);
g("edu",1,"Researching in development settings","Working fairly with communities.",["Involve the community early and share findings back with them.","Think about positionality: your language, gender, status and role, and how they affect trust and answers.","Pilot instruments locally and translate with care.","Oral consent may fit better than a written form. Take extra care with children and other vulnerable groups, and get local permission."]);
g("edu",2,"Classroom action research","Improving your own teaching.",["Follow the cycle: plan, act, observe, reflect, then repeat.","Pick one small change and decide in advance how you will know it worked.","Use simple data: short quizzes, observation notes, learner journals.","Be open about being both teacher and researcher. Learners' participation must be voluntary and must not affect their grades."]);
g("edu",2,"Using education and development data","Finding and reading existing datasets.",["Sources include national education data, household surveys, international assessments and agencies such as the World Bank, UNESCO and UNICEF (see Links below).","Check definitions, year, coverage and the technical notes before using any figure.","Note limits: missing data, different definitions between countries, small subgroups.","Cite the exact dataset and release version."]);
G.push(["p-value","The probability of results at least as extreme as yours if the null hypothesis were true."],["t-test","A test that compares means when the population standard deviation is unknown."],["z-test","A test that uses the normal distribution, for known standard deviation, large samples or proportions."],["Critical value","The cut-off a test statistic must pass for you to reject the null hypothesis."],["Degrees of freedom","The number of values free to vary; it sets the shape of t, F and chi-square distributions."],["Type I error","Rejecting a true null hypothesis (a false alarm). Its risk is α."],["Type II error","Missing a real effect. Power is 1 minus this risk."],["Effect size","How large a difference or relationship is, such as Cohen's d."],["Confidence interval","A range of plausible values for a population figure."],["Cronbach's alpha","A reliability estimate of how consistently the items in a scale measure one concept."],["Theory of change","A map of how activities are expected to lead to outcomes."],["Positionality","Your position relative to participants and how it may shape your research."]);

/* ---------- maths ---------- */
function lg(x){var c=[76.18009172947146,-86.50532032941677,24.01409824083091,-1.231739572450155,.1208650973866179e-2,-.5395239384953e-5],y=x,t=x+5.5,s=1.000000000190015,j;t-=(x+.5)*Math.log(t);for(j=0;j<6;j++)s+=c[j]/++y;return -t+Math.log(2.5066282746310005*s/x)}
function cf(x,a,b){var qab=a+b,qap=a+1,qam=a-1,c=1,d=1-qab*x/qap,h,m,m2,aa,del;
 if(Math.abs(d)<1e-30)d=1e-30;d=1/d;h=d;
 for(m=1;m<=300;m++){m2=2*m;
  aa=m*(b-m)*x/((qam+m2)*(a+m2));d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;d=1/d;h*=d*c;
  aa=-(a+m)*(qab+m)*x/((a+m2)*(qap+m2));d=1+aa*d;if(Math.abs(d)<1e-30)d=1e-30;c=1+aa/c;if(Math.abs(c)<1e-30)c=1e-30;d=1/d;del=d*c;h*=del;
  if(Math.abs(del-1)<3e-12)break}
 return h}
function bi(x,a,b){if(x<=0)return 0;if(x>=1)return 1;
 var bt=Math.exp(lg(a+b)-lg(a)-lg(b)+a*Math.log(x)+b*Math.log(1-x));
 return x<(a+1)/(a+b+2)?bt*cf(x,a,b)/a:1-bt*cf(1-x,b,a)/b}
function erfc(x){var t=1/(1+.3275911*x);return t*(.254829592+t*(-.284496736+t*(1.421413741+t*(-1.453152027+t*1.061405429))))*Math.exp(-x*x)}
function p2(d,x,df){x=Math.abs(x);return d==="z"?erfc(x/Math.SQRT2):bi(df/(df+x*x),df/2,.5)}

/* ---------- page sections ---------- */
function sel(id,label,o){return'<label for="'+id+'">'+label+'</label><select id="'+id+'">'+o.map(function(x){return'<option value="'+x[0]+'">'+x[1]+'</option>'}).join("")+'</select>'}
function num(id,label,v){return'<label for="'+id+'">'+label+'</label><input id="'+id+'" type="number" step="any" value="'+v+'">'}
function out(id){return'<p class="out" id="'+id+'" aria-live="polite"></p>'}
var DIST=[["t","t-test"],["z","z-test"]],TAIL=[["2","Two-tailed"],["1","One-tailed"]];

var SW=[["SPSS","Menu-driven statistics, often licensed by universities.","Paste the syntax of each step so you keep a record of your analysis.","https://www.ibm.com/products/spss-statistics"],
["R and RStudio","Free, powerful statistics and graphs.","Steeper to learn. Start with a short beginner course and one small dataset.","https://www.r-project.org"],
["jamovi","Free, point-and-click statistics with a spreadsheet view.","A good first choice if your university does not provide SPSS.","https://www.jamovi.org"],
["JASP","Free, point-and-click, with APA-style tables.","Handy for t-tests, ANOVA and regression when you are learning.","https://jasp-stats.org"],
["Excel","Data entry, cleaning and simple charts.","Use one row per participant and one column per variable. Keep an untouched copy of the raw data.","https://www.microsoft.com/microsoft-365/excel"],
["KoboToolbox","Free survey and field data collection that works offline.","Widely used in development and humanitarian research.","https://www.kobotoolbox.org"],
["NVivo","Coding and organising interviews and documents.","Licensed software. Start with one interview and build your codebook gradually.","https://lumivero.com/products/nvivo/"],
["Taguette","Free, open-source tagging of qualitative text.","Simple option if you cannot get NVivo.","https://www.taguette.org"],
["Zotero","Free reference manager.","Install the browser connector and save sources from day one.","https://www.zotero.org"]];
var LK=[["Google Scholar","Broad search across scholarly articles, with citation counts.","https://scholar.google.com"],
["ERIC","Education research database from the US Institute of Education Sciences.","https://eric.ed.gov"],
["DOAJ","Directory of open access journals you can read for free.","https://doaj.org"],
["CORE","Millions of open access research papers.","https://core.ac.uk"],
["Semantic Scholar","Search with summaries and related papers.","https://www.semanticscholar.org"],
["SSRN","Early versions (preprints) of papers in social sciences.","https://www.ssrn.com"],
["Research4Life","Free or low-cost journal access for institutions in eligible countries.","https://www.research4life.org"],
["JSTOR","Archive of journals and books. Usually accessed through your library.","https://www.jstor.org"],
["SAGE Journals","Large collection in education, social science and research methods.","https://journals.sagepub.com"],
["Taylor & Francis Online","Journals in education, development and social science.","https://www.tandfonline.com"],
["Wiley Online Library","Journals and books across many fields.","https://onlinelibrary.wiley.com"],
["ScienceDirect","Elsevier journals and book chapters.","https://www.sciencedirect.com"],
["World Bank Open Data","Development indicators and datasets.","https://data.worldbank.org"],
["UNESCO Institute for Statistics","Education statistics by country.","https://uis.unesco.org"],
["UNICEF Data","Data on children, education and wellbeing.","https://data.unicef.org"]];
function cards(a,hasNote){return a.map(function(x){var u=hasNote?x[3]:x[2];
 return'<div class="card"><h3>'+x[0]+'</h3><p>'+x[1]+'</p>'+(hasNote?'<p class="small">'+x[2]+'</p>':'')+'<p><a href="'+u+'" target="_blank" rel="noopener noreferrer">Visit site (opens in a new tab)</a></p></div>'}).join("")}

var html=
'<section id="helper"><div class="wrap"><h2>Which approach suits me?</h2><p class="lead">Answer three questions for a starting suggestion. Your supervisor has the final say.</p><div class="card" style="max-width:36rem">'+
sel("q1","What does your research question ask?",[["q","Measure, compare or relate numbers"],["l","Understand experiences and meanings"],["m","Explain numbers with stories, or explore first and then test"]])+
sel("q2","How many participants can you realistically reach?",[["s","Fewer than 30"],["m","30 to 100"],["b","More than 100"]])+
sel("q3","If you use numbers, what will you do with them?",[["c2","Compare two groups"],["c3","Compare three or more groups"],["r","Look at relationships or predict an outcome"],["k","Compare categories (yes/no, type)"]])+
out("dho")+'</div></div></section>'+
'<section id="calc"><div class="wrap"><h2>Calculators</h2><p class="lead">Quick estimates for learning and planning. For your final analysis, confirm results in statistical software.</p><div class="grid" id="calcs">'+
'<div class="card"><h3>P-value from a test statistic</h3>'+sel("c_pd","Test",DIST)+num("c_ps","Test statistic (t or z)","2.1")+num("c_pf","Degrees of freedom (t-test only)","30")+sel("c_pt","Tails",TAIL)+num("c_pa","Significance level (α)","0.05")+out("c_po")+'</div>'+
'<div class="card"><h3>Critical value</h3>'+sel("c_kd","Test",DIST)+num("c_ka","Significance level (α)","0.05")+sel("c_kt","Tails",TAIL)+num("c_kf","Degrees of freedom (t-test only)","30")+out("c_ko")+'</div>'+
'<div class="card"><h3>Sample size for a survey</h3>'+sel("c_sc","Confidence level",[["95","95%"],["90","90%"],["99","99%"]])+num("c_se","Margin of error (%)","5")+num("c_sn","Population size (leave blank if unknown)","")+num("c_sp","Expected proportion (%). Use 50 if unsure","50")+out("c_so")+'</div>'+
'<div class="card"><h3>Sample size to compare two groups</h3>'+num("c_ed","Expected effect size (Cohen's d: 0.2 small, 0.5 medium, 0.8 large)","0.5")+sel("c_ea","Significance level (α)",[["0.05","0.05"],["0.01","0.01"]])+sel("c_ep","Power",[["80","80%"],["90","90%"],["95","95%"]])+out("c_eo")+'</div>'+
'</div></div></section>'+
'<section id="software"><div class="wrap"><h2>Software help</h2><p class="lead">Free options are listed beside the paid ones. Ask your library which licences your university already provides.</p><div class="grid">'+cards(SW,true)+'</div></div></section>'+
'<section id="links"><div class="wrap"><h2>Journals, databases and data</h2><p class="lead">Start with your university library for full-text access, then try these.</p><div class="grid">'+cards(LK,false)+'</div></div></section>';
$("checklist").insertAdjacentHTML("beforebegin",html);

/* ---------- behaviour ---------- */
function v(id){return parseFloat($(id).value)}
function helper(){
 var a=$("q1").value,s=$("q2").value,t=$("q3").value,o;
 var test={c2:"an independent or paired t-test",c3:"one-way ANOVA with post hoc tests",r:"correlation or regression",k:"a chi-square test"}[t];
 if(a==="q")o="Suggestion: a quantitative approach, using a survey or an experiment. "+{s:"With fewer than 30 people, tests have little power. Consider a descriptive study, non-parametric tests, or adding interviews.",m:"This is enough for simple comparisons and correlations if the effect is not tiny. Check power with the sample size calculators.",b:"This is a good size for regression, ANOVA and factor analysis."}[s]+" Likely analysis: "+test+".";
 else if(a==="l")o="Suggestion: a qualitative approach, using semi-structured interviews or a case study, analysed with thematic analysis (or grounded theory if you want to build a theory). "+{s:"This size fits well. Roughly 8 to 20 interviews is common; stop when new interviews add little (saturation).",m:"This is more than most qualitative projects need. Sample on purpose, or use open-ended questionnaire items.",b:"This is too many for interviews. Use a survey with open questions, or interview a purposive subsample."}[s];
 else o="Suggestion: mixed methods, with an explanatory sequential design (a survey first, then interviews to explain the results). "+{s:"This is hard with fewer than 30 people. Consider a mainly qualitative design with simple counts.",m:"This is possible: a survey of 30 to 100 people, then about 5 to 10 interviews.",b:"This is comfortable: a survey, then about 8 to 15 interviews."}[s]+" Mixed methods take more time, so check your timeline.";
 $("dho").textContent=o+" Read the matching guides on the shelves above."}
function calc(){
 var x=v("c_ps"),df=v("c_pf"),a=v("c_pa"),d=$("c_pd").value,tl=+$("c_pt").value,o,p,ps;
 if(isNaN(x)||isNaN(a)||(d==="t"&&!(df>0)))o="Enter a test statistic, α"+(d==="t"?" and degrees of freedom":"")+".";
 else{p=p2(d,x,df);if(tl===1)p/=2;ps=p<1e-4?"p < .0001":"p = "+p.toFixed(4);
  o=ps+(tl===1?" (one-tailed; assumes the effect is in the direction you predicted)":"")+". "+(p<a?"This is below α = "+a+", so reject the null hypothesis.":"This is not below α = "+a+", so you do not reject the null hypothesis.")}
 $("c_po").textContent=o;
 var ka=v("c_ka"),kf=v("c_kf"),kd=$("c_kd").value,kt=+$("c_kt").value,lo=0,hi=1e4,m=0,i,tg;
 if(!(ka>0&&ka<1)||(kt===1&&ka>=.5)||(kd==="t"&&!(kf>0)))o="Enter α between 0 and 1"+(kt===1?" (below .5 for one tail)":"")+(kd==="t"?" and degrees of freedom":"")+".";
 else{tg=kt===2?ka:2*ka;for(i=0;i<200;i++){m=(lo+hi)/2;if(p2(kd,m,kf)>tg)lo=m;else hi=m}
  o="Critical value = "+(kt===2?"±":"")+m.toFixed(3)+(kt===1?" (use the sign that matches your predicted direction)":"")+". Reject the null hypothesis if your statistic is beyond this."}
 $("c_ko").textContent=o;
 var z={90:1.645,95:1.96,99:2.576}[$("c_sc").value],e=v("c_se")/100,N=v("c_sn"),pr=v("c_sp")/100,n0,n;
 if(!(e>0&&e<1)||!(pr>0&&pr<1))o="Enter a margin of error and an expected proportion between 0 and 100.";
 else{n0=z*z*pr*(1-pr)/(e*e);n=N>0?n0/(1+(n0-1)/N):n0;
  o="You need about "+Math.ceil(n)+" completed responses."+(N>0?"":" Population size not given, so this assumes a very large population.")+" Add 10 to 30% for non-response."}
 $("c_so").textContent=o;
 var dd=v("c_ed"),za={"0.05":1.96,"0.01":2.576}[$("c_ea").value],zb={80:.8416,90:1.2816,95:1.645}[$("c_ep").value];
 if(!(dd>0))o="Enter an effect size above 0.";
 else{n=Math.ceil(2*Math.pow((za+zb)/dd,2));o="About "+n+" participants per group ("+2*n+" in total) for an independent t-test. This is an estimate; use software such as G*Power for exact figures, and add extra for dropouts."}
 $("c_eo").textContent=o}
$("helper").addEventListener("change",helper);
$("calc").addEventListener("input",calc);$("calc").addEventListener("change",calc);
helper();calc();chips();render();
})();

(function(global){
"use strict";
var PAGES=[["index.html","Home"],["shelves.html","Shelves"],["roadmap.html","Roadmap"],["glossary.html","Glossary"],
["checklist.html","Checklist"],["helper.html","Decision helper"],["calculators.html","Calculators"],
["software.html","Software"],["journals.html","Journals & data"],["tables.html","Stat tables"]];

function $(id){return document.getElementById(id)}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function qp(name){try{return new URLSearchParams(location.search).get(name)||""}catch(e){return ""}}

function setTheme(t){
  document.documentElement.setAttribute("data-theme",t);
  var b=$("theme");
  if(b){
    b.textContent=t==="dark"?"\u{1F319}":"\u2600\uFE0F";
    b.setAttribute("aria-label",t==="dark"?"Switch to day mode":"Switch to night mode");
    b.setAttribute("title",t==="dark"?"Switch to day mode":"Switch to night mode");
  }
  store("rrr-theme",t);
}
function initTheme(){
  var saved=store("rrr-theme");
  setTheme(saved||(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"));
  var b=$("theme");
  if(b)b.addEventListener("click",function(){
    setTheme(document.documentElement.getAttribute("data-theme")==="dark"?"light":"dark");
  });
}
function renderHeader(current){
  var host=$("site-header");if(!host)return;
  var nav=PAGES.map(function(p){return '<a href="'+p[0]+'"'+(p[0]===current?' aria-current="page"':'')+'>'+p[1]+'</a>'}).join("");
  host.innerHTML='<div class="wrap header-top">'+
      '<a class="brand" href="index.html">The Research Reading Room</a>'+
      '<button id="theme" class="theme-toggle" type="button"></button>'+
    '</div>'+
    '<div class="wrap"><nav class="topnav" aria-label="Sections">'+nav+'</nav></div>';
  initTheme();
}
function renderFooter(){
  var host=$("site-footer");if(!host)return;
  host.innerHTML='<div class="wrap">These guides are starting points. Always follow your university\u2019s rules and your supervisor\u2019s advice, and read the original sources for anything you cite. <a href="index.html">Back to home</a></div>';
}

/* ---------------- content data ---------------- */
var SHELVES={quant:"Quantitative",qual:"Qualitative",mixed:"Mixed methods",write:"Writing and ethics",edu:"Education and development"};
var CODE={quant:"QN",qual:"QL",mixed:"MM",write:"WR",edu:"ED"};
var LEVEL={1:"Start here",2:"Next step"};
var R=[
{s:"quant",l:1,t:"Variables and measurement",d:"What you measure and how, before any statistics.",p:["A variable is anything that changes between people or cases, such as age, score or income.","Levels of measurement: nominal (categories), ordinal (ranked), interval and ratio (numbers). The level decides which tests you can use.","Independent variables are what you think causes change; dependent variables are the outcome.","Check that your measure is reliable (consistent) and valid (measures what you claim)."]},
{s:"quant",l:1,t:"Sampling for beginners",d:"Who you study, and how many.",p:["Population is everyone you care about; sample is the part you can reach.","Probability sampling (random, stratified) lets you generalise. Convenience sampling is easier but limits what you can claim.","Larger samples reduce chance error, but they do not fix a biased sampling method.","Run a power analysis to estimate the sample size you need. Free tools such as G*Power can do this."]},
{s:"quant",l:1,t:"Designing a survey",d:"Questions people can answer honestly and clearly.",p:["Ask one thing per question. Avoid 'and' inside a question.","Avoid leading wording and jargon. Pilot the survey with five or more people.","Use consistent answer scales and label every point.","Put sensitive questions late and always allow 'prefer not to say'."]},
{s:"quant",l:1,t:"t-tests explained",d:"Comparing two means.",p:["One-sample compares a mean with a known value; independent-samples compares two separate groups; paired compares the same people twice (before and after).","Degrees of freedom: n minus 1 (one-sample, paired) or n1 + n2 minus 2 (independent groups with equal variances).","Assumptions: independent observations and roughly normal data (or about 30 or more per group). Use Welch's t-test if group variances differ.","Report t, df, p and an effect size, for example t(48) = 2.35, p = .023, d = 0.66."]},
{s:"quant",l:1,t:"z-tests explained",d:"When the population spread is known.",p:["Use a z-test when the population standard deviation is known, or for large samples and proportions.","z = (sample mean minus population mean) divided by (standard deviation / square root of n).","For a two-tailed test at \u03b1 = .05, reject the null hypothesis if |z| is greater than 1.96.","Most student projects use t-tests instead, because the population standard deviation is rarely known."]},
{s:"quant",l:1,t:"Critical values and rejection regions",d:"The cut-off your test statistic must pass.",p:["A critical value marks the edge of the rejection region. If your statistic is beyond it, reject the null hypothesis.","It depends on \u03b1, on one or two tails, and (for t, F and chi-square) on degrees of freedom.","Common two-tailed z cut-offs: 1.645 (\u03b1 = .10), 1.96 (\u03b1 = .05), 2.576 (\u03b1 = .01).","The critical value method and the p-value method give the same decision. See the calculators and tables pages."]},
{s:"quant",l:2,t:"Descriptive and inferential statistics",d:"Summarising data versus drawing conclusions.",p:["Descriptive: mean, median, standard deviation, frequencies. Report them first.","Inferential: tests that estimate whether a pattern in your sample likely exists in the population.","Pick the test from your question and data type: t-test or ANOVA for group means, correlation or regression for relationships, chi-square for categories.","Check each test's assumptions, for example normality and independence."]},
{s:"quant",l:2,t:"Hypotheses, p-values and effect sizes",d:"What 'significant' does and does not mean.",p:["The null hypothesis says there is no effect. A small p-value means your data would be unusual if that were true.","A p-value does not tell you how big or important an effect is. Report an effect size and a confidence interval too.","Decide your significance level (often .05) before you analyse.","Do not run many tests and report only the significant ones."]},
{s:"quant",l:2,t:"Simple and multiple regression",d:"Predicting a numeric outcome.",p:["Simple regression has one predictor; multiple regression has several.","Each coefficient (b) is the expected change in the outcome for a one-unit rise in that predictor, holding the others constant. R\u00b2 is the share of variance explained.","Check assumptions: linear relationship, independent errors, equal spread of residuals, roughly normal residuals, and predictors that are not too closely related (VIF).","Report b, standard error, p and R\u00b2. Observational data cannot prove cause. Use logistic regression for yes/no outcomes."]},
{s:"quant",l:2,t:"ANOVA",d:"Comparing three or more group means.",p:["ANOVA avoids running many t-tests, which would inflate your chance of a false positive.","One-way ANOVA has one factor (for example, three teaching methods). Factorial ANOVA has two or more factors and can show interactions.","A significant F only says that some groups differ. Follow up with post hoc tests such as Tukey to see which.","Assumptions: independent observations, roughly normal data, similar variances. Report F(df1, df2), p and an effect size such as \u03b7\u00b2."]},
{s:"quant",l:2,t:"Questionnaire validation",d:"Showing your instrument is sound.",p:["Content validity: ask 3 to 5 experts to rate whether each item is relevant and clear.","Pilot with people like your real sample, then reword unclear items.","Reliability: calculate Cronbach's alpha for each multi-item scale; about .70 or higher is a common rule of thumb.","If you adapt an existing scale, credit the authors and translate carefully (translate, then back-translate)."]},
{s:"qual",l:1,t:"What qualitative research is for",d:"Understanding meaning, experience and context.",p:["Use it when your question asks how, why or what it is like.","Common approaches: phenomenology (lived experience), ethnography (cultures), case study, grounded theory, narrative.","Samples are small and chosen on purpose (purposive sampling) for rich information.","Your role as researcher shapes the study, so write about it openly (reflexivity)."]},
{s:"qual",l:1,t:"Interviews and focus groups",d:"Collecting spoken data well.",p:["Structured, semi-structured or unstructured: beginners usually do best with semi-structured.","Write a guide of open questions and prompts such as 'Can you tell me more?'","Record with permission, transcribe carefully and remove names.","Stop when new interviews add little new (saturation), and say how you judged that."]},
{s:"qual",l:2,t:"Thematic analysis step by step",d:"A flexible way to find patterns in text.",p:["Read all your data several times and note first impressions.","Code short segments with labels that describe them.","Group codes into candidate themes and check them against the data.","Name each theme, define it and choose quotes that show it.","Keep a codebook and a reflective journal as your audit trail."]},
{s:"qual",l:2,t:"Trustworthiness in qualitative work",d:"Rigour without numbers.",p:["Credibility: check findings with participants or colleagues (member checking, peer debriefing).","Transferability: describe context so readers can judge fit to their own setting.","Dependability and confirmability: document every decision so others can follow it.","Use more than one source or method where possible (triangulation)."]},
{s:"qual",l:2,t:"Grounded theory",d:"Building theory from data.",p:["The aim is to develop a theory grounded in your data, not to test an existing one.","Collect and analyse data in rounds. Each round tells you who or what to study next (theoretical sampling).","Coding moves from open codes to linked categories to a core category. Compare constantly and write memos.","Name your tradition (Glaser and Strauss, Corbin, or Charmaz) and explain why. Expect it to take longer than thematic analysis."]},
{s:"qual",l:2,t:"Case study design",d:"Studying one case in depth.",p:["A case is a bounded unit in its real context: a school, a programme, a community or a policy.","Choose a single case or multiple cases, and say why each was selected.","Use several sources: interviews, documents, observation and records.","Aim for analytic generalisation (ideas that may apply elsewhere), not statistical generalisation."]},
{s:"mixed",l:1,t:"Choosing a mixed methods design",d:"Combining numbers and words on purpose.",p:["Convergent: collect both together and compare.","Explanatory sequential: numbers first, interviews to explain them.","Exploratory sequential: interviews first, then a survey to test what you found.","Mixing must answer your question better than one method alone. Otherwise keep it simple."]},
{s:"write",l:1,t:"Writing a literature review",d:"Synthesising sources instead of listing them.",p:["Organise by theme or argument, not by author.","For each source ask: what did they claim, how, and how strong is the evidence?","Show where studies agree, disagree and leave gaps.","End by explaining how your study fills a gap."]},
{s:"write",l:1,t:"Writing research questions",d:"Clear, focused and answerable.",p:["Start with a broad topic, then narrow by population, place and time.","Quantitative questions name variables and a relationship. Qualitative questions ask how or what in open terms.","One to three questions is usually enough for a master's project.","Test each one: could I gather data to answer this?"]},
{s:"write",l:1,t:"Structure of a research proposal",d:"What your supervisor expects to see.",p:["Title, background and problem, aim and questions.","Brief literature review and theoretical framework.","Methodology: design, sample, data collection, analysis, ethics.","Timeline, resources and references."]},
{s:"write",l:2,t:"Writing a methodology chapter",d:"Explain and justify every choice.",p:["Restate your aim and questions, then briefly state your paradigm (for example positivist, interpretivist or pragmatic).","Describe design, setting, participants and sampling, instruments, procedure and analysis.","Justify each choice by linking it to your questions and citing method sources.","Cover validity and reliability (or trustworthiness), ethics and limitations."]},
{s:"write",l:2,t:"Research ethics essentials",d:"Protecting participants and your own work.",p:["Informed consent: tell people the purpose, what they will do, risks and their right to withdraw.","Protect privacy: anonymise data and store it securely.","Seek approval from your ethics committee before collecting data.","Avoid plagiarism by citing every idea you did not produce yourself."]},
{s:"write",l:1,t:"Referencing and managing sources",d:"Keep track from day one.",p:["Use a reference manager such as Zotero (free) from the first article you read.","Follow the style your department requires (APA, Harvard, Chicago, etc.).","Save a short note for every source on why it matters.","Cite the original source, not a summary of it, when you can."]},
{s:"edu",l:1,t:"Evaluating an education programme",d:"Did it work, and why?",p:["Start with a theory of change: inputs, activities, outputs, outcomes, impact.","Choose an indicator for each level and take baseline measures before the programme starts.","Compare with a similar group where possible, or compare before and after.","Combine test scores with teacher and learner voices, and plan for dropout over time."]},
{s:"edu",l:1,t:"Researching in development settings",d:"Working fairly with communities.",p:["Involve the community early and share findings back with them.","Think about positionality: your language, gender, status and role, and how they affect trust and answers.","Pilot instruments locally and translate with care.","Oral consent may fit better than a written form. Take extra care with children and other vulnerable groups, and get local permission."]},
{s:"edu",l:2,t:"Classroom action research",d:"Improving your own teaching.",p:["Follow the cycle: plan, act, observe, reflect, then repeat.","Pick one small change and decide in advance how you will know it worked.","Use simple data: short quizzes, observation notes, learner journals.","Be open about being both teacher and researcher. Learners' participation must be voluntary and must not affect their grades."]},
{s:"edu",l:2,t:"Using education and development data",d:"Finding and reading existing datasets.",p:["Sources include national education data, household surveys, international assessments and agencies such as the World Bank, UNESCO and UNICEF (see the Journals & data page).","Check definitions, year, coverage and the technical notes before using any figure.","Note limits: missing data, different definitions between countries, small subgroups.","Cite the exact dataset and release version."]}
];
var G=[["Hypothesis","A testable statement about a relationship between variables."],
["Reliability","How consistent a measure or result is when repeated."],
["Validity","Whether a study measures or explains what it claims to."],
["Population","The whole group you want to learn about."],
["Sample","The part of the population you actually study."],
["Coding","Labelling pieces of qualitative data to describe what they contain."],
["Theme","A pattern of meaning that runs across your qualitative data."],
["Saturation","The point at which new data stops adding new insight."],
["Triangulation","Using several sources, methods or researchers to check a finding."],
["Reflexivity","Reflecting on how your own views and role shape the research."],
["Confounding variable","An outside factor that affects both cause and outcome and can mislead you."],
["Epistemology","Your view of what counts as knowledge, which shapes your method choices."],
["p-value","The probability of results at least as extreme as yours if the null hypothesis were true."],
["t-test","A test that compares means when the population standard deviation is unknown."],
["z-test","A test that uses the normal distribution, for known standard deviation, large samples or proportions."],
["Critical value","The cut-off a test statistic must pass for you to reject the null hypothesis."],
["Degrees of freedom","The number of values free to vary; it sets the shape of t, F and chi-square distributions."],
["Type I error","Rejecting a true null hypothesis (a false alarm). Its risk is \u03b1."],
["Type II error","Missing a real effect. Power is 1 minus this risk."],
["Effect size","How large a difference or relationship is, such as Cohen's d."],
["Confidence interval","A range of plausible values for a population figure."],
["Cronbach's alpha","A reliability estimate of how consistently the items in a scale measure one concept."],
["Theory of change","A map of how activities are expected to lead to outcomes."],
["Positionality","Your position relative to participants and how it may shape your research."]];
var C=["Topic narrowed to a question I can answer","Two or three research questions written","Key sources saved in a reference manager","Literature review outline drafted","Approach chosen and justified (quantitative, qualitative or mixed)","Sample and recruitment plan described","Data collection tools drafted and piloted","Analysis method named","Ethics form completed","Timeline agreed with my supervisor"];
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
["World Bank Open Data","Development indicators and datasets.","https://data.worldbank.org"],
["UNESCO Institute for Statistics","Education statistics by country.","https://uis.unesco.org"],
["UNICEF Data","Data on children, education and wellbeing.","https://data.unicef.org"]];
var JD={
"General and multidisciplinary directories":[
["Google Scholar","Free search across most published research, with links to full text where available.","https://scholar.google.com"],
["DOAJ","Directory of thousands of peer-reviewed open access journals.","https://doaj.org"],
["CORE","Aggregates open access papers from repositories worldwide.","https://core.ac.uk"],
["Semantic Scholar","AI-assisted search with summaries and citation graphs.","https://www.semanticscholar.org"],
["BASE","One of the largest search engines for academic web resources.","https://www.base-search.net"],
["JSTOR","Large archive of journals and books, usually reached through a library.","https://www.jstor.org"]],
"Leading education journals":[
["American Educational Research Journal","Flagship journal of AERA, covering major education research.","https://journals.sagepub.com/home/aer"],
["Review of Educational Research","Long-form reviews that summarise a whole research area.","https://journals.sagepub.com/home/rer"],
["Educational Researcher","Short, widely-read articles on education research and policy.","https://journals.sagepub.com/home/edr"],
["British Educational Research Journal","A leading UK-based education research journal.","https://bera-journals.onlinelibrary.wiley.com/journal/14693518"],
["Comparative Education Review","Education compared across countries and systems.","https://www.journals.uchicago.edu/journal/cer"],
["International Journal of Educational Development","Education research with a focus on developing countries.","https://www.journals.elsevier.com/international-journal-of-educational-development"]],
"Leading development and social-policy journals":[
["World Development","A core journal on development theory, policy and practice.","https://www.journals.elsevier.com/world-development"],
["Journal of Development Economics","Economic research on developing countries.","https://www.journals.elsevier.com/journal-of-development-economics"],
["Journal of Development Studies","Interdisciplinary research across development studies.","https://www.tandfonline.com/toc/fjds20/current"],
["Development Policy Review","Links development research to policy.","https://onlinelibrary.wiley.com/journal/14677679"],
["Third World Quarterly","Politics, economics and society in the global South.","https://www.tandfonline.com/toc/ctwq20/current"]],
"Research methods journals":[
["Qualitative Research","A leading journal on qualitative methods.","https://journals.sagepub.com/home/qrj"],
["International Journal of Social Research Methodology","Covers both qualitative and quantitative methods.","https://www.tandfonline.com/toc/tsrm20/current"],
["Field Methods","Methods for fieldwork across the social sciences.","https://journals.sagepub.com/home/fmx"],
["Journal of Mixed Methods Research","Focused specifically on mixed methods design.","https://journals.sagepub.com/home/mmr"]],
"Publisher platforms (browse many journals at once)":[
["SAGE Journals","Large collection across education and social science.","https://journals.sagepub.com"],
["Taylor & Francis Online","Journals across education, development and social science.","https://www.tandfonline.com"],
["Wiley Online Library","Journals and books across many fields.","https://onlinelibrary.wiley.com"],
["ScienceDirect","Elsevier journals and book chapters, including World Development.","https://www.sciencedirect.com"],
["Oxford Academic","Oxford University Press journal platform.","https://academic.oup.com"],
["Cambridge Core","Cambridge University Press journal and book platform.","https://www.cambridge.org/core"]]
};

/* ---------------- shared math for calculators and tables ---------------- */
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
function phi(z){return z>=0?1-0.5*erfc(z/Math.SQRT2):0.5*erfc(-z/Math.SQRT2)}
function critical(d,df,twoTail){var lo=0,hi=50,m=0,i;for(i=0;i<60;i++){m=(lo+hi)/2;if(p2(d,m,df)>twoTail)lo=m;else hi=m}return m}

/* ---------------- homepage live search ---------------- */
function searchIndex(query){
  query=(query||"").trim().toLowerCase();
  if(!query)return [];
  var out=[];
  R.forEach(function(b){
    if((b.t+" "+b.d+" "+b.p.join(" ")).toLowerCase().indexOf(query)>-1)
      out.push({label:b.t,hint:SHELVES[b.s],href:"shelves.html?q="+encodeURIComponent(b.t)});
  });
  G.forEach(function(x){
    if((x[0]+" "+x[1]).toLowerCase().indexOf(query)>-1)
      out.push({label:x[0],hint:"Glossary",href:"glossary.html?q="+encodeURIComponent(x[0])});
  });
  return out.slice(0,8);
}

global.App={$:$,store:store,qp:qp,renderHeader:renderHeader,renderFooter:renderFooter,
  SHELVES:SHELVES,CODE:CODE,LEVEL:LEVEL,R:R,G:G,C:C,SW:SW,LK:LK,JD:JD,
  p2:p2,phi:phi,critical:critical,searchIndex:searchIndex};
})(window);

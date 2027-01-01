(function(global){
"use strict";
var NAV_GROUPS=[
{label:null,pages:[["index.html","Home"]]},
{label:"Learn",pages:[["shelves.html","Shelves"],["glossary.html","Glossary"],["roadmap.html","Roadmap & Checklist"]]},
{label:"Plan",pages:[["helper.html","Decision Helper"],["calculators.html","Calculators"]]},
{label:"Analyse",pages:[["tables.html","Statistical Tables"],["dataviz.html","Data Visualisation"],["interpret.html","Interpreting Results"]]},
{label:"Write",pages:[["shelves.html?shelf=write","Writing Guides"],["citing.html","Citing & Referencing"]]},
{label:"Resources",pages:[["software.html","Software"],["journals.html","Journals & Data"]]}
];

function $(id){return document.getElementById(id)}
function store(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
function qp(name){try{return new URLSearchParams(location.search).get(name)||""}catch(e){return ""}}

var LOGO_SVG='<svg class="logo" viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+
  '<circle cx="16" cy="16" r="12" stroke-width="1.6"/>'+
  '<line x1="26.5" y1="16" x2="24.3" y2="16" stroke-width="1.3"/><line x1="7.7" y1="16" x2="5.5" y2="16" stroke-width="1.3"/>'+
  '<path d="M16,16 L11,16 L16,5.5 L21,16 Z" fill="currentColor" stroke="none"/>'+
  '<path d="M16,16 L11,16 L16,26.5 L21,16 Z" fill="none" stroke-width="1.4"/>'+
  '<circle cx="16" cy="16" r="1.6" fill="currentColor" stroke="none"/>'+
'</svg>';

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
var CHEVRON='<svg class="chevron" viewBox="0 0 12 8" width="10" height="7" aria-hidden="true"><path d="M1 1.5 6 6.5 11 1.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
function renderHeader(current){
  var host=$("site-header");if(!host)return;
  var nav=NAV_GROUPS.map(function(g,gi){
    if(!g.label){
      var home=g.pages[0];
      return '<a class="nav-link" href="'+home[0]+'"'+(home[0]===current?' aria-current="page"':'')+'>'+home[1]+'</a>';
    }
    if(g.pages.length===1){
      var p=g.pages[0];
      return '<a class="nav-link" href="'+p[0]+'"'+(p[0]===current?' aria-current="page"':'')+'>'+g.label+'</a>';
    }
    var isCurrent=g.pages.some(function(p){return p[0]===current});
    var id="dd-"+gi;
    var links=g.pages.map(function(p){return '<a class="nav-link" href="'+p[0]+'"'+(p[0]===current?' aria-current="page"':'')+'>'+p[1]+'</a>'}).join("");
    return '<div class="nav-cat-wrap">'+
      '<button type="button" class="nav-cat-btn'+(isCurrent?' current-group':'')+'" aria-expanded="false" aria-controls="'+id+'">'+g.label+CHEVRON+'</button>'+
      '<div class="nav-dd" id="'+id+'" data-open="false">'+links+'</div>'+
    '</div>';
  }).join("");
  host.innerHTML='<div class="wrap header-bar">'+
      '<a class="brandbox" href="index.html">'+LOGO_SVG+'<span class="brand">The Research Compass</span></a>'+
      '<nav class="topnav" id="navwrap" aria-label="Sections">'+nav+'</nav>'+
      '<div class="header-right">'+
        '<button id="theme" class="theme-toggle" type="button"></button>'+
        '<button id="navtoggle" class="nav-toggle" type="button" aria-expanded="false" aria-controls="navwrap" aria-label="Open menu">'+
          '<svg viewBox="0 0 20 16" width="20" height="16" aria-hidden="true"><path d="M1 1.5h18M1 8h18M1 14.5h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'+
        '</button>'+
      '</div>'+
    '</div>';
  initTheme();
  wireNav(host);
}
function wireNav(host){
  var navToggle=$("navtoggle"),navWrap=$("navwrap");
  function setDropdown(btn,open){
    btn.setAttribute("aria-expanded",open?"true":"false");
    var dd=$(btn.getAttribute("aria-controls"));
    if(dd)dd.setAttribute("data-open",open?"true":"false");
  }
  function closeAll(except){
    host.querySelectorAll(".nav-cat-btn").forEach(function(btn){if(btn!==except)setDropdown(btn,false)});
  }
  function setMenu(open){
    navToggle.setAttribute("aria-expanded",open?"true":"false");
    navToggle.setAttribute("aria-label",open?"Close menu":"Open menu");
    navWrap.classList.toggle("open",open);
    if(!open)closeAll();
  }
  host.addEventListener("click",function(e){
    var btn=e.target.closest&&e.target.closest(".nav-cat-btn");
    if(btn){
      var open=btn.getAttribute("aria-expanded")!=="true";
      closeAll(btn);setDropdown(btn,open);
    } else if(e.target.closest&&e.target.closest("#navwrap a")){
      setMenu(false);
    }
  });
  navToggle.addEventListener("click",function(){setMenu(navToggle.getAttribute("aria-expanded")!=="true")});
  document.addEventListener("click",function(e){
    if(!(e.target.closest&&e.target.closest(".nav-cat-wrap")))closeAll();
  });
  host.addEventListener("focusout",function(e){
    var w=e.target.closest&&e.target.closest(".nav-cat-wrap");
    if(w&&e.relatedTarget&&!w.contains(e.relatedTarget))setDropdown(w.querySelector(".nav-cat-btn"),false);
  });
  document.addEventListener("keydown",function(e){
    if(e.key!=="Escape")return;
    var openBtn=host.querySelector('.nav-cat-btn[aria-expanded="true"]');
    if(openBtn){setDropdown(openBtn,false);openBtn.focus();return}
    if(navWrap.classList.contains("open")){setMenu(false);navToggle.focus()}
  });
}
function renderFooter(){
  var host=$("site-footer");if(!host)return;
  host.innerHTML='<div class="wrap">'+
    '<p style="margin:0 0 .5rem">These guides are starting points. Always follow your university\u2019s rules and your supervisor\u2019s advice, and read the original sources for anything you cite. <a href="index.html">Back to home</a></p>'+
    '<p class="footer-credit" style="margin:0">Created by Chanratanak Nay</p>'+
  '</div>';
}

/* ---------------- key-points disclosure (shared behaviour) ---------------- */
function kpHTML(id,points){
  return '<div class="kp"><button type="button" class="kp-btn" aria-expanded="false" aria-controls="'+id+'">Key points</button>'+
    '<div class="kp-panel" id="'+id+'" data-open="false"><div><ul>'+points.map(function(x){return"<li>"+x+"</li>"}).join("")+'</ul></div></div></div>';
}
function wireKp(container){
  container.addEventListener("click",function(e){
    var btn=e.target.closest&&e.target.closest(".kp-btn");
    if(!btn)return;
    var open=btn.getAttribute("aria-expanded")==="true";
    btn.setAttribute("aria-expanded",open?"false":"true");
    var panel=$(btn.getAttribute("aria-controls"));
    if(panel)panel.setAttribute("data-open",open?"false":"true");
  });
}

/* ---------------- touch-friendly cell highlight for stat tables ---------------- */
function enableCellTouch(root){
  root.addEventListener("touchstart",function(e){
    var cell=e.target.closest&&e.target.closest("td,th");
    root.querySelectorAll(".cell-touch").forEach(function(c){c.classList.remove("cell-touch")});
    if(cell)cell.classList.add("cell-touch");
  },{passive:true});
}

/* ---------------- content data ---------------- */
var SHELVES={quant:"Quantitative",qual:"Qualitative",mixed:"Mixed methods",write:"Writing and ethics",edu:"Education and development"};
var CODE={quant:"QN",qual:"QL",mixed:"MM",write:"WR",edu:"ED"};
var LEVEL={1:"Start here",2:"Next step"};
var R=[
{s:"quant",l:1,t:"Variables and measurement",d:"Learn what a variable is, the four levels of measurement, and why the level you choose decides which statistical tests are valid later.",p:["A variable is anything that changes between people or cases, such as age, score or income.","Levels of measurement: nominal (categories), ordinal (ranked), interval and ratio (numbers). The level decides which tests you can use.","Independent variables are what you think causes change; dependent variables are the outcome.","Check that your measure is reliable (consistent) and valid (measures what you claim)."]},
{s:"quant",l:1,t:"Sampling for beginners",d:"How to decide who to study and how many people you need, including the difference between a population and a sample.",p:["Population is everyone you care about; sample is the part you can reach.","Probability sampling (random, stratified) lets you generalise. Convenience sampling is easier but limits what you can claim.","Larger samples reduce chance error, but they do not fix a biased sampling method.","Run a power analysis to estimate the sample size you need. Free tools such as G*Power can do this."]},
{s:"quant",l:1,t:"Designing a survey",d:"Practical rules for writing survey questions people can answer honestly, from avoiding double-barrelled items to piloting before you launch.",p:["Ask one thing per question. Avoid 'and' inside a question.","Avoid leading wording and jargon. Pilot the survey with five or more people.","Use consistent answer scales and label every point.","Put sensitive questions late and always allow 'prefer not to say'."]},
{s:"quant",l:1,t:"t-tests explained",d:"When and how to use a one-sample, independent-samples or paired t-test to compare means, with the assumptions each version needs.",p:["One-sample compares a mean with a known value; independent-samples compares two separate groups; paired compares the same people twice (before and after).","Degrees of freedom: n minus 1 (one-sample, paired) or n1 + n2 minus 2 (independent groups with equal variances).","Assumptions: independent observations and roughly normal data (or about 30 or more per group). Use Welch's t-test if group variances differ.","Report t, df, p and an effect size, for example t(48) = 2.35, p = .023, d = 0.66."]},
{s:"quant",l:1,t:"z-tests explained",d:"How the z-test differs from the t-test, and the rare situations in a master's project where it is the right choice.",p:["Use a z-test when the population standard deviation is known, or for large samples and proportions.","z = (sample mean minus population mean) divided by (standard deviation / square root of n).","For a two-tailed test at \u03b1 = .05, reject the null hypothesis if |z| is greater than 1.96.","Most student projects use t-tests instead, because the population standard deviation is rarely known."]},
{s:"quant",l:1,t:"Critical values and rejection regions",d:"What a critical value is, how \u03b1 and tails change it, and how to read a rejection region on a distribution curve.",p:["A critical value marks the edge of the rejection region. If your statistic is beyond it, reject the null hypothesis.","It depends on \u03b1, on one or two tails, and (for t, F and chi-square) on degrees of freedom.","Common two-tailed z cut-offs: 1.645 (\u03b1 = .10), 1.96 (\u03b1 = .05), 2.576 (\u03b1 = .01).","The critical value method and the p-value method give the same decision. See the calculators and tables pages."]},
{s:"quant",l:2,t:"Descriptive and inferential statistics",d:"The difference between summarising your sample (descriptive statistics) and generalising to a wider population (inferential statistics), and which test fits which question.",p:["Descriptive: mean, median, standard deviation, frequencies. Report them first.","Inferential: tests that estimate whether a pattern in your sample likely exists in the population.","Pick the test from your question and data type: t-test or ANOVA for group means, correlation or regression for relationships, chi-square for categories.","Check each test's assumptions, for example normality and independence."]},
{s:"quant",l:2,t:"Hypotheses, p-values and effect sizes",d:"What a null hypothesis actually claims, what a p-value does and does not tell you, and why an effect size belongs in every result you report.",p:["The null hypothesis says there is no effect. A small p-value means your data would be unusual if that were true.","A p-value does not tell you how big or important an effect is. Report an effect size and a confidence interval too.","Decide your significance level (often .05) before you analyse.","Do not run many tests and report only the significant ones."]},
{s:"quant",l:2,t:"Simple and multiple regression",d:"Predicting a numeric outcome from one or several predictors, reading coefficients and R\u00b2, and checking the assumptions regression depends on.",p:["Simple regression has one predictor; multiple regression has several.","Each coefficient (b) is the expected change in the outcome for a one-unit rise in that predictor, holding the others constant. R\u00b2 is the share of variance explained.","Check assumptions: linear relationship, independent errors, equal spread of residuals, roughly normal residuals, and predictors that are not too closely related (VIF).","Report b, standard error, p and R\u00b2. Observational data cannot prove cause. Use logistic regression for yes/no outcomes."]},
{s:"quant",l:2,t:"ANOVA",d:"Comparing three or more group means without inflating your error rate, plus the post hoc tests you need to see which groups actually differ.",p:["ANOVA avoids running many t-tests, which would inflate your chance of a false positive.","One-way ANOVA has one factor (for example, three teaching methods). Factorial ANOVA has two or more factors and can show interactions.","A significant F only says that some groups differ. Follow up with post hoc tests such as Tukey to see which.","Assumptions: independent observations, roughly normal data, similar variances. Report F(df1, df2), p and an effect size such as \u03b7\u00b2."]},
{s:"quant",l:2,t:"Questionnaire validation",d:"Steps for showing a survey instrument is sound: content validity checks, piloting, and calculating reliability with Cronbach's alpha.",p:["Content validity: ask 3 to 5 experts to rate whether each item is relevant and clear.","Pilot with people like your real sample, then reword unclear items.","Reliability: calculate Cronbach's alpha for each multi-item scale; about .70 or higher is a common rule of thumb.","If you adapt an existing scale, credit the authors and translate carefully (translate, then back-translate)."]},
{s:"qual",l:1,t:"What qualitative research is for",d:"When to choose a qualitative approach, the main traditions (phenomenology, ethnography, case study, grounded theory, narrative), and why your own role as researcher matters.",p:["Use it when your question asks how, why or what it is like.","Common approaches: phenomenology (lived experience), ethnography (cultures), case study, grounded theory, narrative.","Samples are small and chosen on purpose (purposive sampling) for rich information.","Your role as researcher shapes the study, so write about it openly (reflexivity)."]},
{s:"qual",l:1,t:"Interviews and focus groups",d:"Planning semi-structured interviews and focus groups, writing an open-ended guide, and recognising when you have reached saturation.",p:["Structured, semi-structured or unstructured: beginners usually do best with semi-structured.","Write a guide of open questions and prompts such as 'Can you tell me more?'","Record with permission, transcribe carefully and remove names.","Stop when new interviews add little new (saturation), and say how you judged that."]},
{s:"qual",l:2,t:"Thematic analysis step by step",d:"A practical five-step process for coding interview or document data and building it into named, evidenced themes.",p:["Read all your data several times and note first impressions.","Code short segments with labels that describe them.","Group codes into candidate themes and check them against the data.","Name each theme, define it and choose quotes that show it.","Keep a codebook and a reflective journal as your audit trail."]},
{s:"qual",l:2,t:"Trustworthiness in qualitative work",d:"The qualitative equivalents of validity and reliability \u2014 credibility, transferability, dependability and confirmability \u2014 and how to demonstrate each one.",p:["Credibility: check findings with participants or colleagues (member checking, peer debriefing).","Transferability: describe context so readers can judge fit to their own setting.","Dependability and confirmability: document every decision so others can follow it.","Use more than one source or method where possible (triangulation)."]},
{s:"qual",l:2,t:"Grounded theory",d:"Building a theory directly from your data through constant comparison and theoretical sampling, rather than testing an existing theory.",p:["The aim is to develop a theory grounded in your data, not to test an existing one.","Collect and analyse data in rounds. Each round tells you who or what to study next (theoretical sampling).","Coding moves from open codes to linked categories to a core category. Compare constantly and write memos.","Name your tradition (Glaser and Strauss, Corbin, or Charmaz) and explain why. Expect it to take longer than thematic analysis."]},
{s:"qual",l:2,t:"Case study design",d:"Choosing and bounding a case, combining multiple sources of evidence, and aiming for analytic rather than statistical generalisation.",p:["A case is a bounded unit in its real context: a school, a programme, a community or a policy.","Choose a single case or multiple cases, and say why each was selected.","Use several sources: interviews, documents, observation and records.","Aim for analytic generalisation (ideas that may apply elsewhere), not statistical generalisation."]},
{s:"mixed",l:1,t:"Choosing a mixed methods design",d:"The three common mixed-methods designs \u2014 convergent, explanatory sequential and exploratory sequential \u2014 and how to tell which one answers your question.",p:["Convergent: collect both together and compare.","Explanatory sequential: numbers first, interviews to explain them.","Exploratory sequential: interviews first, then a survey to test what you found.","Mixing must answer your question better than one method alone. Otherwise keep it simple."]},
{s:"write",l:1,t:"Writing a literature review",d:"Organising sources by theme or argument instead of by author, and using the review to show exactly where your study's gap sits.",p:["Organise by theme or argument, not by author.","For each source ask: what did they claim, how, and how strong is the evidence?","Show where studies agree, disagree and leave gaps.","End by explaining how your study fills a gap."]},
{s:"write",l:1,t:"Writing research questions",d:"Narrowing a broad interest into one to three focused, answerable research questions that match your intended method.",p:["Start with a broad topic, then narrow by population, place and time.","Quantitative questions name variables and a relationship. Qualitative questions ask how or what in open terms.","One to three questions is usually enough for a master's project.","Test each one: could I gather data to answer this?"]},
{s:"write",l:1,t:"Structure of a research proposal",d:"The sections your supervisor will expect to see, from the problem statement through to your timeline and references.",p:["Title, background and problem, aim and questions.","Brief literature review and theoretical framework.","Methodology: design, sample, data collection, analysis, ethics.","Timeline, resources and references."]},
{s:"write",l:2,t:"Writing a methodology chapter",d:"How to describe and justify every methodological choice you made, and the validity, ethics and limitations detail examiners look for.",p:["Restate your aim and questions, then briefly state your paradigm (for example positivist, interpretivist or pragmatic).","Describe design, setting, participants and sampling, instruments, procedure and analysis.","Justify each choice by linking it to your questions and citing method sources.","Cover validity and reliability (or trustworthiness), ethics and limitations."]},
{s:"write",l:2,t:"Research ethics essentials",d:"Informed consent, privacy protection, ethics committee approval and avoiding plagiarism \u2014 the essentials every project needs before data collection starts.",p:["Informed consent: tell people the purpose, what they will do, risks and their right to withdraw.","Protect privacy: anonymise data and store it securely.","Seek approval from your ethics committee before collecting data.","Avoid plagiarism by citing every idea you did not produce yourself."]},
{s:"write",l:1,t:"Referencing and managing sources",d:"Setting up a reference manager from your very first source, and keeping notes that make your literature review easier to write later.",p:["Use a reference manager such as Zotero (free) from the first article you read.","Follow the style your department requires (APA, Harvard, Chicago, etc.).","Save a short note for every source on why it matters.","Cite the original source, not a summary of it, when you can."]},
{s:"edu",l:1,t:"Evaluating an education programme",d:"Using a theory of change and baseline data to judge whether an education or training programme actually achieved its intended outcomes.",p:["Start with a theory of change: inputs, activities, outputs, outcomes, impact.","Choose an indicator for each level and take baseline measures before the programme starts.","Compare with a similar group where possible, or compare before and after.","Combine test scores with teacher and learner voices, and plan for dropout over time."]},
{s:"edu",l:1,t:"Researching in development settings",d:"Working respectfully and rigorously with communities in development contexts, including positionality, consent and translation.",p:["Involve the community early and share findings back with them.","Think about positionality: your language, gender, status and role, and how they affect trust and answers.","Pilot instruments locally and translate with care.","Oral consent may fit better than a written form. Take extra care with children and other vulnerable groups, and get local permission."]},
{s:"edu",l:2,t:"Classroom action research",d:"The plan\u2013act\u2013observe\u2013reflect cycle for improving your own teaching practice using simple, practical classroom data.",p:["Follow the cycle: plan, act, observe, reflect, then repeat.","Pick one small change and decide in advance how you will know it worked.","Use simple data: short quizzes, observation notes, learner journals.","Be open about being both teacher and researcher. Learners' participation must be voluntary and must not affect their grades."]},
{s:"edu",l:2,t:"Using education and development data",d:"Finding, checking and correctly citing existing datasets from sources such as the World Bank, UNESCO and UNICEF.",p:["Sources include national education data, household surveys, international assessments and agencies such as the World Bank, UNESCO and UNICEF (see the Journals & data page).","Check definitions, year, coverage and the technical notes before using any figure.","Note limits: missing data, different definitions between countries, small subgroups.","Cite the exact dataset and release version."]}
];

var C=["Topic narrowed to a question I can answer","Two or three research questions written","Key sources saved in a reference manager","Literature review outline drafted","Approach chosen and justified (quantitative, qualitative or mixed)","Sample and recruitment plan described","Data collection tools drafted and piloted","Analysis method named","Ethics form completed","Timeline agreed with my supervisor"];

var STAGES=[
{t:"Find a topic you can finish.",d:"Read widely, then narrow to one problem you can study in your time and with your access.",tasks:[0,9]},
{t:"Review the literature.",d:"Find what is known, what is disputed, and where the gap is.",tasks:[2,3]},
{t:"Write your research questions.",d:"Ask a question your data can actually answer.",tasks:[1]},
{t:"Choose your approach.",d:"Numbers, words, or both. Let the question decide, not habit.",tasks:[4]},
{t:"Get ethics approval and collect data.",d:"Plan consent, privacy and storage before you start.",tasks:[5,6,8]},
{t:"Analyse your data.",d:"Use the method you named in your proposal and keep a record of each decision.",tasks:[7]},
{t:"Write up and reflect.",d:"Report what you found, what limits it, and what comes next.",tasks:[]}
];

/* ---------------- further reading (Phase 1: academic credibility) ----------------
   Only populated where a source was actually verified or strongly matched this session.
   Deliberately left out rather than invented for: "Classroom action research",
   "Using education and development data", and the Economy/Education glossary categories. */
var FIELD_2024="Field, A. (2024). <i>Discovering Statistics Using IBM SPSS Statistics</i> (6th ed.). SAGE.";
var SAUNDERS_2023="Saunders, M., Lewis, P., & Thornhill, A. (2023). <i>Research Methods for Business Students</i> (9th ed.). Pearson.";
var CRESWELL_2018="Creswell, J. W., & Creswell, J. D. (2018). <i>Research Design: Qualitative, Quantitative, and Mixed Methods Approaches</i> (5th ed.). SAGE.";
var PATTON_2014="Patton, M. Q. (2014). <i>Qualitative Research &amp; Evaluation Methods</i> (4th ed.). SAGE.";
var OWL="Purdue Online Writing Lab. <a href=\"https://owl.purdue.edu\" target=\"_blank\" rel=\"noopener noreferrer\">owl.purdue.edu</a>";
var BRYMAN_2012="Bryman, A. (2012). <i>Social Research Methods</i> (4th ed.). Oxford University Press.";
var BETTEREVAL="BetterEvaluation. <a href=\"https://www.betterevaluation.org\" target=\"_blank\" rel=\"noopener noreferrer\">betterevaluation.org</a>; OECD DAC Network on Development Evaluation criteria.";
var FURTHER_READING={
"Variables and measurement":FIELD_2024,"t-tests explained":FIELD_2024,"z-tests explained":FIELD_2024,
"Critical values and rejection regions":FIELD_2024,"Descriptive and inferential statistics":FIELD_2024,
"Hypotheses, p-values and effect sizes":FIELD_2024,"Simple and multiple regression":FIELD_2024,"ANOVA":FIELD_2024,
"Sampling for beginners":SAUNDERS_2023,"Designing a survey":SAUNDERS_2023,"Questionnaire validation":SAUNDERS_2023,
"What qualitative research is for":PATTON_2014,"Interviews and focus groups":PATTON_2014,
"Thematic analysis step by step":"Braun, V., &amp; Clarke, V. (2006). Using thematic analysis in psychology. <i>Qualitative Research in Psychology, 3</i>(2), 77\u201391.",
"Trustworthiness in qualitative work":"Lincoln, Y. S., &amp; Guba, E. G. (1985). <i>Naturalistic Inquiry</i>. SAGE.",
"Grounded theory":"Glaser, B. G., &amp; Strauss, A. L. (1967). <i>The Discovery of Grounded Theory</i>. Aldine; Charmaz, K. (2006). <i>Constructing Grounded Theory</i>. SAGE.",
"Case study design":"Yin, R. K. (2018). <i>Case Study Research and Applications: Design and Methods</i> (6th ed.). SAGE.",
"Choosing a mixed methods design":CRESWELL_2018,"Writing research questions":CRESWELL_2018,
"Structure of a research proposal":CRESWELL_2018,"Writing a methodology chapter":CRESWELL_2018,
"Writing a literature review":OWL,"Referencing and managing sources":OWL,
"Research ethics essentials":BRYMAN_2012,
"Evaluating an education programme":"Rossi, P. H., Lipsey, M. W., &amp; Freeman, H. E. <i>Evaluation: A Systematic Approach</i>. SAGE.",
"Researching in development settings":BETTEREVAL
};
var FURTHER_READING_GLOSSARY={"Academic":CRESWELL_2018,"Research":CRESWELL_2018+" "+SAUNDERS_2023,"Statistics":FIELD_2024,"Development":BETTEREVAL};
function furtherReadingHTML(citation){
  if(!citation)return "";
  return '<div class="further-reading"><span class="fr-label">Further reading</span><p>'+citation+'</p></div>';
}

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

/* ---------------- calculator catalogue ---------------- */
var CALCS=[
{id:"pvalue",name:"P-value calculator",color:"quant",icon:"P",desc:"Turn a t or z test statistic into a p-value and a plain-language decision at your chosen \u03b1 level."},
{id:"critical",name:"Critical value calculator",color:"mixed",icon:"\u22A5",desc:"Find the critical cut-off value for a t or z test, given your \u03b1 level, tails and degrees of freedom."},
{id:"samplesize",name:"Survey sample size calculator",color:"edu",icon:"n",desc:"Estimate how many completed survey responses you need for a given margin of error and confidence level."},
{id:"effect",name:"Group comparison sample size",color:"write",icon:"\u21C4",desc:"Estimate how many participants per group you need to reliably detect an expected effect size."}
];

/* ---------------- glossary (loaded from glossary.json, the single master file) ---------------- */
var GLCATS=["Academic","Education","Development","Economy","Research","Statistics"];
var _glossaryPromise=null;
function loadGlossary(){
  if(!_glossaryPromise){
    _glossaryPromise=fetch("glossary.json").then(function(r){
      if(!r.ok)throw new Error("glossary.json failed to load ("+r.status+")");
      return r.json();
    });
  }
  return _glossaryPromise;
}
var _vizPromise=null;
function loadVisualisations(){
  if(!_vizPromise){
    _vizPromise=fetch("visualisations.json").then(function(r){
      if(!r.ok)throw new Error("visualisations.json failed to load ("+r.status+")");
      return r.json();
    });
  }
  return _vizPromise;
}

/* ---------------- shared accessible modal (used by the Data Visualisation chart detail view) ---------------- */
var _modalLastFocus=null;
function ensureModalHost(){
  var host=$("modal-host");
  if(!host){
    host=document.createElement("div");
    host.id="modal-host";
    document.body.appendChild(host);
  }
  return host;
}
function openModal(titleHTML,bodyHTML){
  _modalLastFocus=document.activeElement;
  var host=ensureModalHost();
  host.innerHTML='<div class="modal-backdrop"><div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title" tabindex="-1">'+
    '<button type="button" class="modal-close" aria-label="Close">\u2715</button>'+
    '<div id="modal-title" class="modal-title">'+titleHTML+'</div>'+
    '<div class="modal-body">'+bodyHTML+'</div></div></div>';
  var backdrop=host.querySelector(".modal-backdrop"), panel=host.querySelector(".modal-panel");
  function close(){
    host.innerHTML="";
    document.removeEventListener("keydown",onKey);
    if(_modalLastFocus&&typeof _modalLastFocus.focus==="function")_modalLastFocus.focus();
  }
  function onKey(e){if(e.key==="Escape")close()}
  backdrop.addEventListener("click",function(e){if(e.target===backdrop)close()});
  host.querySelector(".modal-close").addEventListener("click",close);
  document.addEventListener("keydown",onKey);
  panel.focus();
  return close;
}
function closeModal(){var host=$("modal-host");if(host)host.innerHTML=""}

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

/* ---------------- homepage live search (async: awaits glossary.json) ---------------- */
function searchIndex(query){
  query=(query||"").trim().toLowerCase();
  var out=[];
  if(!query)return Promise.resolve(out);
  R.forEach(function(b){
    if((b.t+" "+b.d+" "+b.p.join(" ")).toLowerCase().indexOf(query)>-1)
      out.push({label:b.t,hint:SHELVES[b.s],href:"shelves.html?q="+encodeURIComponent(b.t)});
  });
  [["learn","Citations and plagiarism","cite citation plagiarism paraphrasing quotation"],
   ["intext","In-text citations","apa in-text citation author secondary quote page"],
   ["refs","APA 7 reference list","apa referencing reference list journal book chapter report website newspaper thesis doi url"],
   ["quiz","Citation practice quiz","apa citation quiz practice"]].forEach(function(x){
    if((x[1]+" "+x[2]).toLowerCase().indexOf(query)>-1)out.push({label:x[1],hint:"Citing guide",href:"citing.html#"+x[0]});
  });
  [["descriptive","Descriptive statistics","mean median mode standard deviation frequency percentage"],["correlation","Correlation","pearson spearman"],["ttest","Independent samples t-test","levene"],["paired","Paired samples t-test","before after"],["chisquare","Chi-square test","categorical expected"],["regression","Regression","r-squared coefficient predictor"],["qualitative","Qualitative analysis","thematic coding themes nvivo interview"],["writing","Results and discussion chapters","writing findings"]].forEach(function(x){
    if((x[1]+" "+x[2]+" interpret").toLowerCase().indexOf(query)>-1)out.push({label:x[1],hint:"Interpreting results",href:"interpret.html#"+x[0]});
  });
  CALCS.forEach(function(c){
    if((c.name+" "+c.desc).toLowerCase().indexOf(query)>-1)
      out.push({label:c.name,hint:"Calculator",href:"calc-"+c.id+".html"});
  });
  return Promise.all([loadGlossary().catch(function(){return []}),loadVisualisations().catch(function(){return []})]).then(function(res){
    var gloss=res[0],viz=res[1];
    gloss.forEach(function(g){
      if((g.term+" "+g.definition+" "+g.description).toLowerCase().indexOf(query)>-1)
        out.push({label:g.term,hint:"Glossary \u00b7 "+g.category,href:"glossary.html?q="+encodeURIComponent(g.term)});
    });
    viz.forEach(function(v){
      if((v.name+" "+v.description+" "+v.purpose).toLowerCase().indexOf(query)>-1)
        out.push({label:v.name,hint:"Chart \u00b7 "+v.category,href:"dataviz.html?q="+encodeURIComponent(v.name)});
    });
    return out.slice(0,8);
  });
}

global.App={$:$,store:store,qp:qp,renderHeader:renderHeader,renderFooter:renderFooter,kpHTML:kpHTML,wireKp:wireKp,enableCellTouch:enableCellTouch,
  SHELVES:SHELVES,CODE:CODE,LEVEL:LEVEL,R:R,C:C,STAGES:STAGES,SW:SW,LK:LK,JD:JD,CALCS:CALCS,GLCATS:GLCATS,loadGlossary:loadGlossary,
  loadVisualisations:loadVisualisations,openModal:openModal,closeModal:closeModal,
  FURTHER_READING:FURTHER_READING,FURTHER_READING_GLOSSARY:FURTHER_READING_GLOSSARY,furtherReadingHTML:furtherReadingHTML,
  p2:p2,phi:phi,critical:critical,searchIndex:searchIndex};
})(window);

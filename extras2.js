(function(){
var st=document.createElement("style");
st.textContent='.jgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(16rem,1fr));gap:.8rem;margin-bottom:1.6rem}'+
'.jgrid h4{margin:1.4rem 0 .6rem;font:700 1.05rem var(--serif)}'+
'.tablewrap{overflow-x:auto;border:1px solid var(--line);border-radius:6px;margin:1rem 0}'+
'table.stat{border-collapse:collapse;width:100%;font-size:.85rem;min-width:40rem}'+
'table.stat caption{caption-side:top;text-align:left;padding:.6rem .8rem;font-weight:700;background:var(--surface)}'+
'table.stat th,table.stat td{padding:.4rem .6rem;border:1px solid var(--line);text-align:center;white-space:nowrap}'+
'table.stat thead th{background:var(--surface);position:sticky;top:0}'+
'table.stat tbody th{background:var(--surface);position:sticky;left:0}'+
'.diagwrap{display:grid;grid-template-columns:repeat(auto-fit,minmax(17rem,1fr));gap:1.2rem;margin:1rem 0 1.6rem}'+
'.diag{background:var(--surface);border:1px solid var(--line);border-radius:6px;padding:.8rem}'+
'.diag svg{width:100%;height:auto;display:block}'+
'.diag p{margin:.6rem 0 0;font-size:.9rem;color:var(--muted)}';
document.head.appendChild(st);

/* ---------- diagrams (hand-drawn, not from the web) ---------- */
function gy(x){return Math.exp(-x*x/2)}
function px(x){return 200+x*48}
function py(y){return 145-y*115}
function curvePts(a,b,step){var s="",x;for(x=a;x<=b+1e-9;x+=step)s+=(x===a?"M":"L")+px(x).toFixed(1)+","+py(gy(x)).toFixed(1)+" ";return s}
function shade(a,b){var s="M"+px(a).toFixed(1)+",145 "+curvePts(a,b,.1)+"L"+px(b).toFixed(1)+",145 Z";return s}
function diagram(title,cuts,oneTail){
 var curve=curvePts(-3.6,3.6,.1);
 var shadePaths=cuts.map(function(c){return '<path fill="var(--accent)" opacity="0.35" d="'+shade(c[0],c[1])+'"/>'}).join("");
 var cutVals=[];cuts.forEach(function(c){[c[0],c[1]].forEach(function(v){if(Math.abs(v)<3.5&&cutVals.indexOf(v)===-1)cutVals.push(v)})});
 var lines=cutVals.map(function(v){return'<line x1="'+px(v).toFixed(1)+'" y1="28" x2="'+px(v).toFixed(1)+'" y2="145" stroke="var(--muted)" stroke-dasharray="4 3"/><text x="'+px(v).toFixed(1)+'" y="160" text-anchor="middle" font-size="12" fill="var(--muted)">'+v+'</text>'}).join("");
 return '<div class="diag"><svg viewBox="0 0 400 170" role="img" aria-label="'+title+'">'+
  '<line x1="25" y1="145" x2="375" y2="145" stroke="var(--line)"/>'+
  shadePaths+
  '<path d="'+curve+'" fill="none" stroke="var(--ink)" stroke-width="2"/>'+
  lines+
  '<text x="200" y="100" text-anchor="middle" font-size="12" fill="var(--ink)">Fail to reject H\u2080</text>'+
  (oneTail?'<text x="320" y="65" text-anchor="middle" font-size="12" fill="var(--ink)">Reject H\u2080</text>':
   '<text x="60" y="65" text-anchor="middle" font-size="12" fill="var(--ink)">Reject H\u2080</text><text x="340" y="65" text-anchor="middle" font-size="12" fill="var(--ink)">Reject H\u2080</text>')+
  '</svg></div>';
}
var diagHTML='<div class="diagwrap">'+
 '<div>'+diagram("Two-tailed test at alpha .05",[[-3.6,-1.96,1],[1.96,3.6,1]],false)+'<p>Two-tailed test, α = .05. Each shaded tail holds α/2 = .025. Reject H\u2080 if your statistic falls beyond ±1.96.</p></div>'+
 '<div>'+diagram("One-tailed test at alpha .05",[[1.645,3.6,1]],true)+'<p>One-tailed test, α = .05, testing a rise. The whole α sits in one tail. Reject H\u2080 only if your statistic exceeds 1.645 in the predicted direction.</p></div>'+
 '</div>';

/* ---------- journal directories ---------- */
var JD={
"General and multidisciplinary directories":[
["Google Scholar","Free search across most published research, with links to full text where available.","https://scholar.google.com"],
["DOAJ","Directory of thousands of peer-reviewed open access journals.","https://doaj.org"],
["CORE","Aggregates open access papers from repositories worldwide.","https://core.ac.uk"],
["Semantic Scholar","AI-assisted search with summaries and citation graphs.","https://www.semanticscholar.org"],
["BASE (Bielefeld Academic Search Engine)","One of the largest search engines for academic web resources.","https://www.base-search.net"],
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
"Publisher and host platforms (browse many journals at once)":[
["SAGE Journals","Large collection across education and social science.","https://journals.sagepub.com"],
["Taylor & Francis Online","Journals across education, development and social science.","https://www.tandfonline.com"],
["Wiley Online Library","Journals and books across many fields.","https://onlinelibrary.wiley.com"],
["ScienceDirect (Elsevier)","Journals and book chapters, including World Development.","https://www.sciencedirect.com"],
["Oxford Academic Journals","Oxford University Press journal platform.","https://academic.oup.com"],
["Cambridge Core","Cambridge University Press journal and book platform.","https://www.cambridge.org/core"]]
};
function jcards(list){return list.map(function(x){return '<div class="card"><h3 style="font-size:1rem">'+x[0]+'</h3><p style="font-size:.92rem">'+x[1]+'</p><p><a href="'+x[2]+'" target="_blank" rel="noopener noreferrer">Visit site (opens in a new tab)</a></p></div>'}).join("")}
var jhtml='<section id="journals"><div class="wrap"><h2>Directories to academic journals</h2><p class="lead">Start with your university library, which often gives you free full-text access to journals that would otherwise be paywalled. These directories help you find journals and articles on your own.</p>';
Object.keys(JD).forEach(function(k){jhtml+='<h4>'+k+'</h4><div class="jgrid">'+jcards(JD[k])+'</div>'});
jhtml+='</div></section>';

/* ---------- statistics tables ---------- */
function critical(d,df,twoTail){
 var lo=0,hi=50,m=0,i;
 for(i=0;i<60;i++){m=(lo+hi)/2;if(p2(d,m,df)>twoTail)lo=m;else hi=m}
 return m}
var oneTails=[.10,.05,.025,.01,.005],twoTails=[.20,.10,.05,.02,.01];
var dfs=[1,2,3,4,5,6,7,8,9,10,12,15,18,20,24,30,40,60,120];
function tTable(){
 var head='<tr><th>df</th>'+oneTails.map(function(a){return'<th>α = '+a+' (one-tail)</th>'}).join("")+'</tr>'+
  '<tr><th></th>'+twoTails.map(function(a){return'<th>α = '+a+' (two-tail)</th>'}).join("")+'</tr>';
 var rows=dfs.map(function(df){
  return'<tr><th scope="row">'+df+'</th>'+twoTails.map(function(a){return'<td>'+critical("t",df,a).toFixed(3)+'</td>'}).join("")+'</tr>'}).join("");
 rows+='<tr><th scope="row">∞ (z)</th>'+twoTails.map(function(a){return'<td>'+critical("z",0,a).toFixed(3)+'</td>'}).join("")+'</tr>';
 return '<div class="tablewrap"><table class="stat"><caption>Critical values of t (and z for df = ∞)</caption><thead>'+head+'</thead><tbody>'+rows+'</tbody></table></div>'+
  '<p class="small">Find your degrees of freedom (df) in the left column and your α level along the top, matching one-tail or two-tail to your hypothesis. If your test statistic is larger than the table value, the result is significant at that α level.</p>';
}
function phi(z){return z>=0?1-0.5*erfc(z/Math.SQRT2):0.5*erfc(-z/Math.SQRT2)}
function zTable(){
 var cols=[];for(var c=0;c<10;c++)cols.push(c/100);
 var head='<tr><th>z</th>'+cols.map(function(c){return'<th>'+c.toFixed(2).replace("0.",".")+'</th>'}).join("")+'</tr>';
 var rows="",r;
 for(r=0;r<=34;r++){
  var base=r/10;
  rows+='<tr><th scope="row">'+base.toFixed(1)+'</th>'+cols.map(function(c){return'<td>'+phi(base+c).toFixed(4)+'</td>'}).join("")+'</tr>';
 }
 return '<div class="tablewrap"><table class="stat"><caption>Standard normal (z) table — area to the left of z</caption><thead>'+head+'</thead><tbody>'+rows+'</tbody></table></div>'+
  '<p class="small">Find the first decimal of z in the left column and the second decimal along the top. The value is the proportion of the distribution below that z. For a negative z, use symmetry: area = 1 minus the value for the positive z.</p>';
}
function pTable(){
 var rows=[[0.10,"Weak evidence against H₀. Often treated as not significant."],
  [0.05,"The most common cut-off. Below this, results are usually called statistically significant."],
  [0.01,"Strong evidence against H₀."],
  [0.001,"Very strong evidence against H₀."]];
 var body=rows.map(function(x){return'<tr><td>p < '+x[0]+'</td><td>'+x[1]+'</td></tr>'}).join("");
 return '<div class="tablewrap"><table class="stat" style="min-width:0"><caption>Reading a p-value</caption><thead><tr><th>Range</th><th>Common interpretation</th></tr></thead><tbody>'+body+'</tbody></table></div>'+
  '<p class="small">A p-value is not the probability that H₀ is true, and it says nothing about the size of an effect. Always report it alongside an effect size and, where possible, a confidence interval.</p>';
}
var thtml='<section id="tables"><div class="wrap"><h2>t-test, z-test and p-value tables</h2>'+
 '<p class="lead">These diagrams and tables are generated directly from the standard formulas, so you can check any value against the calculators above.</p>'+
 diagHTML+tTable()+zTable()+pTable()+
 '</div></section>';

var linksSection=document.getElementById("links");
linksSection.insertAdjacentHTML("afterend",jhtml+thtml);
})();

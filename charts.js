/* charts.js — small, dependency-free SVG chart renderers shared by the Data Visualisation page.
   Each function takes a small sample dataset and returns an SVG string. Colors use CSS custom
   properties (var(--accent) etc.) so every chart adapts automatically between day and night mode,
   the same way the rest of the site's inline SVG (e.g. the Stat Tables distribution diagrams) does. */
(function(global){
"use strict";
var PALETTE=["var(--accent)","var(--quant)","var(--qual)","var(--mixed)","var(--write)","var(--edu)"];
function col(i){return PALETTE[((i%PALETTE.length)+PALETTE.length)%PALETTE.length]}
function esc(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function scale(v,d0,d1,r0,r1){if(d1===d0)return (r0+r1)/2;return r0+(v-d0)*(r1-r0)/(d1-d0)}
function svgWrap(w,h,inner,label){return '<svg viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="xMidYMid meet" role="img" aria-label="'+esc(label||"Chart")+'">'+inner+'</svg>'}
function axis(x0,y0,x1,y1){return '<line x1="'+x0+'" y1="'+y0+'" x2="'+x1+'" y2="'+y0+'" stroke="var(--line)" stroke-width="1"/><line x1="'+x0+'" y1="'+y0+'" x2="'+x0+'" y2="'+y1+'" stroke="var(--line)" stroke-width="1"/>'}
function txt(x,y,s,opts){opts=opts||{};return '<text x="'+x+'" y="'+y+'" font-size="'+(opts.size||10)+'" fill="var(--muted)" text-anchor="'+(opts.anchor||"middle")+'"'+(opts.transform?' transform="'+opts.transform+'"':'')+'>'+esc(s)+'</text>'}

/* ---------- 1. bar / column chart (also used for histogram via opts.continuous) ---------- */
function barChart(categories,values,opts){
  opts=opts||{};var w=opts.w||320,h=opts.h||200,hor=!!opts.horizontal;
  var ML=hor?54:34,MR=10,MT=12,MB=hor?20:26,PT=w-ML-MR,PH=h-MT-MB;
  var yMin=opts.yMin!==undefined?opts.yMin:0, yMax=Math.max.apply(null,values)*1.18||1;
  var n=values.length,gap=opts.continuous?0:0.22;
  var bars="",labels="",err="";
  for(var i=0;i<n;i++){
    var v=values[i];
    if(hor){
      var slotH=PH/n, bh=slotH*(1-gap), y=MT+i*slotH+slotH*gap/2;
      var bw=scale(v,yMin,yMax,0,PT), x=ML;
      bars+='<rect x="'+x+'" y="'+y.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+bh.toFixed(1)+'" fill="'+col(opts.colorIndex!=null?opts.colorIndex:i)+'" rx="2"/>';
      labels+=txt(ML-6,y+bh/2+3,categories[i],{anchor:"end",size:9});
    } else {
      var slotW=PT/n, bw2=slotW*(1-gap), x2=ML+i*slotW+slotW*gap/2;
      var bh2=scale(v,yMin,yMax,0,PH), y2=MT+PH-bh2;
      var barColor=col(opts.continuous?(opts.colorIndex!=null?opts.colorIndex:0):(opts.colorIndex!=null?opts.colorIndex:i));
      bars+='<rect x="'+x2.toFixed(1)+'" y="'+y2.toFixed(1)+'" width="'+bw2.toFixed(1)+'" height="'+bh2.toFixed(1)+'" fill="'+barColor+'" rx="'+(opts.continuous?0:2)+'"/>';
      if(opts.errorBars&&opts.errorBars[i]){
        var lo=scale(opts.errorBars[i][0],yMin,yMax,0,PH),hi=scale(opts.errorBars[i][1],yMin,yMax,0,PH);
        var yLo=MT+PH-lo,yHi=MT+PH-hi,cx=x2+bw2/2;
        err+='<line x1="'+cx+'" y1="'+yHi+'" x2="'+cx+'" y2="'+yLo+'" stroke="var(--ink)" stroke-width="1.3"/><line x1="'+(cx-5)+'" y1="'+yHi+'" x2="'+(cx+5)+'" y2="'+yHi+'" stroke="var(--ink)"/><line x1="'+(cx-5)+'" y1="'+yLo+'" x2="'+(cx+5)+'" y2="'+yLo+'" stroke="var(--ink)"/>';
      }
      if(categories.length<=8)labels+=txt(x2+bw2/2,h-8,categories[i],{size:9});
    }
  }
  var inner=axis(ML,MT+PH,ML+PT,MT)+bars+err+labels;
  return svgWrap(w,h,inner,opts.label);
}

/* ---------- 2. line / area / density chart ---------- */
function lineChart(categories,seriesList,opts){
  opts=opts||{};var w=opts.w||320,h=opts.h||200;
  var ML=34,MR=10,MT=12,MB=22,PT=w-ML-MR,PH=h-MT-MB;
  var all=[];seriesList.forEach(function(s){all=all.concat(s.values)});
  var yMin=opts.yMin!==undefined?opts.yMin:Math.min(0,Math.min.apply(null,all));
  var yMax=Math.max.apply(null,all)*1.12||1;
  var n=categories.length;
  function px(i){return ML+(n<=1?PT/2:i*PT/(n-1))}
  function py(v){return MT+PH-scale(v,yMin,yMax,0,PH)}
  var body="";
  seriesList.forEach(function(s,si){
    var pts=s.values.map(function(v,i){return [px(i),py(v)]});
    var d="M"+pts[0][0].toFixed(1)+","+pts[0][1].toFixed(1)+" ";
    if(opts.smooth){
      for(var i=0;i<pts.length-1;i++){
        var mx=(pts[i][0]+pts[i+1][0])/2,my=(pts[i][1]+pts[i+1][1])/2;
        d+="Q"+pts[i][0].toFixed(1)+","+pts[i][1].toFixed(1)+" "+mx.toFixed(1)+","+my.toFixed(1)+" ";
      }
      d+="T"+pts[pts.length-1][0].toFixed(1)+","+pts[pts.length-1][1].toFixed(1);
    } else {
      for(var j=1;j<pts.length;j++)d+="L"+pts[j][0].toFixed(1)+","+pts[j][1].toFixed(1)+" ";
    }
    if(opts.area){
      var areaD=d+" L"+pts[pts.length-1][0].toFixed(1)+","+(MT+PH)+" L"+pts[0][0].toFixed(1)+","+(MT+PH)+" Z";
      body+='<path d="'+areaD+'" fill="'+col(si)+'" opacity="0.18" stroke="none"/>';
    }
    body+='<path d="'+d+'" fill="none" stroke="'+col(si)+'" stroke-width="2"/>';
    if(opts.markers!==false)pts.forEach(function(p){body+='<circle cx="'+p[0].toFixed(1)+'" cy="'+p[1].toFixed(1)+'" r="2.6" fill="'+col(si)+'"/>'});
  });
  var labels="";
  if(opts.showLabels!==false&&n<=8)categories.forEach(function(c,i){labels+=txt(px(i),h-6,c,{size:9})});
  return svgWrap(w,h,axis(ML,MT+PH,ML+PT,MT)+body+labels,opts.label);
}

/* ---------- 3. pie / donut chart ---------- */
function pieChart(labels,values,opts){
  opts=opts||{};var w=opts.w||320,h=opts.h||200;
  var cx=w/2,cy=h/2,R=Math.min(w,h)/2-16,inner=(opts.innerRadius||0)*R;
  var total=values.reduce(function(a,b){return a+b},0)||1,a0=-Math.PI/2,body="";
  values.forEach(function(v,i){
    var a1=a0+2*Math.PI*v/total;
    var x0=cx+R*Math.cos(a0),y0=cy+R*Math.sin(a0),x1=cx+R*Math.cos(a1),y1=cy+R*Math.sin(a1);
    var large=(a1-a0)>Math.PI?1:0;
    var d;
    if(inner>0){
      var xi0=cx+inner*Math.cos(a1),yi0=cy+inner*Math.sin(a1),xi1=cx+inner*Math.cos(a0),yi1=cy+inner*Math.sin(a0);
      d="M"+x0.toFixed(1)+","+y0.toFixed(1)+" A"+R+","+R+" 0 "+large+" 1 "+x1.toFixed(1)+","+y1.toFixed(1)+
        " L"+xi0.toFixed(1)+","+yi0.toFixed(1)+" A"+inner+","+inner+" 0 "+large+" 0 "+xi1.toFixed(1)+","+yi1.toFixed(1)+" Z";
    } else {
      d="M"+cx+","+cy+" L"+x0.toFixed(1)+","+y0.toFixed(1)+" A"+R+","+R+" 0 "+large+" 1 "+x1.toFixed(1)+","+y1.toFixed(1)+" Z";
    }
    body+='<path d="'+d+'" fill="'+col(i)+'" stroke="var(--bg)" stroke-width="1.5"/>';
    a0=a1;
  });
  if(opts.legend!==false){
    var ly=14;
    body+=labels.map(function(l,i){var row='<rect x="'+(w-96)+'" y="'+(ly+i*16-9)+'" width="9" height="9" fill="'+col(i)+'"/>'+txt(w-82,ly+i*16,l,{anchor:"start",size:9});return row}).join("");
  }
  return svgWrap(w,h,body,opts.label);
}

/* ---------- 4. scatter / bubble plot ---------- */
function scatterPlot(points,opts){
  opts=opts||{};var w=opts.w||320,h=opts.h||200;
  var ML=34,MR=10,MT=12,MB=22,PT=w-ML-MR,PH=h-MT-MB;
  var xs=points.map(function(p){return p.x}),ys=points.map(function(p){return p.y});
  var xMin=Math.min.apply(null,xs),xMax=Math.max.apply(null,xs),pad=(xMax-xMin)*0.08||1;
  var yMin=Math.min.apply(null,ys),yMax=Math.max.apply(null,ys),padY=(yMax-yMin)*0.12||1;
  xMin-=pad;xMax+=pad;yMin-=padY;yMax+=padY;
  var body=points.map(function(p){
    var cx=ML+scale(p.x,xMin,xMax,0,PT),cy=MT+PH-scale(p.y,yMin,yMax,0,PH);
    var r=opts.sized&&p.r!=null?scale(p.r,0,Math.max.apply(null,points.map(function(q){return q.r||0})),4,18):4;
    return '<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+r.toFixed(1)+'" fill="var(--accent)" opacity="0.72"/>';
  }).join("");
  if(opts.trendline){
    var nP=points.length,sx=xs.reduce(function(a,b){return a+b},0),sy=ys.reduce(function(a,b){return a+b},0);
    var sxy=0,sxx=0;points.forEach(function(p){sxy+=p.x*p.y;sxx+=p.x*p.x});
    var mB=(nP*sxy-sx*sy)/(nP*sxx-sx*sx||1), mA=(sy-mB*sx)/nP;
    var y0=mA+mB*xMin, y1=mA+mB*xMax;
    body+='<line x1="'+(ML+0)+'" y1="'+(MT+PH-scale(y0,yMin,yMax,0,PH)).toFixed(1)+'" x2="'+(ML+PT)+'" y2="'+(MT+PH-scale(y1,yMin,yMax,0,PH)).toFixed(1)+'" stroke="var(--write)" stroke-width="2" stroke-dasharray="5 3"/>';
  }
  return svgWrap(w,h,axis(ML,MT+PH,ML+PT,MT)+body,opts.label);
}

/* ---------- 5. box plot ---------- */
function boxPlot(groups,opts){
  opts=opts||{};var w=opts.w||320,h=opts.h||200;
  var ML=34,MR=10,MT=12,MB=22,PT=w-ML-MR,PH=h-MT-MB;
  var all=[];groups.forEach(function(g){all.push(g.min,g.max)});
  var yMin=Math.min.apply(null,all),yMax=Math.max.apply(null,all),padd=(yMax-yMin)*0.08||1;
  yMin-=padd;yMax+=padd;
  var n=groups.length,slot=PT/n,bw=Math.min(44,slot*0.5);
  function py(v){return MT+PH-scale(v,yMin,yMax,0,PH)}
  var body="",labels="";
  groups.forEach(function(g,i){
    var cx=ML+slot*i+slot/2;
    body+='<line x1="'+cx+'" y1="'+py(g.min).toFixed(1)+'" x2="'+cx+'" y2="'+py(g.max).toFixed(1)+'" stroke="var(--muted)"/>';
    body+='<line x1="'+(cx-bw/4)+'" y1="'+py(g.min).toFixed(1)+'" x2="'+(cx+bw/4)+'" y2="'+py(g.min).toFixed(1)+'" stroke="var(--muted)"/>';
    body+='<line x1="'+(cx-bw/4)+'" y1="'+py(g.max).toFixed(1)+'" x2="'+(cx+bw/4)+'" y2="'+py(g.max).toFixed(1)+'" stroke="var(--muted)"/>';
    body+='<rect x="'+(cx-bw/2).toFixed(1)+'" y="'+py(g.q3).toFixed(1)+'" width="'+bw+'" height="'+(py(g.q1)-py(g.q3)).toFixed(1)+'" fill="'+col(i)+'" opacity="0.35" stroke="'+col(i)+'"/>';
    body+='<line x1="'+(cx-bw/2)+'" y1="'+py(g.median).toFixed(1)+'" x2="'+(cx+bw/2)+'" y2="'+py(g.median).toFixed(1)+'" stroke="'+col(i)+'" stroke-width="2.4"/>';
    labels+=txt(cx,h-6,g.label,{size:9});
  });
  return svgWrap(w,h,axis(ML,MT+PH,ML+PT,MT)+body+labels,opts.label);
}

/* ---------- 6. heatmap ---------- */
function heatmap(matrix,rowLabels,colLabels,opts){
  opts=opts||{};var w=opts.w||320,h=opts.h||200;
  var ML=opts.labels===false?6:56,MT=opts.labels===false?6:18,MR=6,MB=6;
  var rows=matrix.length,cols=matrix[0].length,PT=w-ML-MR,PH=h-MT-MB;
  var cw=PT/cols,ch=PH/rows,flat=[].concat.apply([],matrix);
  var vMin=Math.min.apply(null,flat),vMax=Math.max.apply(null,flat);
  var body="",labels="";
  for(var r=0;r<rows;r++){
    if(opts.labels!==false)labels+=txt(ML-6,MT+r*ch+ch/2+3,rowLabels[r],{anchor:"end",size:8});
    for(var c=0;c<cols;c++){
      var op=scale(matrix[r][c],vMin,vMax,0.12,1);
      body+='<rect x="'+(ML+c*cw).toFixed(1)+'" y="'+(MT+r*ch).toFixed(1)+'" width="'+(cw-1.5).toFixed(1)+'" height="'+(ch-1.5).toFixed(1)+'" fill="var(--accent)" opacity="'+op.toFixed(2)+'" rx="1.5"/>';
    }
  }
  if(opts.labels!==false)for(var c2=0;c2<cols;c2++)labels+=txt(ML+c2*cw+cw/2,MT-5,colLabels[c2],{size:8});
  return svgWrap(w,h,body+labels,opts.label);
}

/* ---------- 7. radar chart ---------- */
function radarChart(axes,seriesList,opts){
  opts=opts||{};var w=opts.w||320,h=opts.h||220;
  var cx=w/2,cy=h/2+4,R=Math.min(w,h)/2-28,n=axes.length;
  function pt(i,frac){var ang=-Math.PI/2+i*2*Math.PI/n;return [cx+R*frac*Math.cos(ang),cy+R*frac*Math.sin(ang)]}
  var spokes="",ringLabels="";
  for(var i=0;i<n;i++){
    var p=pt(i,1);
    spokes+='<line x1="'+cx+'" y1="'+cy+'" x2="'+p[0].toFixed(1)+'" y2="'+p[1].toFixed(1)+'" stroke="var(--line)"/>';
    var lp=pt(i,1.18);
    ringLabels+=txt(lp[0],lp[1]+3,axes[i],{size:9});
  }
  [0.33,0.66,1].forEach(function(f){
    var poly=[];for(var i=0;i<n;i++)poly.push(pt(i,f).join(","));
    spokes+='<polygon points="'+poly.join(" ")+'" fill="none" stroke="var(--line)" stroke-dasharray="2 2"/>';
  });
  var body=seriesList.map(function(s,si){
    var poly=s.values.map(function(v,i){return pt(i,v/100).join(",")});
    return '<polygon points="'+poly.join(" ")+'" fill="'+col(si)+'" opacity="0.22" stroke="'+col(si)+'" stroke-width="2"/>';
  }).join("");
  return svgWrap(w,h,spokes+body+ringLabels,opts.label);
}

/* ---------- 8. treemap (simple row-based slice-and-dice) ---------- */
function treemap(nodes,opts){
  opts=opts||{};var w=opts.w||320,h=opts.h||200;
  var sorted=nodes.slice().sort(function(a,b){return b.value-a.value});
  var total=sorted.reduce(function(a,b){return a+b.value},0)||1;
  var rows=Math.max(1,Math.round(Math.sqrt(sorted.length)));
  var perRow=Math.ceil(sorted.length/rows), body="", idx=0;
  var rowTotals=[];
  for(var r=0;r<rows;r++){
    var slice=sorted.slice(idx,idx+perRow);
    rowTotals.push(slice.reduce(function(a,b){return a+b.value},0));
    idx+=perRow;
  }
  var yCursor=0; idx=0;
  for(var r2=0;r2<rows;r2++){
    var slice=sorted.slice(idx,idx+perRow);
    var rowH=h*(rowTotals[r2]/total);
    var xCursor=0, rowTotal=rowTotals[r2]||1;
    slice.forEach(function(node,ci){
      var cw=w*(node.value/rowTotal);
      body+='<rect x="'+xCursor.toFixed(1)+'" y="'+yCursor.toFixed(1)+'" width="'+Math.max(0,cw-2).toFixed(1)+'" height="'+Math.max(0,rowH-2).toFixed(1)+'" fill="'+col(idx+ci)+'" opacity="0.8" rx="2"/>';
      if(cw>44&&rowH>20)body+=txt(xCursor+cw/2,yCursor+rowH/2+3,node.name,{size:9,anchor:"middle"}).replace('fill="var(--muted)"','fill="var(--bg)"');
      xCursor+=cw;
    });
    yCursor+=rowH;
    idx+=perRow;
  }
  return svgWrap(w,h,body,opts.label);
}

/* ---------- 9. waterfall chart ---------- */
function waterfallChart(categories,values,opts){
  /* values: array where opts.totals (indices) are drawn from 0; others are floating deltas */
  opts=opts||{};var w=opts.w||320,h=opts.h||200,totals=opts.totals||[0,values.length-1];
  var ML=34,MR=10,MT=12,MB=24,PT=w-ML-MR,PH=h-MT-MB;
  var running=0, bars=[], cum=0;
  values.forEach(function(v,i){
    if(totals.indexOf(i)>-1){bars.push({from:0,to:v,isTotal:true});cum=v;}
    else{bars.push({from:cum,to:cum+v,isTotal:false});cum+=v;}
  });
  var allVals=[0].concat(bars.map(function(b){return Math.max(b.from,b.to)}));
  var yMax=Math.max.apply(null,allVals)*1.15||1;
  var n=values.length,slotW=PT/n,bw=slotW*0.6;
  function py(v){return MT+PH-scale(v,0,yMax,0,PH)}
  var body="",labels="",connect="";
  bars.forEach(function(b,i){
    var x=ML+i*slotW+slotW*0.2;
    var y=py(Math.max(b.from,b.to)),hgt=Math.abs(py(b.from)-py(b.to));
    var color=b.isTotal?"var(--accent-deep)":(b.to>=b.from?"var(--mixed)":"var(--write)");
    body+='<rect x="'+x.toFixed(1)+'" y="'+y.toFixed(1)+'" width="'+bw.toFixed(1)+'" height="'+Math.max(1,hgt).toFixed(1)+'" fill="'+color+'" rx="2"/>';
    if(i<bars.length-1)connect+='<line x1="'+(x+bw).toFixed(1)+'" y1="'+py(b.to).toFixed(1)+'" x2="'+(x+bw+slotW*0.2).toFixed(1)+'" y2="'+py(b.to).toFixed(1)+'" stroke="var(--line)" stroke-dasharray="2 2"/>';
    labels+=txt(x+bw/2,h-8,categories[i],{size:8.5});
  });
  return svgWrap(w,h,axis(ML,MT+PH,ML+PT,MT)+connect+body+labels,opts.label);
}

/* ---------- 10. funnel chart ---------- */
function funnelChart(stages,values,opts){
  opts=opts||{};var w=opts.w||320,h=opts.h||200,MT=10,MB=10,n=values.length;
  var segH=(h-MT-MB)/n, maxV=values[0]||1, body="",labels="";
  for(var i=0;i<n;i++){
    var topW=(w-40)*(values[i]/maxV), botW=(w-40)*((values[i+1]!=null?values[i+1]:values[i]*0.82)/maxV);
    var yTop=MT+i*segH, yBot=MT+(i+1)*segH;
    var x1=(w-topW)/2, x2=(w+topW)/2, x3=(w+botW)/2, x4=(w-botW)/2;
    body+='<path d="M'+x1.toFixed(1)+','+yTop.toFixed(1)+' L'+x2.toFixed(1)+','+yTop.toFixed(1)+' L'+x3.toFixed(1)+','+yBot.toFixed(1)+' L'+x4.toFixed(1)+','+yBot.toFixed(1)+' Z" fill="'+col(i)+'" opacity="0.82"/>';
    labels+=txt(w/2,yTop+segH/2+3,stages[i],{size:9}).replace('fill="var(--muted)"','fill="var(--bg)"');
  }
  return svgWrap(w,h,body+labels,opts.label);
}

/* ---------- 11. population pyramid ---------- */
function populationPyramid(ageGroups,male,female,opts){
  opts=opts||{};var w=opts.w||320,h=opts.h||220;
  var ML=36,MR=36,MT=12,MB=10,GUT=22,PT=w-ML-MR-GUT,PH=h-MT-MB,n=ageGroups.length;
  var maxV=Math.max.apply(null,male.concat(female))*1.1||1,half=PT/2;
  var cxL=ML+half, cxR=ML+half+GUT; // left block ends at cxL, right block starts at cxR, label sits in the gutter between
  var slotH=PH/n, body="",labels="";
  for(var i=0;i<n;i++){
    var y=MT+i*slotH, bh=slotH*0.72, yOff=y+slotH*0.14;
    var mw=scale(male[i],0,maxV,0,half), fw=scale(female[i],0,maxV,0,half);
    body+='<rect x="'+(cxL-mw).toFixed(1)+'" y="'+yOff.toFixed(1)+'" width="'+mw.toFixed(1)+'" height="'+bh.toFixed(1)+'" fill="var(--quant)"/>';
    body+='<rect x="'+cxR.toFixed(1)+'" y="'+yOff.toFixed(1)+'" width="'+fw.toFixed(1)+'" height="'+bh.toFixed(1)+'" fill="var(--qual)"/>';
    labels+=txt((cxL+cxR)/2,yOff+bh/2+3,ageGroups[i],{size:8});
  }
  return svgWrap(w,h,body+labels,opts.label);
}

/* ---------- 12. choropleth map (SCHEMATIC — abstract regions, not a real geographic map) ---------- */
var CHORO_SHAPES=[
  [[10,10],[70,4],[90,40],[60,66],[14,56]],
  [[95,8],[150,14],[146,54],[110,64],[90,40]],
  [[155,10],[210,18],[206,50],[160,58]],
  [[12,62],[62,70],[70,112],[30,128],[6,100]],
  [[72,70],[112,66],[118,118],[78,124]],
  [[120,66],[168,62],[176,108],[130,120]],
  [[176,56],[212,54],[224,100],[182,112]],
  [[8,132],[66,130],[74,176],[20,182]],
  [[78,128],[132,124],[138,172],[84,178]]
];
function choropleth(regionNames,values,opts){
  opts=opts||{};var w=opts.w||230,h=opts.h||196;
  var vMin=Math.min.apply(null,values),vMax=Math.max.apply(null,values);
  var body="";
  CHORO_SHAPES.forEach(function(poly,i){
    if(i>=values.length)return;
    var op=scale(values[i],vMin,vMax,0.18,1);
    var pts=poly.map(function(p){return p[0]+","+p[1]}).join(" ");
    var cx=poly.reduce(function(a,p){return a+p[0]},0)/poly.length, cy=poly.reduce(function(a,p){return a+p[1]},0)/poly.length;
    body+='<polygon points="'+pts+'" fill="var(--accent)" opacity="'+op.toFixed(2)+'" stroke="var(--bg)" stroke-width="2"/>';
    if(opts.labels!==false)body+=txt(cx,cy+3,regionNames[i],{size:8}).replace('fill="var(--muted)"','fill="var(--ink)"');
  });
  return svgWrap(w,h,body,opts.label||"Schematic choropleth map (illustrative regions, not a real geography)");
}

/* ---------- 13. sankey diagram (simple two-column flow) ---------- */
function sankeyDiagram(leftNodes,rightNodes,links,opts){
  opts=opts||{};var w=opts.w||340,h=opts.h||220,MT=16,MB=16,nodeW=14;
  var PH=h-MT-MB;
  function totals(nodes,key){return nodes.map(function(n){return links.filter(function(l){return l[key]===n}).reduce(function(a,l){return a+l.value},0)})}
  var leftTotals=totals(leftNodes,"from"), rightTotals=totals(rightNodes,"to");
  var grand=leftTotals.reduce(function(a,b){return a+b},0)||1;
  var gap=6;
  function layout(nodes,totalsArr){
    var y=MT,out=[];
    nodes.forEach(function(n,i){var hgt=(totalsArr[i]/grand)*(PH-gap*(nodes.length-1));out.push({name:n,y0:y,y1:y+hgt});y+=hgt+gap;});
    return out;
  }
  var L=layout(leftNodes,leftTotals), R=layout(rightNodes,rightTotals);
  var leftCursor={}, rightCursor={};
  leftNodes.forEach(function(n,i){leftCursor[n]=L[i].y0});
  rightNodes.forEach(function(n,i){rightCursor[n]=R[i].y0});
  var ribbons="";
  links.forEach(function(l,li){
    var li_=leftNodes.indexOf(l.from), ri=rightNodes.indexOf(l.to);
    var hgt=(l.value/grand)*(PH-gap*(leftNodes.length-1));
    var y0=leftCursor[l.from]; leftCursor[l.from]+=hgt;
    var y1=rightCursor[l.to]; rightCursor[l.to]+=hgt;
    var x0=nodeW, x1=w-nodeW, mx=(x0+x1)/2;
    var d="M"+x0+","+y0.toFixed(1)+" C"+mx+","+y0.toFixed(1)+" "+mx+","+y1.toFixed(1)+" "+x1+","+y1.toFixed(1)+
      " L"+x1+","+(y1+hgt).toFixed(1)+" C"+mx+","+(y1+hgt).toFixed(1)+" "+mx+","+(y0+hgt).toFixed(1)+" "+x0+","+(y0+hgt).toFixed(1)+" Z";
    ribbons+='<path d="'+d+'" fill="'+col(li_)+'" opacity="0.45"/>';
  });
  var nodesHTML=L.map(function(n,i){return '<rect x="0" y="'+n.y0.toFixed(1)+'" width="'+nodeW+'" height="'+(n.y1-n.y0).toFixed(1)+'" fill="'+col(i)+'"/>'+txt(nodeW+4,(n.y0+n.y1)/2+3,n.name,{anchor:"start",size:9})}).join("")+
    R.map(function(n){return '<rect x="'+(w-nodeW)+'" y="'+n.y0.toFixed(1)+'" width="'+nodeW+'" height="'+(n.y1-n.y0).toFixed(1)+'" fill="var(--muted)"/>'+txt(w-nodeW-4,(n.y0+n.y1)/2+3,n.name,{anchor:"end",size:9})}).join("");
  return svgWrap(w,h,ribbons+nodesHTML,opts.label);
}

/* ---------- 14. error bar chart (point + whisker, distinct from a bar) ---------- */
function errorBarChart(categories,means,errs,opts){
  opts=opts||{};var w=opts.w||320,h=opts.h||200;
  var ML=34,MR=10,MT=12,MB=22,PT=w-ML-MR,PH=h-MT-MB,n=means.length;
  var lo=means.map(function(m,i){return m-errs[i]}), hi=means.map(function(m,i){return m+errs[i]});
  var yMin=Math.min.apply(null,lo)*0.9, yMax=Math.max.apply(null,hi)*1.1;
  var slot=PT/n, body="",labels="";
  function py(v){return MT+PH-scale(v,yMin,yMax,0,PH)}
  for(var i=0;i<n;i++){
    var cx=ML+slot*i+slot/2;
    body+='<line x1="'+cx+'" y1="'+py(lo[i]).toFixed(1)+'" x2="'+cx+'" y2="'+py(hi[i]).toFixed(1)+'" stroke="var(--ink)" stroke-width="1.4"/>';
    body+='<line x1="'+(cx-7)+'" y1="'+py(lo[i]).toFixed(1)+'" x2="'+(cx+7)+'" y2="'+py(lo[i]).toFixed(1)+'" stroke="var(--ink)"/>';
    body+='<line x1="'+(cx-7)+'" y1="'+py(hi[i]).toFixed(1)+'" x2="'+(cx+7)+'" y2="'+py(hi[i]).toFixed(1)+'" stroke="var(--ink)"/>';
    body+='<circle cx="'+cx+'" cy="'+py(means[i]).toFixed(1)+'" r="4.5" fill="var(--accent)"/>';
    labels+=txt(cx,h-6,categories[i],{size:9});
  }
  return svgWrap(w,h,axis(ML,MT+PH,ML+PT,MT)+body+labels,opts.label);
}

global.Charts={barChart:barChart,lineChart:lineChart,pieChart:pieChart,scatterPlot:scatterPlot,boxPlot:boxPlot,
  heatmap:heatmap,radarChart:radarChart,treemap:treemap,waterfallChart:waterfallChart,funnelChart:funnelChart,
  populationPyramid:populationPyramid,choropleth:choropleth,sankeyDiagram:sankeyDiagram,errorBarChart:errorBarChart};
})(window);

/*! UKB Ridge7 | Browser + Node | No dependencies or network calls */
(function(root){
'use strict';
const model={
  "model": "Ridge7",
  "features": [
    "SBP",
    "hba1c",
    "TG",
    "HDL_C",
    "Creatinine",
    "ALT",
    "WHR"
  ],
  "units": [
    "mmHg",
    "mmol/mol",
    "mmol/L",
    "mmol/L",
    "µmol/L",
    "U/L",
    "ratio"
  ],
  "classes": [
    "LRO",
    "RDO",
    "HGO",
    "HTO",
    "DHO"
  ],
  "names": [
    "Low-risk obesity",
    "Renal-dominant obesity",
    "Hyperglycaemic obesity",
    "Hypertensive obesity",
    "Dyslipidaemic-hepatic obesity"
  ],
  "lower": [
    107.0,
    26.9,
    0.644,
    0.723,
    45.5,
    9.04,
    0.731707317073171
  ],
  "upper": [
    195.0,
    76.6,
    6.358,
    2.187,
    124.367999999999,
    89.9880000000002,
    1.12068965517241
  ],
  "mean": [
    144.024469142312,
    38.3814225160728,
    2.12847803557304,
    1.27841483967794,
    73.6343159389133,
    28.2445316283692,
    0.923358383545451
  ],
  "sd": [
    18.3491423250068,
    8.02762665763598,
    1.09795868745779,
    0.302790448957153,
    15.2393747912796,
    14.7560306695834,
    0.0867510432282043
  ],
  "intercepts": [
    46.320775134668395,
    73.21396115082919,
    -172.04346256541487,
    55.70719800845911,
    -3.19847172882731
  ],
  "coefficients": [
    [
      -45.34562873949582,
      -43.86022332695545,
      -35.12371547451015,
      38.14243044407133,
      -32.857462704999705,
      -37.86231503960247,
      -60.433286592885416
    ],
    [
      -15.870346556523899,
      -36.15563019623238,
      -19.188503184943563,
      -20.679604228030858,
      50.34649249825821,
      -14.802869568706084,
      32.24718717797493
    ],
    [
      -1.296746821345561,
      147.2215663304525,
      9.345836094637304,
      -28.26839877304459,
      -4.4011662075189335,
      13.993986227455926,
      29.486378307384435
    ],
    [
      61.684101057795026,
      -35.21078367339473,
      -26.370436446953903,
      42.03221221363393,
      -21.288528051566377,
      -22.322915727160453,
      -24.044014097108036
    ],
    [
      0.8286210595700347,
      -31.994929133869963,
      71.33681901177033,
      -31.226639656629338,
      8.200664465827169,
      60.994114108013314,
      22.743735204634163
    ]
  ]
};
const labels={
  "LRO": {
    "zh": "低风险型肥胖",
    "color": "#377EB8",
    "enText": "This group had lower average systolic blood pressure, waist-to-hip ratio and triglycerides than the other groups. Individual risk still varies.",
    "zhText": "该组的平均收缩压、腰臀比及甘油三酯均低于其他组。个体风险仍有差异。",
    "en": "Low-risk obesity"
  },
  "RDO": {
    "zh": "肾脏主导型肥胖",
    "color": "#984EA3",
    "enText": "This group had the highest mean serum creatinine concentration. Subtype assignment alone cannot establish kidney disease.",
    "zhText": "该组平均血清肌酐最高。仅凭分型无法判断是否患有肾脏疾病。",
    "en": "Renal-dominant obesity"
  },
  "HGO": {
    "zh": "高血糖型肥胖",
    "color": "#E41A1C",
    "enText": "This group had the highest mean HbA1c. Diabetes diagnosis requires a separate clinical assessment.",
    "zhText": "该组平均糖化血红蛋白最高。糖尿病诊断需另行临床评估。",
    "en": "Hyperglycaemic obesity"
  },
  "HTO": {
    "zh": "高血压型肥胖",
    "color": "#FF7F00",
    "enText": "This group had the highest mean systolic blood pressure. A subtype assignment does not establish a diagnosis of hypertension.",
    "zhText": "该组平均收缩压最高。归入该亚型不能作为高血压的诊断依据。",
    "en": "Hypertensive obesity"
  },
  "DHO": {
    "zh": "血脂异常与肝脏型肥胖",
    "color": "#4DAF4A",
    "enText": "This group had the highest mean triglyceride and ALT concentrations. Liver disease requires a separate clinical assessment.",
    "zhText": "该组平均甘油三酯及丙氨酸氨基转移酶最高。肝脏疾病需另行临床评估。",
    "en": "Dyslipidaemic-hepatic obesity"
  }
};
const release='UKB-Ridge7-v2';
function freeze(o){Object.values(o).forEach(v=>{if(v && typeof v==='object')freeze(v)});return Object.freeze(o)}
freeze(model);freeze(labels);
const positive=(x,k)=>{
 if(typeof x==='string' && /^[+]?(?:\d+\.?\d*|\.\d+)(?:[Ee][+-]?\d+)?$/.test(x.trim()))x=Number(x);
 if(typeof x!=='number'|| !Number.isFinite(x)||x<=0)throw new RangeError(k+': positive finite number required');
 return x;
};
function ratio(waist,hip){return positive(positive(waist,'waist')/positive(hip,'hip'),'WHR')}
function bmi(heightCm,weightKg){return positive(positive(weightKg,'weight')/(positive(heightCm,'height')/100)**2,'BMI')}
// Unit options apply only to the four lab inputs with selectable units.
function predict(record,units={}){
 if(!record||typeof record!=='object'||Array.isArray(record))throw new TypeError('Use a named record');
 if(!units||typeof units!=='object'||Array.isArray(units))throw new TypeError('Use named unit options');
 for(const k of Object.keys(units)) if(!model.features.includes(k))throw new Error('Unknown unit key '+k);
 const raw=model.features.map((k,i)=>{
  const x=positive(record[k],k);
  if(!Object.prototype.hasOwnProperty.call(units,k)||units[k]===model.units[i])return x;
  if(k==='hba1c' && units[k]==='%')return positive((x-2.15)*10.929,k);
  if(k==='TG' && units[k]==='mg/dL')return x/88.57;
  if(k==='HDL_C' && units[k]==='mg/dL')return x/38.67;
  if(k==='Creatinine' && units[k]==='mg/dL')return positive(x*88.4,k);
  if(k==='Creatinine' && ['μmol/L','umol/L'].includes(units[k]))return x;
  throw new Error(k+': unsupported unit');
 });
 const clipped=[],x=raw.map((v,i)=>{
  const w=Math.min(model.upper[i],Math.max(model.lower[i],v));
  if(v!==w)clipped.push(model.features[i]);return w;
 });
 const z=x.map((v,i)=>(v-model.mean[i])/model.sd[i]);
 const logits=model.coefficients.map((row,j)=>model.intercepts[j]+row.reduce((a,w,i)=>a+w*z[i],0));
 const peak=Math.max(...logits),exp=logits.map(t=>Math.exp(t-peak)),sum=exp.reduce((a,b)=>a+b,0);
 const weights=exp.map(v=>v/sum),subtype=model.classes[logits.indexOf(peak)];
 const scores=Object.fromEntries(model.classes.map((k,i)=>[k,weights[i]]));
 return {release,subtype,scores,clipped,raw,x,z,logits};
}
const csvHeader=Object.freeze(['ID','SBP','HbA1c','TG','HDL-C','Creatinine','ALT','WHR']);
function predictRows(header,rows){
 if(!Array.isArray(header)||!Array.isArray(rows)||rows.length===0)throw new Error('Header and data rows required');
 const h=header.map(k=>String(k).replace(/^\uFEFF/,'').trim()).map(k=>k==='hba1c'?'HbA1c':k==='HDL_C'?'HDL-C':k);
 const ix=csvHeader.map(k=>h.indexOf(k));
 if(h.length!==8||ix.includes(-1))throw new Error('Expected '+csvHeader.join(','));
 return rows.map((row,j)=>{
  try{
   if(!Array.isArray(row)||row.length!==8)throw new Error('Expected 8 cells');
   const ID=row[ix[0]];
   if(typeof ID!=='string'||!ID.trim()||/^[\s]*[=+@-]|[\x00-\x1f]/.test(ID))throw new Error('Use a safe nonempty text ID');
   const obj=Object.fromEntries(model.features.map((k,i)=>[k,row[ix[i+1]]]));
   const {subtype,clipped}=predict(obj);return {ID,subtype,clipped};
  }catch(e){throw new Error('CSV row '+(j+2)+' · '+e.message)}
 });
}
// Use a CSV library in the host application. Keep IDs as strings and export only two columns.
function outputCSV(results){
 const quote=s=>'"'+String(s).replace(/"/g,'""')+'"';
 return ['ID,subtype',...results.map(r=>quote(r.ID)+','+r.subtype)].join('\r\n')+'\r\n';
}
const api=Object.freeze({release,model,labels,predict,ratio,bmi,csvHeader,predictRows,outputCSV});
if(typeof module==='object' && module.exports)module.exports=api;
else root.ObesityRidge7=api;
})(globalThis);

/**
 * Obesity Subtype Calculator v3 — Clinical Names + Auto-calc WHR/BMI
 */
(function () {
  "use strict";

  // ═══════════ i18n ═══════════
  const I18N = {
    en: {
      title: "Obesity Subtype Calculator",
      formTitle: "Clinical Measurements",
      fillDemo: "Fill sample data",
      clearBtn: "Clear",
      label_SBP: "Systolic BP (SBP)",
      label_hba1c: "Glycated Hemoglobin (HbA1c)",
      label_TG: "Triglycerides (TG)",
      label_HDL_C: "HDL Cholesterol (HDL-C)",
      label_Creatinine: "Creatinine",
      label_ALT: "Alanine Transaminase (ALT)",
      label_Waist: "Waist circumference",
      label_Hip: "Hip circumference",
      label_WHR: "Waist-to-Hip Ratio (WHR)",
      whrModeAuto: "Auto",
      whrModeManual: "Direct",
      label_Height: "Height",
      label_Weight: "Weight",
      label_BMI: "BMI",
      bodyTitle: "BMI Calculator",
      clearBMI: "Clear",
      bmiWarn: "BMI below 30 kg/m² is outside the intended population.",
      ph_SBP: "e.g. 130",
      ph_hba1c: "e.g. 40",
      ph_WHR: "Auto-calculated",
      ph_WHR_manual: "e.g. 0.92",
      ph_BMI: "Auto-calculated",
      ph_TG: "e.g. 1.7",
      ph_HDL_C: "e.g. 1.3",
      ph_Creatinine: "e.g. 75",
      ph_ALT: "e.g. 25",
      ph_Waist: "e.g. 100",
      ph_Hip: "e.g. 105",
      ph_Waist_disabled: "Locked: WHR",
      ph_Hip_disabled: "Locked: WHR",
      ph_Height: "e.g. 170",
      ph_Weight: "e.g. 95",
      hardLimitMsg: "Enter a positive measurement and check its unit.",
      softWarnMsg: "Value clipped to the model limit. Check the unit.",
      fillHint: "Please complete all required fields above. WHR will be calculated automatically.",
      fillHintManual: "Please complete all required fields above, including WHR.",
      btnCalc: "Calculate",
      predictedSubtype: "Predicted Subtype",
      confidence: "Assignment score",
      margin: "Top two gap",
      probDist: "Assignment scores",
      viewScores: "Detailed Scores",
      subtype: "Subtype",
      probability: "Assignment score",
      score: "Linear score",
      disclaimer: "For research in adults with BMI ≥ 30 kg/m². All seven measurements are required. Enter WHR directly or calculate it from waist and hip circumference. BMI only checks eligibility. Scores describe relative fit, not disease probability. Do not use for diagnosis, risk assessment or treatment decisions.",
      batchTitle: "Batch CSV Prediction",
      batchDesc: "Upload a CSV with ID and seven raw UKB-unit indicators. The browser will generate a two-column result CSV locally.",
      batchInput: "Input: ID, SBP, HbA1c, TG, HDL-C, Creatinine, ALT, WHR",
      batchOutput: "Output: ID, subtype",
      viewExampleInput: "View example input",
      viewExampleOutput: "View example output",
      batchGuide: "Input guide",
      exampleInputTitle: "Example input CSV",
      exampleOutputTitle: "Example output CSV",
      batchGuideTitle: "CSV input guide",
      uploadCsv: "Upload CSV",
      dropTitle: "Drop CSV here",
      dropHint: "or click to choose a file",
      batchStatusIdle: "No CSV selected.",
      batchStatusWorking: "Processing CSV locally...",
      batchStatusReady: "Processed {n} rows. Preview or download the result.",
      batchClipped: "Processed {n} rows. Values were clipped in {clipped} rows. Check units before downloading.",
      batchStatusError: "CSV error: {msg}",
      previewResult: "Preview result",
      downloadResult: "Download result CSV",
      clearBatch: "Clear CSV",
      resultPreviewTitle: "Prediction result preview",
      batchInvalidValue: "Check the CSV format and units.",
      methTitle: "Methodology",
      methFlow: "Calculation Steps",
      methStep1: "Convert units and clip each value to its UK Biobank 1st and 99th percentile limits.",
      methStep2: "Standardise with fixed parameters: z = (x − μ) / σ.",
      methStep3: "Calculate each linear score: sₖ = β₀ₖ + Σ βᵢₖ · zᵢ.",
      methStep4: "Apply softmax and select the highest scoring subtype before rounding.",
      methModel: "Model Information",
      methM1: "Model: Multinomial ridge regression",
      methM2: "Development data: UK Biobank",
      methM3: "Features: 7 routine clinical variables",
      methM4: "Five subtypes: LRO, RDO, HGO, HTO and DHO",
      methM5: "Privacy: All computation runs locally in the browser",
      methCoeff: "Ridge Regression Coefficients",
      tabCoeff: "Coefficients Table",
      viewDefs: "View Subtype Definitions",
      modalTitle: "Obesity Subtype Definitions",
      tabDefs: "Subtype Definitions",
      methCoeffNote: "Coefficients are rounded for display only. Calculations use full precision.",
      methRidge: "This revision corrects the HDL cholesterol source field, reselects the study population and updates the classifier. Recalculate earlier results from the original measurements.",
      licenseTitle: "License",
      licenseIntro: 'This work is licensed under a <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-navy-700 underline underline-offset-2">Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International License</a> (CC BY-NC-ND). By accessing the material through this website, you are confirming that you agree that your use of the material is subject to these licence terms.',
      licensePersonalUse: "Please note that the use of this webtool is limited to personal, non-commercial use.",
      licenseFreeTo: "You are free to:",
      licenseShare: "Share — copy and redistribute the material in any medium or format",
      licenseIrrevocable: "The licensor cannot revoke these freedoms as long as you follow the license terms.",
      licenseTermsTitle: "Under the following terms:",
      licenseBY: "BY = Attribution — You must give appropriate credit, provide a link to the license, and indicate if changes were made. You may do so in any reasonable manner, but not in any way that suggests the licensor endorses you or your use.",
      licenseNC: "NC = NonCommercial — You may not use the material for commercial purposes.",
      licenseND: "ND = NoDerivatives — If you remix, transform, or build upon the material, you may not distribute the modified material.",
      licenseFullTerms: 'For the full licence terms, please visit: <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-navy-700 underline underline-offset-2">https://creativecommons.org/licenses/by-nc-nd/4.0/</a>.',
      licenseResearchDisclaimer: "This webtool is intended for research use only and is not designed or validated for clinical diagnosis, treatment decisions or individual medical risk assessment. If you have any health concerns or clinical conditions, please consult a qualified healthcare professional and follow medical advice.",
    },
    zh: {
      title: "肥胖亚型预测计算器",
      formTitle: "临床指标输入",
      fillDemo: "填充示例数据",
      clearBtn: "清空",
      label_SBP: "收缩压 (SBP)",
      label_hba1c: "糖化血红蛋白 (HbA1c)",
      label_TG: "甘油三酯 (TG)",
      label_HDL_C: "高密度脂蛋白胆固醇 (HDL-C)",
      label_Creatinine: "肌酐 (Creatinine)",
      label_ALT: "谷丙转氨酶 (ALT)",
      label_Waist: "腰围",
      label_Hip: "臀围",
      label_WHR: "腰臀比 (WHR)",
      whrModeAuto: "自动",
      whrModeManual: "直接输入",
      label_Height: "身高",
      label_Weight: "体重",
      label_BMI: "BMI",
      bodyTitle: "BMI 计算器",
      clearBMI: "清空",
      bmiWarn: "BMI 低于 30 kg/m²，超出模型适用范围。",
      ph_SBP: "例如 130",
      ph_hba1c: "例如 40",
      ph_WHR: "自动计算",
      ph_WHR_manual: "例如 0.92",
      ph_BMI: "自动计算",
      ph_TG: "例如 1.7",
      ph_HDL_C: "例如 1.3",
      ph_Creatinine: "例如 75",
      ph_ALT: "例如 25",
      ph_Waist: "例如 100",
      ph_Hip: "例如 105",
      ph_Waist_disabled: "已锁定：WHR",
      ph_Hip_disabled: "已锁定：WHR",
      ph_Height: "例如 170",
      ph_Weight: "例如 95",
      hardLimitMsg: "请填写正数并核对单位。",
      softWarnMsg: "计算时已按模型界值截尾，请核对单位。",
      fillHint: "请完整填写上方所需指标。WHR 将自动计算。",
      fillHintManual: "请完整填写上方所需指标，包括 WHR。",
      btnCalc: "计算结果",
      predictedSubtype: "预测亚型",
      confidence: "分配分数",
      margin: "前两名分差",
      probDist: "分配分数",
      viewScores: "详细得分",
      subtype: "亚型",
      probability: "分配分数",
      score: "线性得分",
      disclaimer: "本工具仅供 BMI ≥ 30 kg/m² 的成人研究使用。七项指标均必填，腰臀比可直接输入或由腰围和臀围计算。BMI 仅用于核对适用范围。分配分数反映相对匹配程度，不代表患病概率，不能用于诊断、个体风险评估或治疗决策。",
      batchTitle: "批量 CSV 预测",
      batchDesc: "上传一个包含 ID 和 7 个 UKB 单位原始指标的 CSV，浏览器会在本地生成两列结果 CSV。",
      batchInput: "输入：ID, SBP, HbA1c, TG, HDL-C, Creatinine, ALT, WHR",
      batchOutput: "输出：ID, subtype",
      viewExampleInput: "查看示例输入",
      viewExampleOutput: "查看示例输出",
      batchGuide: "指标说明",
      exampleInputTitle: "示例输入 CSV",
      exampleOutputTitle: "示例输出 CSV",
      batchGuideTitle: "CSV 输入指标说明",
      uploadCsv: "上传 CSV",
      dropTitle: "拖拽 CSV 到这里",
      dropHint: "或点击选择文件",
      batchStatusIdle: "尚未选择 CSV。",
      batchStatusWorking: "正在本地处理 CSV...",
      batchStatusReady: "已处理 {n} 行。可预览或下载结果。",
      batchClipped: "已处理 {n} 行，其中 {clipped} 行有指标按界值截尾，请核对单位后下载。",
      batchStatusError: "CSV 错误：{msg}",
      previewResult: "预览结果",
      downloadResult: "下载结果 CSV",
      clearBatch: "清空 CSV",
      resultPreviewTitle: "预测结果预览",
      batchInvalidValue: "请检查 CSV 格式和单位。",
      methTitle: "方法学说明",
      methFlow: "计算流程",
      methStep1: "统一单位，按建模人群各指标的第 1 和第 99 百分位数截尾。",
      methStep2: "使用固定均值和标准差进行标准化：z = (x − μ) / σ。",
      methStep3: "计算各亚型线性得分：sₖ = β₀ₖ + Σ βᵢₖ · zᵢ。",
      methStep4: "通过 softmax 得到分配分数，按未取整的最高分确定亚型。",
      methModel: "模型信息",
      methM1: "模型：多项岭回归",
      methM2: "建模数据：UK Biobank",
      methM3: "特征：7 项临床指标",
      methM4: "五个亚型：LRO、RDO、HGO、HTO、DHO",
      methM5: "隐私：所有计算在浏览器本地完成",
      methCoeff: "Ridge 回归系数",
      tabCoeff: "系数表",
      viewDefs: "查看亚型定义",
      modalTitle: "肥胖亚型定义",
      tabDefs: "亚型定义",
      methCoeffNote: "系数仅在展示时四舍五入，计算使用完整精度。",
      methRidge: "本版更正了 HDL-C 来源字段，重新筛选研究人群并更新分类器。历史结果请使用原始测量值重新计算。",
      licenseTitle: "许可协议",
      licenseIntro: '本作品采用 <a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-navy-700 underline underline-offset-2">知识共享 署名-非商业性使用-禁止演绎 4.0 国际许可协议</a>（CC BY-NC-ND）进行许可。通过本网站访问相关材料，即表示您确认并同意，您对本材料的使用受这些许可条款约束。',
      licensePersonalUse: "请注意，本网页工具仅限个人、非商业用途使用。",
      licenseFreeTo: "您可以：",
      licenseShare: "共享 — 以任何媒介或格式复制和再分发本材料",
      licenseIrrevocable: "只要您遵守许可条款，许可人不得撤回上述自由。",
      licenseTermsTitle: "使用须遵守以下条款：",
      licenseBY: "BY = 署名 — 您必须给出适当署名，提供许可协议链接，并说明是否作出修改。您可以用任何合理方式进行署名，但不得以任何方式暗示许可人为您或您的使用背书。",
      licenseNC: "NC = 非商业性使用 — 您不得将本材料用于商业目的。",
      licenseND: "ND = 禁止演绎 — 如果您对本材料进行再混合、转换或基于本材料进行创作，您不得分发修改后的材料。",
      licenseFullTerms: '完整许可条款请访问：<a href="https://creativecommons.org/licenses/by-nc-nd/4.0/" target="_blank" rel="noopener noreferrer" class="text-blue-600 hover:text-navy-700 underline underline-offset-2">https://creativecommons.org/licenses/by-nc-nd/4.0/</a>。',
      licenseResearchDisclaimer: "本网页工具仅供研究使用，并非为临床诊断、治疗决策或个人医学风险评估而设计，也未经过相应用途验证。如您有任何健康疑虑或临床疾病，请咨询合格的医疗专业人员并遵循医学建议。",
    },
  };

  let LANG = "en";
  function t(key) { return (I18N[LANG] && I18N[LANG][key] !== undefined) ? I18N[LANG][key] : (I18N["en"][key] || key); }

  // ═══════════ Constants ═══════════
  const api = window.ObesityRidge7;
  const {model, labels} = api;
  const FEATURES = model.features;
  const BASE_REQUIRED = FEATURES.slice(0, -1);
  const CLASSES = model.classes.map((_, i) => i + 1);
  const codes = ["", ...model.classes];
  for (const code of model.classes) {
    for (const lang of ["en", "zh"]) {
      I18N[lang][code.toLowerCase()+"_title"] = code + " · " + labels[code][lang];
      I18N[lang][code.toLowerCase()+"_desc"] = labels[code][lang+"Text"];
    }
  }
  const COLORS = { 1:"#1f77b4", 2:"#9467bd", 3:"#d62728", 4:"#ff7f0e", 5:"#2ca02c" };
  function renderCoefficients() {
    $("coefficients").innerHTML = model.classes.map((code, i) => {
      const values = [model.intercepts[i], ...model.coefficients[i]];
      const cells = values.map(v => '<td class="p-2 text-right tabular-nums">'+v.toFixed(2)+'</td>');
      return '<tr><td class="p-2 font-bold" style="color:'+COLORS[i+1]+'">'+code+'</td>'+cells.join("")+'</tr>';
    }).join("");
  }
  const HARD = {
    SBP:[50,300], hba1c:[15,200], TG:[0.1,100], HDL_C:[0.1,5], Creatinine:[10,2000], ALT:[1,10000], WHR:[0.5,1.5],
    Waist:[40,250], Hip:[40,250], Height:[100,250], Weight:[30,300],
  };
  const SLIDER = {
    SBP:[80,220,1], hba1c:[20,100,1], TG:[0.3,10,0.1], HDL_C:[0.3,3.5,0.05],
    Creatinine:[30,180,1], ALT:[5,150,1], Waist:[60,180,1], Hip:[60,180,1],
    Height:[140,210,1], Weight:[40,200,1],
  };
  const UNIT_CONV = {
    hba1c:{"%":v=>(v-2.15)*10.929}, TG:{"mg/dL":v=>v/88.57}, HDL_C:{"mg/dL":v=>v/38.67}, Creatinine:{"mg/dL":v=>v*88.4},
  };
  const UNIT_REV = {
    hba1c:{"%":v=>v/10.929+2.15}, TG:{"mg/dL":v=>v*88.57}, HDL_C:{"mg/dL":v=>v*38.67}, Creatinine:{"mg/dL":v=>v/88.4},
  };
  const DEMOS = [
    {"SBP":132,"hba1c":36,"TG":1.6,"HDL_C":1.44,"Creatinine":65,"ALT":21,"Waist":85,"Hip":100},
    {"SBP":141,"hba1c":37,"TG":1.95,"HDL_C":1.14,"Creatinine":86,"ALT":27,"Waist":98,"Hip":100},
    {"SBP":145,"hba1c":62,"TG":2.48,"HDL_C":1.09,"Creatinine":72,"ALT":34,"Waist":98,"Hip":100},
    {"SBP":165,"hba1c":37,"TG":1.81,"HDL_C":1.46,"Creatinine":68,"ALT":25,"Waist":90,"Hip":100},
    {"SBP":146,"hba1c":38,"TG":3.64,"HDL_C":1.08,"Creatinine":75,"ALT":46,"Waist":97,"Hip":100},
  ];

  // ═══════════ State ═══════════
  const $ = id => document.getElementById(id);
  let probChart = null, chartMode = 0, lastResult = null;
  let lastBatchOutput = "";
  let batchStatus;
  let whrMode = "auto";

  // ═══════════ Helpers ═══════════
  function toNative(f, raw) {
    const v = parseFloat(raw); if (isNaN(v)) return NaN;
    const sel = $(f+"-unit"); if (!sel||sel.value==="native") return v;
    return (UNIT_CONV[f]?.[sel.value]||(x=>x))(v);
  }
  function displayDecimals(f, unit) {
    if (unit && unit !== "native") return 2;
    if (f === "TG" || f === "HDL_C") return 2;
    if (f === "WHR") return 4;
    return 1;
  }
  function requiredFields() {
    return whrMode === "manual" ? [...BASE_REQUIRED, "WHR"] : [...BASE_REQUIRED, "Waist", "Hip"];
  }
  function setControlDisabled(id, disabled) {
    const el = $(id);
    if (!el) return;
    el.disabled = disabled;
    el.classList.toggle("opacity-40", disabled);
    el.classList.toggle("cursor-not-allowed", disabled);
  }
  function setControlLocked(id, locked) {
    const input = $(id);
    if (!input) return;
    const wrap = input.closest(".rounded-xl");
    const unit = input.closest(".flex")?.querySelector("span");
    input.disabled = false;
    input.readOnly = locked;
    input.tabIndex = locked ? -1 : 0;
    input.className = locked
      ? "flex-1 px-0.5 py-2.5 text-center text-sm text-slate-500 placeholder:text-slate-400 bg-slate-100 tracking-tight cursor-not-allowed pointer-events-none"
      : "flex-1 px-0.5 py-2.5 text-center text-sm text-slate-700 placeholder:text-slate-300 bg-transparent tracking-tight";
    if (wrap) {
      wrap.className = locked
        ? "rounded-xl overflow-hidden bg-slate-200 border border-slate-200 cursor-not-allowed"
        : "rounded-xl overflow-hidden bg-slate-100 border border-slate-200 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:bg-white focus-within:border-blue-400 transition-all";
    }
    if (!unit) return;
    unit.className = "w-14 inline-flex items-center justify-center text-[11px] text-slate-400 select-none font-normal";
  }
  function styleWHRModeButtons() {
    const auto = $("whr-mode-auto"), manual = $("whr-mode-manual");
    if (auto) auto.className = whrMode === "auto"
      ? "px-2.5 py-1 text-[10px] font-semibold bg-navy-700 text-white transition-colors"
      : "px-2.5 py-1 text-[10px] font-semibold text-slate-500 bg-transparent transition-colors";
    if (manual) manual.className = whrMode === "manual"
      ? "px-2.5 py-1 text-[10px] font-semibold bg-navy-700 text-white transition-colors"
      : "px-2.5 py-1 text-[10px] font-semibold text-slate-500 bg-transparent transition-colors";
  }
  function applyWHRModeUI() {
    const whr = $("WHR");
    const whrWrap = $("WHR-wrap");
    const waist = $("Waist"), hip = $("Hip");
    const manual = whrMode === "manual";

    if (whr) {
      whr.placeholder = t(manual ? "ph_WHR_manual" : "ph_WHR");
      whr.className = manual
        ? "flex-1 px-0.5 py-2.5 text-center text-sm text-slate-700 placeholder:text-slate-300 bg-transparent tracking-tight"
        : "flex-1 px-0.5 py-2.5 text-center text-sm text-slate-500 bg-slate-100 tracking-tight cursor-not-allowed pointer-events-none";
      whr.disabled = false;
      whr.readOnly = !manual;
      whr.tabIndex = manual ? 0 : -1;
      const unit = whr.closest(".flex")?.querySelector("span");
      if (unit) unit.className = "w-14 inline-flex items-center justify-center text-[11px] text-slate-400 select-none font-normal";
    }
    if (whrWrap) {
      whrWrap.className = manual
        ? "rounded-xl overflow-hidden bg-slate-100 border border-slate-200 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:bg-white focus-within:border-blue-400 transition-all"
        : "rounded-xl overflow-hidden bg-slate-200 border border-slate-200 cursor-not-allowed";
    }
    for (const id of ["WHR-minus","WHR-plus"]) setControlDisabled(id, !manual);
    for (const id of ["Waist-minus","Waist-plus","Hip-minus","Hip-plus"]) setControlDisabled(id, manual);
    if (waist) {
      waist.placeholder = t(manual ? "ph_Waist_disabled" : "ph_Waist");
      setControlLocked("Waist", manual);
    }
    if (hip) {
      hip.placeholder = t(manual ? "ph_Hip_disabled" : "ph_Hip");
      setControlLocked("Hip", manual);
    }
    if ($("fill-hint")) $("fill-hint").textContent = t(manual ? "fillHintManual" : "fillHint");
    styleWHRModeButtons();
  }
  window.setWHRMode = function(mode) {
    const nextMode = mode === "manual" ? "manual" : "auto";
    if (whrMode === nextMode) {
      applyWHRModeUI();
      checkAll();
      return;
    }
    whrMode = nextMode;
    const whr = $("WHR");
    const waist = $("Waist"), hip = $("Hip");
    const manual = whrMode === "manual";
    applyWHRModeUI();

    if (manual) {
      if (waist) { waist.value = ""; clearWarn(waist.closest(".input-group")); }
      if (hip) { hip.value = ""; clearWarn(hip.closest(".input-group")); }
      if (whr) { whr.value = whr.dataset.raw || whr.value; whr.dataset.raw = ""; }
    } else {
      if (whr) { whr.value = ""; whr.dataset.raw = ""; clearWarn(whr.closest(".input-group")); }
      window.calcWHR();
    }
    checkAll();
  };

  // ═══════════ Auto-calc WHR & BMI ═══════════
  window.calcWHR = function() {
    if (whrMode === "manual") return;
    const w = parseFloat($("Waist").value), h = parseFloat($("Hip").value);
    if (w > 0 && h > 0 && Number.isFinite(w/h) && w/h > 0) {
      const whr = api.ratio(w,h);
      $("WHR").dataset.raw = String(whr);
      $("WHR").value = whr.toFixed(4);
    } else {
      $("WHR").dataset.raw = "";
      $("WHR").value = "";
    }
    checkAll();
  };
  window.calcBMI = function() {
    const ht = parseFloat($("Height").value), wt = parseFloat($("Weight").value);
    const bmiEl = $("BMI"), warnEl = $("bmi-warn");
    if (ht > 0 && wt > 0) {
      const bmi = api.bmi(ht,wt);
      bmiEl.value = bmi.toFixed(1);
      if (bmi > 0 && bmi < 30) { warnEl.classList.remove("hidden"); }
      else { warnEl.classList.add("hidden"); }
    } else { bmiEl.value = ""; warnEl.classList.add("hidden"); }
  };
  window.clearBMI = function() {
    $("Height").value = ""; $("Weight").value = ""; $("BMI").value = "";
    $("bmi-warn").classList.add("hidden");
  };

  // ═══════════ Predict ═══════════
  // Batch CSV
  function parseCSV(text) {
    const rows = [];
    let row = [], cell = "", quoted = false;
    const normalized = text.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n").replace(/\r/g, "\n");
    for (let i=0; i<normalized.length; i++) {
      const ch = normalized[i], next = normalized[i+1];
      if (quoted) {
        if (ch === '"' && next === '"') { cell += '"'; i++; }
        else if (ch === '"') quoted = false;
        else cell += ch;
      } else if (ch === '"') {
        quoted = true;
      } else if (ch === ",") {
        row.push(cell); cell = "";
      } else if (ch === "\n") {
        row.push(cell);
        if (row.some(v=>v.trim() !== "")) rows.push(row);
        row = []; cell = "";
      } else {
        cell += ch;
      }
    }
    if (quoted) throw new Error(t("batchInvalidValue"));
    row.push(cell);
    if (row.some(v=>v.trim() !== "")) rows.push(row);
    return rows;
  }


  function htmlEscape(value) {
    return String(value ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }


  function formatMsg(key, values) {
    let msg = t(key);
    for (const [name, value] of Object.entries(values || {})) {
      msg = msg.replace(`{${name}}`, value);
    }
    return msg;
  }

  function setBatchStatus(key, values, isError) {
    batchStatus = [key, values, isError];
    const el = $("batch-status");
    if (!el) return;
    el.textContent = formatMsg(key, values);
    el.className = isError ? "mt-3 text-xs text-red-600" : "mt-3 text-xs text-slate-400";
  }

  function showBatchActions(show) {
    const actions = $("batch-actions");
    if (actions) actions.classList.toggle("hidden", !show);
  }

  function buildBatchOutput(text) {
    const rows = parseCSV(text);
    if (rows.length < 2) throw new Error("CSV: missing data rows");
    const [header, ...records] = rows;
    const results = api.predictRows(header, records);
    return {
      output: api.outputCSV(results),
      n: results.length,
      clipped: results.filter(row => row.clipped.length).length
    };
  }

  function downloadText(filename, text) {
    const blob = new Blob([text], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 1000);
  }

  function csvRowsToTable(rows) {
    if (!rows.length) return `<p class="p-4 text-sm text-slate-500">Empty CSV</p>`;
    const headers = rows[0];
    const body = rows.slice(1);
    const head = headers.map(h=>`<th class="sticky top-0 bg-slate-50 px-3 py-2 text-left text-xs font-semibold text-slate-600 border-b border-slate-100">${htmlEscape(h)}</th>`).join("");
    const bodyRows = body.map(row=>`<tr class="odd:bg-white even:bg-slate-50/50">${headers.map((_,i)=>`<td class="px-3 py-2 text-xs text-slate-600 border-b border-slate-50 whitespace-nowrap">${htmlEscape(row[i] ?? "")}</td>`).join("")}</tr>`).join("");
    return `<table class="w-full border-collapse"><thead><tr>${head}</tr></thead><tbody>${bodyRows}</tbody></table>`;
  }

  async function loadExampleCsv(kind) {
    if (window.EXAMPLE_CSV?.[kind]) return window.EXAMPLE_CSV[kind];
    const path = kind === "output" ? "examples/example_output.csv" : "examples/example_input.csv";
    const response = await fetch(path);
    if (!response.ok) throw new Error(`failed to load ${path}`);
    return response.text();
  }

  window.showExampleCsv = async function(kind) {
    const modal = $("example-csv-modal");
    const title = $("example-csv-title");
    const table = $("example-csv-table");
    if (!modal || !title || !table) return;
    title.textContent = t(kind === "output" ? "exampleOutputTitle" : "exampleInputTitle");
    title.dataset.kind = kind;
    table.innerHTML = `<p class="p-4 text-sm text-slate-500">${t("batchStatusWorking")}</p>`;
    modal.showModal();
    try {
      const text = await loadExampleCsv(kind);
      table.innerHTML = csvRowsToTable(parseCSV(text));
    } catch (err) {
      table.innerHTML = `<p class="p-4 text-sm text-red-600">${htmlEscape(err.message || String(err))}</p>`;
    }
  };

  window.showBatchGuide = function() {
    const modal = $("example-csv-modal");
    const title = $("example-csv-title");
    const table = $("example-csv-table");
    if (!modal || !title || !table) return;
    title.textContent = t("batchGuideTitle");
    title.dataset.kind = "guide";
    const headers = LANG === "zh"
      ? ["CSV 列名", "含义", "单位", "截尾界值", "备注"]
      : ["CSV column", "Meaning", "Unit", "Clipping limits", "Notes"];
    const rows = LANG === "zh" ? [
      ["ID", "样本或个体编号", "文本或数字", "不能为空", "输出表会原样保留该 ID"],
      ["SBP", "收缩压", "mmHg", "", "请输入原始测量值，不要输入 z-score"],
      ["HbA1c", "糖化血红蛋白", "mmol/mol", "", "批量 CSV 只接受 mmol/mol；单人计算器可切换百分比"],
      ["TG", "甘油三酯", "mmol/L", "", "批量 CSV 只接受 mmol/L"],
      ["HDL-C", "高密度脂蛋白胆固醇", "mmol/L", "", "列名也可写 HDL_C"],
      ["Creatinine", "肌酐", "umol/L", "", "批量 CSV 只接受 umol/L"],
      ["ALT", "谷丙转氨酶", "U/L", "", "请输入原始酶活性数值"],
      ["WHR", "腰臀比", "ratio", "", "WHR = 腰围 / 臀围；批量 CSV 需要直接提供 WHR"],
    ] : [
      ["ID", "Sample or participant identifier", "text or number", "Required", "The same ID is preserved in the output"],
      ["SBP", "Systolic blood pressure", "mmHg", "", "Use raw measurements, not z-scores"],
      ["HbA1c", "Glycated hemoglobin", "mmol/mol", "", "Batch CSV accepts mmol/mol only; the single calculator can convert from %"],
      ["TG", "Triglycerides", "mmol/L", "", "Batch CSV accepts mmol/L only"],
      ["HDL-C", "HDL cholesterol", "mmol/L", "", "HDL_C is also accepted as a column name"],
      ["Creatinine", "Creatinine", "umol/L", "", "Batch CSV accepts umol/L only"],
      ["ALT", "Alanine transaminase", "U/L", "", "Use the raw enzyme value"],
      ["WHR", "Waist-to-hip ratio", "ratio", "", "WHR = waist / hip; batch CSV should provide WHR directly"],
    ];
    rows.slice(1).forEach((row, i) => {
      row[3] = [model.lower[i],model.upper[i]].map(n => Number(n.toFixed(6))).join(" – ");
    });
    const note = LANG === "zh"
      ? "适用于 BMI ≥ 30 kg/m² 的成人研究。请提供匿名 ID 和七项原始正数，不要输入标准化值。超出界值时按第 1 和第 99 百分位数截尾。"
      : "For adults with BMI ≥ 30 kg/m². Use anonymous IDs and seven positive raw measurements, not z-scores. Values are clipped at the model’s 1st and 99th percentiles.";
    table.innerHTML = `${csvRowsToTable([headers, ...rows])}<p class="px-4 py-3 text-xs leading-relaxed text-slate-500 border-t border-slate-100">${htmlEscape(note)}</p>`;
    modal.showModal();
  };

  window.handleBatchCsv = function(file) {
    if (!file) return;
    lastBatchOutput = "";

    showBatchActions(false);
    setBatchStatus("batchStatusWorking");
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const {output, n, clipped} = buildBatchOutput(String(reader.result || ""));
        lastBatchOutput = output;

        showBatchActions(true);
        setBatchStatus(clipped ? "batchClipped" : "batchStatusReady", { n, clipped });
      } catch (err) {
        showBatchActions(false);
        setBatchStatus("batchStatusError", { msg: err.message || String(err) }, true);
      }
    };
    reader.onerror = () => setBatchStatus("batchStatusError", { msg: "failed to read file" }, true);
    reader.readAsText(file);
  };

  window.previewBatchResult = function() {
    if (!lastBatchOutput) return;
    const modal = $("example-csv-modal");
    const title = $("example-csv-title");
    const table = $("example-csv-table");
    if (!modal || !title || !table) return;
    title.textContent = t("resultPreviewTitle");
    title.dataset.kind = "result";
    table.innerHTML = csvRowsToTable(parseCSV(lastBatchOutput));
    modal.showModal();
  };

  window.downloadBatchResult = function() {
    if (!lastBatchOutput) return;
    downloadText("subtype_predictions.csv", lastBatchOutput);
  };

  window.clearBatchCsv = function() {
    lastBatchOutput = "";

    const input = $("batch-csv-input");
    if (input) input.value = "";
    showBatchActions(false);
    setBatchStatus("batchStatusIdle");
    const modal = $("example-csv-modal");
    const title = $("example-csv-title");
    if (modal?.open && title?.dataset.kind === "result") modal.close();
  };

  function setupBatchDropZone() {
    const zone = $("batch-drop-zone");
    if (!zone) return;
    const activeClass = ["border-navy-700/50","bg-blue-50"];
    const setActive = active => activeClass.forEach(cls=>zone.classList.toggle(cls, active));
    ["dragenter","dragover"].forEach(eventName => {
      zone.addEventListener(eventName, event => {
        event.preventDefault();
        setActive(true);
      });
    });
    ["dragleave","dragend","drop"].forEach(eventName => {
      zone.addEventListener(eventName, event => {
        event.preventDefault();
        setActive(false);
      });
    });
    zone.addEventListener("drop", event => {
      const file = event.dataTransfer?.files?.[0];
      if (file) window.handleBatchCsv(file);
    });
  }

  // ═══════════ Slider sync ═══════════
  function sliderValToDisplay(f, sv) {
    const sel = $(f+"-unit"), unit = (sel&&sel.value!=="native")?sel.value:null;
    return (unit&&UNIT_REV[f]?.[unit])?UNIT_REV[f][unit](sv):sv;
  }
  window.syncFromSlider = function(f) {
    const slider = $(f+"-slider"), nv = parseFloat(slider.value);
    const dv = sliderValToDisplay(f, nv);
    const sel = $(f+"-unit");
    const dec = displayDecimals(f, sel?.value || "native");
    $(f).value = dv.toFixed(dec);
    checkAll();
    if (!window._hardLimitBlocked && !$("btn-calc").disabled) window.calcSilent();
  };
  function syncToSlider(f) { const sl=$(f+"-slider"); if(!sl)return; const r=$(f).value.trim(); if(r==="")return; const nv=toNative(f,r); if(isNaN(nv))return; const[lo,hi]=SLIDER[f]||[0,200,1]; sl.value=Math.max(lo,Math.min(hi,nv)); }

  // ═══════════ Validation ═══════════
  window._hardLimitBlocked = false;
  function checkAll() {
    let allFilled = true, anyHard = false;
    const inactive = whrMode === "manual" ? ["Waist","Hip"] : ["WHR"];
    for (const f of inactive) clearWarn($(f)?.closest(".input-group"));
    for (const f of requiredFields()) {
      const el=$(f), raw=el.value.trim(), card=el.closest(".input-group");
      const hardEl=card?.querySelector(".hard-err"), softEl=card?.querySelector(".soft-warn");
      if (raw==="") { allFilled=false; clearWarn(card); continue; }
      const nv = (f==="Waist"||f==="Hip") ? parseFloat(raw) : toNative(f, raw);
      if (isNaN(nv)) { allFilled=false; clearWarn(card); continue; }
      if (!Number.isFinite(nv) || nv <= 0) {
        card.classList.add("ring-1","ring-red-400");
        if (hardEl) { hardEl.classList.remove("hidden"); hardEl.textContent=t("hardLimitMsg"); }
        anyHard=true;
      } else {
        card.classList.remove("ring-1","ring-red-400");
        if (hardEl) hardEl.classList.add("hidden");
      }
      if (f!=="Waist"&&f!=="Hip") {
        const i = FEATURES.indexOf(f);
        if ((nv < model.lower[i] || nv > model.upper[i]) && !anyHard) { if(softEl){softEl.classList.remove("hidden");softEl.textContent=t("softWarnMsg");} }
        else { if(softEl) softEl.classList.add("hidden"); }
      }
    }
    const btn = $("btn-calc");
    btn.disabled = !allFilled || anyHard || (whrMode === "auto" && !$("WHR").dataset.raw);
    if (btn.disabled) {
      lastResult = null;
      $("results-area").classList.add("hidden");
    }
    btn.className = btn.disabled
      ? "w-full py-2.5 rounded-xl text-base font-semibold text-white bg-slate-300 cursor-not-allowed transition-all"
      : "w-full py-2.5 rounded-xl text-base font-semibold text-white bg-gradient-to-b from-navy-700 to-navy-600 hover:from-navy-600 hover:to-navy-500 active:from-navy-800 active:to-navy-700 transition-all shadow-sm";
    for (const f of FEATURES) syncToSlider(f);
  }
  function clearWarn(card) { card?.classList.remove("ring-1","ring-red-400"); card?.querySelector(".hard-err")?.classList.add("hidden"); card?.querySelector(".soft-warn")?.classList.add("hidden"); }

  // ═══════════ Unit Switch ═══════════
  window.switchUnit = function(f) {
    const el = $(f), sel = $(f+"-unit");
    const previous = sel.dataset.previous || "native";
    sel.dataset.previous = sel.value;
    if (el.value !== "") {
      const value = Number(el.value);
      const native = previous === "native" ? value : UNIT_CONV[f][previous](value);
      el.value = sel.value === "native" ? native : UNIT_REV[f][sel.value](native);
    }
    checkAll();
  };

  // ═══════════ Fill / Clear ═══════════
  window.spin = function(f, delta) {
    if (f === "WHR" && whrMode !== "manual") return;
    if ((f==="Waist"||f==="Hip") && whrMode === "manual") return;
    const el = $(f), raw = el.value.trim();
    const nv = raw === "" ? (model.mean[FEATURES.indexOf(f)] ?? 100) : (toNative(f, raw) || 0);
    const step = { SBP:0.1, hba1c:0.1, TG:0.01, HDL_C:0.01, Creatinine:0.1, ALT:0.1, Waist:0.1, Hip:0.1, WHR:0.01 }[f] || 0.1;
    const lim = HARD[f] || [0,9999];
    const newNative = Math.max(lim[0], Math.min(lim[1], nv + delta * step));
    const sel = $(f+"-unit"); const unit = (sel && sel.value !== "native") ? sel.value : null;
    const displayVal = (unit && UNIT_REV[f]?.[unit]) ? UNIT_REV[f][unit](newNative) : newNative;
    const decimals = displayDecimals(f, unit || "native");
    el.value = displayVal.toFixed(decimals);
    syncToSlider(f);
    el.dispatchEvent(new Event("input", { bubbles: true }));
    if (f==="Waist"||f==="Hip") window.calcWHR();
  };
  window.spinSBP = function(d) { window.spin("SBP", d); };
  window.spinWaist = function(d) { window.spin("Waist", d); };
  window.spinHip = function(d) { window.spin("Hip", d); };
  window.spinWHR = function(d) { window.spin("WHR", d); };
  window.spinHeight = function(d) { const el=$("Height"); const v=parseFloat(el.value)||170; el.value=Math.max(100,Math.min(250,(v+d*5).toFixed(1))); el.dispatchEvent(new Event("input",{bubbles:true})); window.calcBMI(); };
  window.spinWeight = function(d) { const el=$("Weight"); const v=parseFloat(el.value)||95; el.value=Math.max(30,Math.min(300,(v+d*5).toFixed(1))); el.dispatchEvent(new Event("input",{bubbles:true})); window.calcBMI(); };
  window.fillDemo = function() {
    const patient = DEMOS[Math.floor(Math.random()*DEMOS.length)];
    const fields = whrMode === "manual" ? ["SBP","hba1c","TG","HDL_C","Creatinine","ALT"] : ["SBP","hba1c","TG","HDL_C","Creatinine","ALT","Waist","Hip"];
    for (const f of fields) {
      const el=$(f), sel=$(f+"-unit");
      const unit = (sel&&sel.value!=="native")?sel.value:null;
      const nv = patient[f];
      const dv = (unit&&UNIT_REV[f]?.[unit])?UNIT_REV[f][unit](nv):nv;
      el.value = dv;
      clearWarn(el.closest(".input-group"));
      el.dispatchEvent(new Event("input",{bubbles:true}));
    }
    if (whrMode === "manual") {
      $("WHR").value = (patient.Waist / patient.Hip).toFixed(4);
      $("WHR").dataset.raw = "";
      clearWarn($("WHR").closest(".input-group"));
      $("WHR").dispatchEvent(new Event("input",{bubbles:true}));
    } else {
      window.calcWHR();
    }
    const idx = DEMOS.indexOf(patient);
    const name = labels[model.classes[idx]][LANG];
    const link = document.querySelector('[onclick="fillDemo()"]');
    if (link) {
      link.textContent = LANG==="zh"?`已填充：${name} 样本`:`Filled: ${name} sample`;
      link.style.color = COLORS[idx+1];
      setTimeout(()=>{link.textContent=t("fillDemo");link.style.color="";},2800);
    }
    checkAll();
  };
  window.clearAll = function() {
    for (const f of [...BASE_REQUIRED,"Waist","Hip","WHR"]) { $(f).value=""; clearWarn($(f).closest(".input-group")); }
    $("WHR").value=""; $("WHR").dataset.raw=""; $("bmi-warn").classList.add("hidden");
    if(probChart){probChart.destroy();probChart=null;}
    lastResult=null; $("results-area").classList.add("hidden");
    checkAll();
  };

  // ═══════════ Language ═══════════
  window.switchLang = function(lang) {
    LANG = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach(el=>{el.innerHTML=t(el.getAttribute("data-i18n"));});
    document.querySelectorAll("[data-i18n-ph]").forEach(el=>{el.placeholder=t(el.getAttribute("data-i18n-ph"));});
    document.getElementById("btn-en").classList.toggle("bg-white",lang==="en");
    document.getElementById("btn-en").classList.toggle("text-navy-800",lang==="en");
    document.getElementById("btn-en").classList.toggle("bg-transparent",lang!=="en");
    document.getElementById("btn-en").classList.toggle("text-white/80",lang!=="en");
    document.getElementById("btn-zh").classList.toggle("bg-white",lang==="zh");
    document.getElementById("btn-zh").classList.toggle("text-navy-800",lang==="zh");
    document.getElementById("btn-zh").classList.toggle("bg-transparent",lang!=="zh");
    document.getElementById("btn-zh").classList.toggle("text-white/80",lang!=="zh");
    document.title=t("title");
    if (batchStatus) setBatchStatus(...batchStatus);
    $("btn-calc").textContent=t("btnCalc");
    applyWHRModeUI();
    checkAll();
    const tb=$("tab-bar"); if(tb)tb.textContent=LANG==="zh"?"柱状图":"Bar Chart";
    const tr=$("tab-radar"); if(tr)tr.textContent=LANG==="zh"?"雷达图":"Radar";
    const tt=$("tab-table"); if(tt)tt.textContent=t("viewScores");
    const exampleTitle = $("example-csv-title");
    if (exampleTitle && $("example-csv-modal")?.open) {
      const kind = exampleTitle.dataset.kind;
      exampleTitle.textContent = kind === "result" ? t("resultPreviewTitle") : t(kind === "guide" ? "batchGuideTitle" : kind === "output" ? "exampleOutputTitle" : "exampleInputTitle");
    }
    if (lastResult) {
      const mode = chartMode;
      doCalc(false);
      if (mode) window.switchToChart(mode);
    }
  };

  // ═══════════ Calculate ═══════════
  function doCalc(scroll) {
    const vals = {};
    for (const f of FEATURES) {
      if (f==="WHR") { vals[f]=parseFloat($("WHR").dataset.raw || $("WHR").value)||0; continue; }
      vals[f]=toNative(f,$(f).value);
    }
    const prediction = api.predict(vals);
    const result = CLASSES.map((cluster, i) => ({
      cluster, prob: prediction.scores[codes[cluster]], score: prediction.logits[i]
    }));
    const best = result.find(r => codes[r.cluster] === prediction.subtype);
    const sorted = [...result].sort((a,b)=>b.prob-a.prob);
    const margin = sorted[0].prob-sorted[1].prob;
    const c = best.cluster;

    if(probChart){probChart.destroy();probChart=null;}
    lastResult=result; chartMode=0;

    $("badge-card").innerHTML = `<div class="flex flex-col items-center justify-center text-center h-full"><div class="text-xs text-muted uppercase tracking-[0.15em] mb-2">${t("predictedSubtype")}</div><div id="res-subtype" class="text-7xl font-bold tracking-tight leading-none" style="color:${COLORS[c]}">${codes[c]}</div><div id="res-name" class="text-base text-muted mt-3 font-medium">${labels[codes[c]][LANG]}</div><div class="flex justify-center gap-8 mt-6"><div class="text-center"><div class="text-xs text-muted uppercase tracking-[0.15em]">${t("confidence")}</div><div class="text-lg font-bold text-ink mt-1">${(best.prob*100).toFixed(1)}%</div></div><div class="text-center"><div class="text-xs text-muted uppercase tracking-[0.15em]">${t("margin")}</div><div class="text-lg font-bold text-ink mt-1">${(margin*100).toFixed(1)}%</div></div></div></div>`;

    $("chart-card").innerHTML = `<div class="flex flex-col h-full w-full"><div id="chart-area" class="flex-1" style="min-height:280px"><canvas id="prob-chart"></canvas></div><div class="flex items-center justify-center gap-2 mt-4 pt-4 border-t border-line"><button type="button" onclick="switchChart(-1)" class="w-8 h-8 rounded-full border border-line flex items-center justify-center text-muted hover:text-navy-700 hover:border-navy-700/30 transition-colors text-sm shrink-0">&larr;</button><button type="button" id="tab-bar" onclick="switchToChart(0)" class="px-4 py-2 rounded-lg text-sm font-semibold bg-navy-700 text-white transition-colors">${LANG==="zh"?"柱状图":"Bar Chart"}</button><button type="button" id="tab-radar" onclick="switchToChart(1)" class="px-4 py-2 rounded-lg text-sm font-semibold bg-slate-100 text-muted hover:bg-slate-200 transition-colors">${LANG==="zh"?"雷达图":"Radar"}</button><button type="button" id="tab-table" onclick="switchToChart(2)" class="px-4 py-2 rounded-lg text-sm font-semibold bg-slate-100 text-muted hover:bg-slate-200 transition-colors">${t("viewScores")}</button><button type="button" onclick="switchChart(1)" class="w-8 h-8 rounded-full border border-line flex items-center justify-center text-muted hover:text-navy-700 hover:border-navy-700/30 transition-colors text-sm shrink-0">&rarr;</button></div></div>`;

    $("results-area").classList.remove("hidden");
    if (prediction.clipped.length) $("badge-card").firstElementChild.insertAdjacentHTML("beforeend", `<p class="text-xs text-amber-700 mt-2">${t("softWarnMsg")} ${prediction.clipped.join(", ")}</p>`);
    if(scroll) $("badge-card").scrollIntoView({behavior:"smooth",block:"nearest"});
    chartMode=0; updateTabs(0);
    if (window.Chart) drawBar(result); else window.switchToChart(2);
  }
  window.calc = function() { if($("btn-calc").disabled)return; doCalc(true); };
  window.calcSilent = function() { if($("btn-calc").disabled)return; doCalc(false); };

  // ═══════════ Chart ═══════════
  function drawBar(result) {
    if(probChart)probChart.destroy();
    $("chart-area").innerHTML='<canvas id="prob-chart"></canvas>';
    $("chart-area").style.height="340px";
    const labels=result.map(r=>codes[r.cluster]);
    const data=result.map(r=>r.prob*100);
    const colors=result.map(r=>COLORS[r.cluster]);
    probChart=new Chart($("prob-chart"),{type:"bar",data:{labels,datasets:[{data,backgroundColor:colors.map(c=>c+"CC"),borderColor:colors,borderWidth:2,borderRadius:5,borderSkipped:false}]},options:{indexAxis:"y",responsive:true,maintainAspectRatio:false,animation:{duration:400},plugins:{legend:{display:false}},scales:{x:{beginAtZero:true,max:100,ticks:{callback:v=>v+"%"},grid:{color:"#e2e8f0"}},y:{ticks:{font:{weight:"bold",size:12}},grid:{display:false}}}}});
  }
  function drawRadar(result) {
    if(probChart)probChart.destroy();
    $("chart-area").innerHTML='<canvas id="prob-chart"></canvas>';
    $("chart-area").style.height="380px";
    const labels=result.map(r=>codes[r.cluster]);
    const data=result.map(r=>r.prob*100);
    const colors=result.map(r=>COLORS[r.cluster]);
    probChart=new Chart($("prob-chart"),{type:"radar",data:{labels,datasets:[{data,backgroundColor:"rgba(37,99,235,0.10)",borderColor:"#2563eb",borderWidth:2.5,pointBackgroundColor:colors,pointBorderColor:colors,pointRadius:5,fill:true}]},options:{responsive:true,maintainAspectRatio:false,animation:{duration:500},plugins:{legend:{display:false}},scales:{r:{beginAtZero:true,max:100,ticks:{stepSize:20,backdropColor:"transparent",font:{size:10}},pointLabels:{font:{weight:"bold",size:12}},grid:{color:"#e2e8f0"},angleLines:{color:"#e2e8f0"}}}}});
  }
  function showTable(result) {
    if(probChart){probChart.destroy();probChart=null;}
    $("chart-area").style.height="auto";
    const c = result.reduce((a,b)=>a.score>=b.score?a:b).cluster;
    let rows="", names=codes;
    for(const r of result) rows+=`<tr class="${r.cluster===c?'bg-blue-50/60 font-semibold':''}"><td class="py-2.5 px-3"><span class="inline-block w-2.5 h-2.5 rounded-full mr-2" style="background:${COLORS[r.cluster]}"></span>${names[r.cluster]}</td><td class="py-2.5 px-3 text-right tabular-nums text-sm">${(r.prob*100).toFixed(2)}%</td><td class="py-2.5 px-3 text-right text-muted font-mono text-sm tabular-nums">${r.score.toFixed(2)}</td></tr>`;
    $("chart-area").innerHTML=`<table class="w-full text-sm"><thead><tr class="text-muted text-xs uppercase tracking-wide"><th class="text-left py-2 px-3 font-medium">${t("subtype")}</th><th class="text-right py-2 px-3 font-medium">${t("probability")}</th><th class="text-right py-2 px-3 font-medium">${t("score")}</th></tr></thead><tbody>${rows}</tbody></table>`;
  }
  function updateTabs(mode) {
    ["tab-bar","tab-radar","tab-table"].forEach((id,i)=>{const el=$(id);if(!el)return;el.className=i===mode?"px-4 py-2 rounded-lg text-sm font-semibold bg-navy-700 text-white transition-colors":"px-4 py-2 rounded-lg text-sm font-semibold bg-slate-100 text-muted hover:bg-slate-200 transition-colors";});
  }
  window.switchToChart = function(mode) { if(!lastResult)return; chartMode=mode; updateTabs(mode); if(mode===0)drawBar(lastResult); else if(mode===1)drawRadar(lastResult); else showTable(lastResult); };
  window.switchChart = function(dir) { if(!lastResult)return; chartMode=(chartMode+dir+3)%3; updateTabs(chartMode); if(chartMode===0)drawBar(lastResult); else if(chartMode===1)drawRadar(lastResult); else showTable(lastResult); };

  // ═══════════ Coeff / Defs Tab Switcher ═══════════
  window.switchCoeffTab = function(mode) {
    const cp = document.getElementById("coeff-panel");
    const dp = document.getElementById("defs-panel");
    if (cp) cp.classList.toggle("hidden", mode !== 0);
    if (dp) dp.classList.toggle("hidden", mode !== 1);
    ["tab-coeff","tab-defs"].forEach((id,i) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.className = i === mode
        ? "px-4 py-1.5 rounded-lg text-xs font-semibold bg-navy-700 text-white transition-colors"
        : "px-4 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 text-muted hover:bg-slate-200 transition-colors";
    });
  };

  // ═══════════ Init ═══════════
  document.addEventListener("DOMContentLoaded",()=>{
    renderCoefficients();
    for(const f of [...BASE_REQUIRED,"Waist","Hip","WHR"]) { const el=$(f); el.addEventListener("input",checkAll); el.addEventListener("blur",checkAll); }
    for(const f of FEATURES) { const el=$(f); if(el)el.addEventListener("keydown",e=>{if(e.key==="Enter")window.calc();}); }
    $("Waist").addEventListener("input",window.calcWHR); $("Hip").addEventListener("input",window.calcWHR);
    $("Height").addEventListener("input",window.calcBMI); $("Weight").addEventListener("input",window.calcBMI);
    const batchInput = $("batch-csv-input");
    if (batchInput) batchInput.addEventListener("change", e=>window.handleBatchCsv(e.target.files?.[0]));
    setupBatchDropZone();
    window.setWHRMode("auto");
    window.switchLang("en");
  });
})();

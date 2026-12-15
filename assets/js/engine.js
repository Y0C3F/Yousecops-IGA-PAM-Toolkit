(function (globalScope) {
  'use strict';

  const DB_NAME = 'YousecopsIGAPAMToolkitDB_v2';
  const DB_VERSION = 1;
  const STORE_NAME = 'workspace';

  function getCatalog() {
    if (typeof module !== 'undefined' && module.exports) {
      return require('./catalog.js');
    }
    return globalScope.ToolkitCatalog;
  }

  function sanitizeCell(value) {
    if (value === null || value === undefined) return '';
    const str = String(value);
    if (/^[=+\-@]/.test(str)) {
      return "'" + str;
    }
    return str;
  }

  function calculateQuestionnaireProgress(workspace) {
    const Catalog = getCatalog();
    const answers = (workspace && workspace.answers) || {};
    const custom = (workspace && workspace.customQuestions) || [];
    let total = custom.length;
    let answered = 0;

    Catalog.SCOPING_QUESTIONNAIRE.forEach(sec => {
      sec.questions.forEach(q => {
        total += 1;
        const val = answers[q.id];
        if (val !== undefined && val !== null && String(val).trim() !== '') {
          answered += 1;
        }
      });
    });

    custom.forEach(cq => {
      const val = answers[cq.id];
      if (val !== undefined && val !== null && String(val).trim() !== '') {
        answered += 1;
      }
    });

    const pct = total === 0 ? 0 : Math.round((answered / total) * 100);
    return { total, answered, pct };
  }

  function calculateAppEffort(app, estConfig) {
    const Catalog = getCatalog();
    const cfg = estConfig || Catalog.ESTIMATION_DEFAULTS;
    const conn = Catalog.CONNECTORS.find(c => c.id === app.connectorType);
    const baseDays = conn ? Number(conn.baseDays) : 5.0;
    const compMult = Number((cfg.complexityMultipliers && cfg.complexityMultipliers[app.complexity]) || 1.5);
    const envCount = Math.min(3, Math.max(1, Number(app.environments) || 1));
    const envMult = Number((cfg.environmentMultipliers && cfg.environmentMultipliers[envCount]) || 1.0);
    const days = Number((baseDays * compMult * envMult).toFixed(2));
    return { baseDays, compMult, envMult, days };
  }

  function calculateProjectEstimate(applications, estConfig) {
    const Catalog = getCatalog();
    const cfg = estConfig || Catalog.ESTIMATION_DEFAULTS;
    const apps = applications || [];

    const appBreakdown = apps.map(app => {
      const calc = calculateAppEffort(app, cfg);
      return { ...app, ...calc };
    });

    const baseDays = Number(appBreakdown.reduce((acc, a) => acc + a.days, 0).toFixed(1));
    const contingencyPct = Number(cfg.contingencyPct || 0);
    const contingencyDays = Number((baseDays * (contingencyPct / 100)).toFixed(1));
    const mostLikelyDays = Number((baseDays + contingencyDays).toFixed(1));
    const bestCaseDays = Number((baseDays * 0.85).toFixed(1));
    const worstCaseDays = Number((mostLikelyDays * 1.35).toFixed(1));
    const dailyRate = Number(cfg.dailyRate || 0);
    const estimatedCost = Math.round(mostLikelyDays * dailyRate);

    return {
      appCount: apps.length,
      appBreakdown,
      baseDays,
      contingencyDays,
      bestCaseDays,
      mostLikelyDays,
      worstCaseDays,
      estimatedCost
    };
  }

  function validateRaci(raciRows) {
    const rows = raciRows || [];
    const issues = [];
    let validCount = 0;
    rows.forEach(row => {
      const vals = Object.values(row.assignments || {});
      const aCount = vals.filter(v => v === 'A').length;
      const rCount = vals.filter(v => v === 'R').length;
      const rowIssues = [];
      if (aCount === 0) rowIssues.push('Missing A');
      if (aCount > 1) rowIssues.push('Multiple A');
      if (rCount === 0) rowIssues.push('Missing R');
      if (rowIssues.length > 0) {
        issues.push({ rowId: row.id, problems: rowIssues });
      } else {
        validCount += 1;
      }
    });
    return { isValid: rows.length > 0 && issues.length === 0, validCount, totalRows: rows.length, issues };
  }

  function evaluateGoLiveChecklist(checklist) {
    const items = checklist || [];
    if (items.length === 0) {
      return { ready: false, pct: 0, passCount: 0, progressCount: 0, todoCount: 0, blockedCount: 0, blockers: 0 };
    }
    const applicable = items.filter(i => i.status !== 'na');
    const passCount = applicable.filter(i => i.status === 'pass').length;
    const progressCount = applicable.filter(i => i.status === 'progress').length;
    const todoCount = applicable.filter(i => i.status === 'todo').length;
    const blockedCount = applicable.filter(i => i.status === 'blocked').length;

    const mandatoryIncomplete = applicable.filter(i => i.mandatory && i.status !== 'pass').length;
    const blockers = mandatoryIncomplete + blockedCount;
    const pct = applicable.length === 0 ? 0 : Math.round((passCount / applicable.length) * 100);
    const ready = blockers === 0 && applicable.length > 0;

    return { ready, pct, passCount, progressCount, todoCount, blockedCount, blockers };
  }

  function calculateVendorScores(vendorIds, criteria, scoresMap) {
    const list = vendorIds || [];
    const critList = criteria || [];
    const map = scoresMap || {};

    return list.map(vid => {
      let weightedSum = 0;
      let usedWeightSum = 0;
      let scoredCount = 0;

      critList.forEach(c => {
        const cell = map[`${vid}:${c.id}`];
        const prov = cell ? cell.provenance : 'unknown';
        const val = cell && typeof cell.score === 'number' ? cell.score : null;
        if (val !== null && prov !== 'unknown') {
          weightedSum += val * Number(c.weight || 1);
          usedWeightSum += Number(c.weight || 1);
          scoredCount += 1;
        }
      });

      const weightedScore = usedWeightSum > 0 ? Number((weightedSum / usedWeightSum).toFixed(2)) : null;
      const coveragePct = critList.length > 0 ? Math.round((scoredCount / critList.length) * 100) : 0;
      return { vendorId: vid, weightedScore, scoredCount, totalCriteria: critList.length, coveragePct };
    }).sort((a, b) => (b.weightedScore === null ? -1 : b.weightedScore) - (a.weightedScore === null ? -1 : a.weightedScore));
  }

  function triggerDownload(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportCsv(rows, filename) {
    if (!rows || rows.length === 0) return;
    const headers = Object.keys(rows[0]);
    const escapeCsv = (val) => {
      const safe = sanitizeCell(val);
      if (/[",\n\r]/.test(safe)) return '"' + safe.replace(/"/g, '""') + '"';
      return safe;
    };
    const lines = [headers.map(escapeCsv).join(','), ...rows.map(r => headers.map(h => escapeCsv(r[h])).join(','))];
    triggerDownload(new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' }), filename);
  }

  function exportWorkspaceXlsx(workspace) {
    if (typeof XLSX === 'undefined') return;
    const Catalog = getCatalog();
    const lang = workspace.lang || 'fr';
    const wb = XLSX.utils.book_new();
    const sanitizeRows = (arr) => arr.map(obj => {
      const out = {};
      Object.keys(obj).forEach(k => { out[k] = sanitizeCell(obj[k]); });
      return out;
    });

    const qRows = [];
    Catalog.SCOPING_QUESTIONNAIRE.forEach(sec => {
      sec.questions.forEach(q => {
        qRows.push({
          Section: lang === 'fr' ? sec.frTitle : sec.enTitle,
          Question: lang === 'fr' ? q.fr : q.en,
          Answer: (workspace.answers && workspace.answers[q.id]) || ''
        });
      });
    });
    (workspace.customQuestions || []).forEach(cq => {
      qRows.push({
        Section: 'Custom',
        Question: cq.label,
        Answer: (workspace.answers && workspace.answers[cq.id]) || ''
      });
    });

    const est = calculateProjectEstimate(workspace.applications, workspace.estimationConfig);
    const appRows = est.appBreakdown.map(a => ({
      Application: a.name,
      Connector: a.connectorType,
      Complexity: a.complexity,
      Environments: a.environments,
      Wave: a.waveId || 'Backlog',
      EstimatedDays: a.days
    }));

    const chkRows = (workspace.checklist || []).map(c => ({
      Component: c.component,
      Mandatory: c.mandatory ? 'YES' : 'NO',
      Check: lang === 'fr' ? c.fr : c.en,
      Status: c.status,
      Notes: c.notes || ''
    }));

    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sanitizeRows(qRows)), 'Scoping_Questionnaire');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sanitizeRows(appRows.length ? appRows : [{ Note: 'No apps' }])), 'Effort_And_Waves');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sanitizeRows(chkRows.length ? chkRows : [{ Note: 'No checklist items' }])), 'GoLive_Checklist');

    const baseName = (workspace.projectName || 'Yousecops_IGA_PAM_Project').replace(/[^a-zA-Z0-9_-]+/g, '_');
    XLSX.writeFile(wb, `${baseName}.xlsx`);
  }

  function calculateClientStats(savedClients) {
    const Catalog = getCatalog();
    const list = savedClients || [];
    const totalClients = list.length;
    const byType = { IGA: 0, PAM: 0, 'IGA + PAM': 0, Unspecified: 0 };

    if (totalClients === 0) {
      return {
        totalClients: 0,
        avgCompletionPct: 0,
        byType,
        sectionAverages: Catalog.SCOPING_QUESTIONNAIRE.map(s => ({
          id: s.id,
          frTitle: s.frTitle,
          enTitle: s.enTitle,
          avgPct: 0
        }))
      };
    }

    let pctSum = 0;
    const secSums = {};
    Catalog.SCOPING_QUESTIONNAIRE.forEach(s => { secSums[s.id] = 0; });

    list.forEach(client => {
      const prog = calculateQuestionnaireProgress({
        answers: client.answers || {},
        customQuestions: client.customQuestions || []
      });
      pctSum += prog.pct;
      const pType = client.programType || (client.answers && client.answers.q_type) || '';
      if (pType === 'IGA' || pType === 'PAM' || pType === 'IGA + PAM') {
        byType[pType] += 1;
      } else {
        byType.Unspecified += 1;
      }

      Catalog.SCOPING_QUESTIONNAIRE.forEach(sec => {
        const totalSec = sec.questions.length || 1;
        let ansSec = 0;
        sec.questions.forEach(q => {
          const v = client.answers && client.answers[q.id];
          if (v !== undefined && v !== null && String(v).trim() !== '') ansSec += 1;
        });
        secSums[sec.id] += Math.round((ansSec / totalSec) * 100);
      });
    });

    return {
      totalClients,
      avgCompletionPct: Math.round(pctSum / totalClients),
      byType,
      sectionAverages: Catalog.SCOPING_QUESTIONNAIRE.map(s => ({
        id: s.id,
        frTitle: s.frTitle,
        enTitle: s.enTitle,
        avgPct: Math.round(secSums[s.id] / totalClients)
      }))
    };
  }

  function buildClientScopingRows(client, lang) {
    const Catalog = getCatalog();
    const rows = [];
    Catalog.SCOPING_QUESTIONNAIRE.forEach(sec => {
      sec.questions.forEach(q => {
        rows.push({
          Client: client.clientName,
          Program: client.programType || '',
          Section: lang === 'fr' ? sec.frTitle : sec.enTitle,
          Question: lang === 'fr' ? q.fr : q.en,
          Answer: (client.answers && client.answers[q.id]) || ''
        });
      });
    });
    (client.customQuestions || []).forEach(cq => {
      rows.push({
        Client: client.clientName,
        Program: client.programType || '',
        Section: 'Custom',
        Question: cq.label,
        Answer: (client.answers && client.answers[cq.id]) || ''
      });
    });
    return rows;
  }

  function exportClientScopingXlsx(client, lang) {
    if (typeof XLSX === 'undefined' || !client) return;
    const wb = XLSX.utils.book_new();
    const sanitizeRows = (arr) => arr.map(obj => {
      const out = {};
      Object.keys(obj).forEach(k => { out[k] = sanitizeCell(obj[k]); });
      return out;
    });
    const prog = calculateQuestionnaireProgress({ answers: client.answers || {}, customQuestions: client.customQuestions || [] });
    const summary = [{
      Client: client.clientName,
      ProgramType: client.programType || 'Unspecified',
      CompletionPct: `${prog.pct}%`,
      Answered: `${prog.answered}/${prog.total}`,
      UpdatedAt: client.updatedAt || ''
    }];
    const qaRows = buildClientScopingRows(client, lang || 'fr');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sanitizeRows(summary)), 'Summary');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sanitizeRows(qaRows)), 'Scoping_QA');
    const safe = (client.clientName || 'Client').replace(/[^a-zA-Z0-9_-]+/g, '_');
    XLSX.writeFile(wb, `${safe}_Scoping_Report.xlsx`);
  }

  function exportAllClientsScopingXlsx(savedClients, lang) {
    if (typeof XLSX === 'undefined' || !savedClients || savedClients.length === 0) return;
    const wb = XLSX.utils.book_new();
    const sanitizeRows = (arr) => arr.map(obj => {
      const out = {};
      Object.keys(obj).forEach(k => { out[k] = sanitizeCell(obj[k]); });
      return out;
    });

    const stats = calculateClientStats(savedClients);
    const summaryRows = savedClients.map(c => {
      const prog = calculateQuestionnaireProgress({ answers: c.answers || {}, customQuestions: c.customQuestions || [] });
      return {
        Client: c.clientName,
        ProgramType: c.programType || 'Unspecified',
        CompletionPct: `${prog.pct}%`,
        Answered: `${prog.answered}/${prog.total}`,
        UpdatedAt: c.updatedAt || ''
      };
    });
    summaryRows.push({
      Client: 'TOTAL / AVG',
      ProgramType: `IGA:${stats.byType.IGA} PAM:${stats.byType.PAM} Comb:${stats.byType['IGA + PAM']}`,
      CompletionPct: `${stats.avgCompletionPct}%`,
      Answered: `${stats.totalClients} clients`,
      UpdatedAt: new Date().toISOString().slice(0, 10)
    });

    const allQa = [];
    savedClients.forEach(c => {
      buildClientScopingRows(c, lang || 'fr').forEach(r => allQa.push(r));
    });

    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sanitizeRows(summaryRows)), 'All_Clients_Summary');
    XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(sanitizeRows(allQa)), 'All_Clients_QA');
    XLSX.writeFile(wb, `Yousecops_All_Clients_Scoping_${new Date().toISOString().slice(0, 10)}.xlsx`);
  }

  function exportJsonBackup(workspace) {
    const blob = new Blob([JSON.stringify(workspace, null, 2)], { type: 'application/json' });
    triggerDownload(blob, `Yousecops_IGA_PAM_Backup_${new Date().toISOString().slice(0, 10)}.json`);
  }

  function parseImportedApps(rows) {
    return (rows || []).filter(r => r.name || r.Name || r.Application || r['Application Name']).map((r, idx) => ({
      id: 'app-' + Date.now() + '-' + idx,
      name: String(r.name || r.Name || r.Application || r['Application Name'] || '').trim(),
      connectorType: String(r.connectorType || r.Connector || 'rest').toLowerCase().trim(),
      complexity: ['Low', 'Medium', 'High'].includes(r.complexity || r.Complexity) ? (r.complexity || r.Complexity) : 'Medium',
      environments: Math.min(3, Math.max(1, Number(r.environments || r.Environments || 2) || 2)),
      waveId: ''
    }));
  }

  function openDb() {
    return new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') { resolve(null); return; }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) db.createObjectStore(STORE_NAME);
      };
      req.onsuccess = (e) => resolve(e.target.result);
      req.onerror = (e) => reject(e.target.error);
    });
  }

  async function loadWorkspace() {
    try {
      const db = await openDb();
      if (!db) return getCatalog().createEmptyWorkspace();
      return await new Promise((resolve) => {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).get('main');
        req.onsuccess = () => resolve(req.result || getCatalog().createEmptyWorkspace());
        req.onerror = () => resolve(getCatalog().createEmptyWorkspace());
      });
    } catch (_) {
      return getCatalog().createEmptyWorkspace();
    }
  }

  async function saveWorkspace(data) {
    try {
      const db = await openDb();
      if (!db) return;
      await new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, 'readwrite');
        const req = tx.objectStore(STORE_NAME).put(data, 'main');
        req.onsuccess = () => resolve();
        req.onerror = (e) => reject(e.target.error);
      });
    } catch (_) {
      // Ignore private browsing restrictions
    }
  }

  const ToolkitEngine = {
    sanitizeCell,
    calculateQuestionnaireProgress,
    calculateAppEffort,
    calculateProjectEstimate,
    validateRaci,
    evaluateGoLiveChecklist,
    calculateVendorScores,
    exportCsv,
    exportWorkspaceXlsx,
    calculateClientStats,
    exportClientScopingXlsx,
    exportAllClientsScopingXlsx,
    exportJsonBackup,
    parseImportedApps,
    loadWorkspace,
    saveWorkspace
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ToolkitEngine;
  } else {
    globalScope.ToolkitEngine = ToolkitEngine;
  }
})(typeof window !== 'undefined' ? window : globalThis);

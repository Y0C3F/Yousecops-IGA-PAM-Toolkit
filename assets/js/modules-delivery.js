(function (globalScope) {
  'use strict';

  const h = React.createElement;

  function RaciWavesView({ workspace, t, onUpdate }) {
    const [tab, setTab] = React.useState('raci');
    const [newRowText, setNewRowText] = React.useState('');

    const lang = workspace.lang || 'fr';
    const Catalog = globalScope.ToolkitCatalog;
    const Engine = globalScope.ToolkitEngine;
    const raciVal = Engine.validateRaci(workspace.raciRows);
    const cycle = ['', 'R', 'A', 'C', 'I'];

    const loadTemplate = (key) => {
      const tpl = Catalog.RACI_TEMPLATES[key];
      if (!tpl) return;
      onUpdate({ ...workspace, raciRows: JSON.parse(JSON.stringify(tpl)) });
    };

    const addRaciRow = (e) => {
      e.preventDefault();
      if (!newRowText.trim()) return;
      const row = { id: 'r-' + Date.now(), fr: newRowText.trim(), en: newRowText.trim(), assignments: {} };
      onUpdate({ ...workspace, raciRows: [...workspace.raciRows, row] });
      setNewRowText('');
    };

    const toggleCell = (rowId, role) => {
      const nextRows = workspace.raciRows.map(row => {
        if (row.id !== rowId) return row;
        const cur = (row.assignments && row.assignments[role]) || '';
        const next = cycle[(cycle.indexOf(cur) + 1) % cycle.length];
        const nextAssign = { ...(row.assignments || {}) };
        if (next) nextAssign[role] = next;
        else delete nextAssign[role];
        return { ...row, assignments: nextAssign };
      });
      onUpdate({ ...workspace, raciRows: nextRows });
    };

    const moveAppWave = (appId, waveId) => {
      const nextApps = workspace.applications.map(a => a.id === appId ? { ...a, waveId } : a);
      onUpdate({ ...workspace, applications: nextApps });
    };

    const waveColumns = [
      { id: '', title: t.raci.backlog, bg: 'var(--kanban-backlog)' },
      { id: 'w1', title: t.raci.wave1, bg: 'var(--kanban-w1)' },
      { id: 'w2', title: t.raci.wave2, bg: 'var(--kanban-w2)' },
      { id: 'w3', title: t.raci.wave3, bg: 'var(--kanban-w3)' }
    ];

    return h('div', { className: 'space-y-5' },
      h('div', { className: 'ft-card p-4 flex flex-wrap items-center justify-between gap-3' },
        h('div', { className: 'flex gap-2' },
          h('button', { className: tab === 'raci' ? 'ft-btn-primary' : 'ft-btn-secondary', onClick: () => setTab('raci') }, t.raci.tabRaci),
          h('button', { className: tab === 'waves' ? 'ft-btn-primary' : 'ft-btn-secondary', onClick: () => setTab('waves') }, t.raci.tabWaves)
        ),
        tab === 'raci' ? h('div', { className: 'flex flex-wrap items-center gap-2 text-xs' },
          h('span', { style: { color: 'var(--text-secondary)' } }, t.raci.loadTemplate),
          Object.keys(Catalog.RACI_TEMPLATES).map(k =>
            h('button', { key: k, className: 'ft-btn-secondary text-xs py-1 px-2.5', onClick: () => loadTemplate(k) }, k)
          )
        ) : null
      ),

      tab === 'raci' ? h('div', { className: 'space-y-4' },
        workspace.raciRows.length > 0 ? h('div', {
          className: `ft-card p-3 text-xs flex flex-wrap justify-between gap-2 ${raciVal.isValid ? 'border-emerald-300 bg-emerald-50 text-emerald-700' : 'border-amber-300 bg-amber-50 text-amber-800'}`
        },
          h('span', { className: 'font-semibold' }, raciVal.isValid ? t.raci.validMsg : t.raci.invalidMsg),
          h('span', null, t.raci.clickHint)
        ) : null,

        h('form', { onSubmit: addRaciRow, className: 'ft-card p-4 flex gap-2' },
          h('input', { className: 'ft-input flex-1', placeholder: t.raci.rowPlaceholder, value: newRowText, onChange: e => setNewRowText(e.target.value) }),
          h('button', { type: 'submit', className: 'ft-btn-primary', disabled: !newRowText.trim() }, t.raci.addRow)
        ),

        workspace.raciRows.length > 0 ? h('div', { className: 'ft-card p-4 overflow-x-auto' },
          h('table', { className: 'ft-table' },
            h('thead', null,
              h('tr', null,
                h('th', null, t.raci.colActivity),
                workspace.raciRoles.map(r => h('th', { key: r, className: 'text-center' }, r)),
                h('th', null, '')
              )
            ),
            h('tbody', null,
              workspace.raciRows.map(row =>
                h('tr', { key: row.id },
                  h('td', { className: 'font-medium min-w-[210px]' }, lang === 'fr' ? row.fr : row.en),
                  workspace.raciRoles.map(r => {
                    const val = (row.assignments && row.assignments[r]) || '';
                    return h('td', { key: r, className: 'text-center' },
                      h('button', { className: `raci-pill ${val ? 'raci-' + val : 'raci-none'}`, onClick: () => toggleCell(row.id, r) }, val || '—')
                    );
                  }),
                  h('td', null,
                    h('button', {
                      className: 'text-xs text-rose-500 hover:underline',
                      onClick: () => onUpdate({ ...workspace, raciRows: workspace.raciRows.filter(x => x.id !== row.id) })
                    }, '×')
                  )
                )
              )
            )
          )
        ) : null
      ) : null,

      // Kanban Wave Deployment Board (FlowTask Pastel Columns)
      tab === 'waves' ? h('div', { className: 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4' },
        waveColumns.map(col => {
          const colApps = workspace.applications.filter(a => (a.waveId || '') === col.id);
          const colDays = colApps.reduce((acc, a) => acc + Engine.calculateAppEffort(a, workspace.estimationConfig).days, 0);
          return h('div', { key: col.id || 'backlog', className: 'rounded-2xl p-4 space-y-3 border', style: { background: col.bg, borderColor: 'var(--border-subtle)' } },
            h('div', { className: 'flex items-center justify-between' },
              h('h4', { className: 'text-sm font-bold' }, col.title),
              h('span', { className: 'text-xs font-bold px-2 py-0.5 rounded-full bg-white/80 text-slate-700 whitespace-nowrap shrink-0' }, `${colApps.length} · ${colDays.toFixed(1)}${t.dash.daysUnit}`)
            ),
            h('div', { className: 'space-y-2.5' },
              colApps.map(app =>
                h('div', { key: app.id, className: 'ft-card p-3 space-y-2 text-xs' },
                  h('div', { className: 'font-bold' }, app.name),
                  h('div', { className: 'flex justify-between', style: { color: 'var(--text-secondary)' } },
                    h('span', null, `${app.connectorType} · ${t.common[app.complexity.toLowerCase()] || app.complexity}`),
                    h('span', { className: 'font-semibold text-blue-600' }, `${Engine.calculateAppEffort(app, workspace.estimationConfig).days}d`)
                  ),
                  h('select', {
                    className: 'ft-select w-full text-xs py-1',
                    value: app.waveId || '',
                    onChange: e => moveAppWave(app.id, e.target.value)
                  },
                    waveColumns.map(opt => h('option', { key: opt.id || 'b', value: opt.id }, `${t.raci.moveTo}: ${opt.title}`))
                  )
                )
              )
            )
          );
        })
      ) : null
    );
  }

  function ChecklistView({ workspace, t, onUpdate }) {
    const [comp, setComp] = React.useState('Source RH & Corrélation');
    const [desc, setDesc] = React.useState('');
    const [mandatory, setMandatory] = React.useState(false);

    const lang = workspace.lang || 'fr';
    const Catalog = globalScope.ToolkitCatalog;
    const Engine = globalScope.ToolkitEngine;
    const evalRes = Engine.evaluateGoLiveChecklist(workspace.checklist);

    const loadStandard = () => {
      onUpdate({ ...workspace, checklist: JSON.parse(JSON.stringify(Catalog.STANDARD_CHECKLIST)) });
    };

    const addItem = (e) => {
      e.preventDefault();
      if (!desc.trim()) return;
      const item = { id: 'chk-' + Date.now(), component: comp, mandatory, fr: desc.trim(), en: desc.trim(), status: 'todo', notes: '' };
      onUpdate({ ...workspace, checklist: [item, ...workspace.checklist] });
      setDesc('');
    };

    const updateStatus = (id, status) => {
      onUpdate({ ...workspace, checklist: workspace.checklist.map(c => c.id === id ? { ...c, status } : c) });
    };

    const components = Array.from(new Set(workspace.checklist.map(c => c.component)));

    return h('div', { className: 'space-y-5' },
      h('div', { className: 'ft-card p-5 flex flex-wrap items-center justify-between gap-3' },
        h('div', null,
          h('h2', { className: 'text-xl font-bold' }, t.check.title),
          h('p', { className: 'text-xs mt-1', style: { color: 'var(--text-secondary)' } }, t.check.subtitle)
        ),
        h('div', { className: 'flex items-center gap-2' },
          h('button', { className: 'ft-btn-secondary', onClick: loadStandard }, t.check.loadDefaults),
          h('span', {
            className: `px-3 py-1.5 rounded-full text-xs font-bold ${evalRes.ready ? 'bg-emerald-500/15 text-emerald-600' : 'bg-rose-500/15 text-rose-600'}`
          }, evalRes.ready ? t.check.statusReady : `${t.check.statusBlocked} (${evalRes.blockers})`)
        )
      ),

      h('form', { onSubmit: addItem, className: 'ft-card p-4 grid grid-cols-1 md:grid-cols-5 gap-2 items-center' },
        h('select', { className: 'ft-select', value: comp, onChange: e => setComp(e.target.value) },
          ['Source RH & Corrélation', 'Annuaire AD / Entra ID', 'Provisioning & JML', 'Workflows & Recertification', 'Coffre PAM & Rotation', 'Enregistrement Session', 'SIEM / Sécurité / PRA', 'Go-Live Gates'].map(c => h('option', { key: c, value: c }, c))
        ),
        h('input', { className: 'ft-input md:col-span-2', placeholder: t.check.itemPlaceholder, value: desc, onChange: e => setDesc(e.target.value) }),
        h('label', { className: 'flex items-center gap-2 text-xs font-medium px-2' },
          h('input', { type: 'checkbox', checked: mandatory, onChange: e => setMandatory(e.target.checked) }),
          t.check.mandatory
        ),
        h('button', { type: 'submit', className: 'ft-btn-primary', disabled: !desc.trim() }, t.check.addItem)
      ),

      components.map(cName => {
        const items = workspace.checklist.filter(x => x.component === cName);
        return h('div', { key: cName, className: 'ft-card p-5 space-y-3' },
          h('div', { className: 'flex justify-between items-center border-b pb-2', style: { borderColor: 'var(--border-subtle)' } },
            h('h3', { className: 'text-sm font-bold text-blue-600' }, cName),
            h('span', { className: 'text-xs font-semibold', style: { color: 'var(--text-muted)' } }, `${items.filter(i => i.status === 'pass').length} / ${items.length}`)
          ),
          h('div', { className: 'space-y-2' },
            items.map(it =>
              h('div', { key: it.id, className: 'ft-card-soft p-3 flex flex-wrap items-center justify-between gap-3 text-xs' },
                h('div', { className: 'flex items-center gap-2 flex-1 min-w-[220px]' },
                  it.mandatory ? h('span', { className: 'px-2 py-0.5 rounded bg-rose-500/15 text-rose-600 font-bold text-[10px]' }, t.check.mandatory) : null,
                  h('span', { className: 'font-medium' }, lang === 'fr' ? it.fr : it.en)
                ),
                h('div', { className: 'flex items-center gap-2' },
                  h('select', { className: 'ft-select text-xs py-1', value: it.status, onChange: e => updateStatus(it.id, e.target.value) },
                    Object.keys(t.check.statuses).map(st => h('option', { key: st, value: st }, t.check.statuses[st]))
                  ),
                  h('button', {
                    className: 'text-rose-500 hover:underline px-1',
                    onClick: () => onUpdate({ ...workspace, checklist: workspace.checklist.filter(x => x.id !== it.id) })
                  }, '×')
                )
              )
            )
          )
        );
      })
    );
  }

  function ComparatorView({ workspace, t, onUpdate }) {
    const [newCrit, setNewCrit] = React.useState('');
    const [newWeight, setNewWeight] = React.useState(4);

    const lang = workspace.lang || 'fr';
    const Catalog = globalScope.ToolkitCatalog;
    const Engine = globalScope.ToolkitEngine;
    const dom = workspace.vendorDomain || 'IGA';
    const vendors = Catalog.VENDOR_CATALOG[dom];
    const criteria = workspace.vendorCriteria[dom] || [];
    const selected = workspace.selectedVendors || [];
    const ranked = Engine.calculateVendorScores(selected, criteria, workspace.vendorScores);

    const switchDomain = (nextDom) => {
      onUpdate({
        ...workspace,
        vendorDomain: nextDom,
        selectedVendors: Catalog.VENDOR_CATALOG[nextDom].slice(0, 3).map(v => v.id)
      });
    };

    const toggleVendor = (vid) => {
      const next = selected.includes(vid) ? selected.filter(x => x !== vid) : [...selected, vid];
      onUpdate({ ...workspace, selectedVendors: next });
    };

    const updateWeight = (cid, w) => {
      const nextCrit = criteria.map(c => c.id === cid ? { ...c, weight: Number(w) } : c);
      onUpdate({ ...workspace, vendorCriteria: { ...workspace.vendorCriteria, [dom]: nextCrit } });
    };

    const updateScore = (vid, cid, patch) => {
      const key = `${vid}:${cid}`;
      const prev = workspace.vendorScores[key] || { score: null, provenance: 'unknown' };
      onUpdate({ ...workspace, vendorScores: { ...workspace.vendorScores, [key]: { ...prev, ...patch } } });
    };

    const addCriterion = (e) => {
      e.preventDefault();
      if (!newCrit.trim()) return;
      const item = { id: 'crit-' + Date.now(), fr: newCrit.trim(), en: newCrit.trim(), weight: Number(newWeight) };
      onUpdate({ ...workspace, vendorCriteria: { ...workspace.vendorCriteria, [dom]: [...criteria, item] } });
      setNewCrit('');
    };

    return h('div', { className: 'space-y-5' },
      h('div', { className: 'ft-card p-5 flex flex-wrap items-center justify-between gap-3' },
        h('div', null,
          h('h2', { className: 'text-xl font-bold' }, t.comp.title),
          h('p', { className: 'text-xs mt-1', style: { color: 'var(--text-secondary)' } }, t.comp.subtitle)
        ),
        h('div', { className: 'flex gap-2' },
          h('button', { className: dom === 'IGA' ? 'ft-btn-primary' : 'ft-btn-secondary', onClick: () => switchDomain('IGA') }, t.comp.domainIga),
          h('button', { className: dom === 'PAM' ? 'ft-btn-primary' : 'ft-btn-secondary', onClick: () => switchDomain('PAM') }, t.comp.domainPam)
        )
      ),

      // Vendor Selector Pills
      h('div', { className: 'ft-card p-4 flex flex-wrap gap-2' },
        vendors.map(v =>
          h('button', {
            key: v.id,
            className: selected.includes(v.id) ? 'ft-btn-primary text-xs py-1.5' : 'ft-btn-secondary text-xs py-1.5',
            onClick: () => toggleVendor(v.id)
          }, `${v.name} (${v.type})`)
        )
      ),

      // Ranking Cards
      h('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-4' },
        ranked.map((r, idx) => {
          const meta = vendors.find(v => v.id === r.vendorId) || { name: r.vendorId };
          return h('div', { key: r.vendorId, className: 'ft-card p-4 space-y-1.5' },
            h('div', { className: 'flex justify-between text-xs font-bold text-blue-600' },
              h('span', null, `#${idx + 1}`),
              h('span', { style: { color: 'var(--text-muted)' } }, `${t.comp.coverage}: ${r.coveragePct}%`)
            ),
            h('div', { className: 'font-bold text-sm' }, meta.name),
            h('div', { className: 'text-2xl font-bold text-emerald-600' }, r.weightedScore !== null ? `${r.weightedScore} / 5` : t.comp.unscored)
          );
        })
      ),

      // Add Criterion
      h('form', { onSubmit: addCriterion, className: 'ft-card p-4 flex flex-wrap gap-2' },
        h('input', { className: 'ft-input flex-1', placeholder: t.comp.critPlaceholder, value: newCrit, onChange: e => setNewCrit(e.target.value) }),
        h('select', { className: 'ft-select', value: newWeight, onChange: e => setNewWeight(e.target.value) },
          [1, 2, 3, 4, 5].map(w => h('option', { key: w, value: w }, `${t.comp.weight}: ${w}`))
        ),
        h('button', { type: 'submit', className: 'ft-btn-primary', disabled: !newCrit.trim() }, t.comp.addCrit)
      ),

      // Matrix Table
      selected.length > 0 ? h('div', { className: 'ft-card p-4 overflow-x-auto' },
        h('table', { className: 'ft-table' },
          h('thead', null,
            h('tr', null,
              h('th', null, t.comp.colCriterion),
              h('th', null, t.comp.weight),
              selected.map(vid => h('th', { key: vid }, (vendors.find(v => v.id === vid) || {}).name || vid))
            )
          ),
          h('tbody', null,
            criteria.map(c =>
              h('tr', { key: c.id },
                h('td', { className: 'font-medium' }, lang === 'fr' ? c.fr : c.en),
                h('td', null,
                  h('select', { className: 'ft-select text-xs py-1', value: c.weight, onChange: e => updateWeight(c.id, e.target.value) },
                    [1, 2, 3, 4, 5].map(w => h('option', { key: w, value: w }, `${w}x`))
                  )
                ),
                selected.map(vid => {
                  const cell = workspace.vendorScores[`${vid}:${c.id}`] || { score: '', provenance: 'unknown' };
                  return h('td', { key: vid },
                    h('div', { className: 'flex flex-col gap-1' },
                      h('select', {
                        className: 'ft-select text-xs py-1',
                        value: cell.score === null || cell.score === undefined ? '' : cell.score,
                        onChange: e => {
                          const raw = e.target.value;
                          updateScore(vid, c.id, {
                            score: raw === '' ? null : Number(raw),
                            provenance: raw === '' ? 'unknown' : (cell.provenance === 'unknown' ? 'user' : cell.provenance)
                          });
                        }
                      },
                        h('option', { value: '' }, t.comp.unscored),
                        [0, 1, 2, 3, 4, 5].map(n => h('option', { key: n, value: n }, `${n} / 5`))
                      ),
                      h('select', {
                        className: 'ft-select text-[10px] py-0.5',
                        value: cell.provenance || 'unknown',
                        onChange: e => updateScore(vid, c.id, { provenance: e.target.value })
                      },
                        Object.keys(t.comp.provenances).map(pk => h('option', { key: pk, value: pk }, t.comp.provenances[pk]))
                      )
                    )
                  );
                })
              )
            )
          )
        )
      ) : null
    );
  }

  function DocsModopView({ workspace, t }) {
    const lang = workspace.lang || 'fr';
    const Catalog = globalScope.ToolkitCatalog;
    const Engine = globalScope.ToolkitEngine;
    const d = t.docs;

    const downloadCsvTemplate = () => {
      Engine.exportCsv([
        { name: 'SAP S/4HANA', connectorType: 'native', complexity: 'High', environments: 3 },
        { name: 'Salesforce', connectorType: 'scim', complexity: 'Low', environments: 2 },
        { name: 'Custom Portal', connectorType: 'rest', complexity: 'Medium', environments: 2 }
      ], 'Yousecops_Apps_Import_Template.csv');
    };

    return h('div', { className: 'space-y-5' },
      h('div', { className: 'ft-card p-5' },
        h('h2', { className: 'text-xl font-bold' }, d.title),
        h('p', { className: 'text-xs mt-1', style: { color: 'var(--text-secondary)' } }, d.subtitle)
      ),

      // 5-Step Consultant ModOp
      h('div', { className: 'ft-card p-5 space-y-4' },
        h('h3', { className: 'text-base font-bold text-blue-600' }, d.modopTitle),
        h('div', { className: 'grid grid-cols-1 md:grid-cols-5 gap-3' },
          d.steps.map(st =>
            h('div', { key: st.n, className: 'ft-card-soft p-3.5 space-y-2' },
              h('div', { className: 'w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs' }, st.n),
              h('div', { className: 'text-xs font-bold' }, st.title),
              h('p', { className: 'text-[11px] leading-relaxed', style: { color: 'var(--text-secondary)' } }, st.desc)
            )
          )
        )
      ),

      // CSV / XLSX Import Guide + 1-click Template
      h('div', { className: 'grid grid-cols-1 lg:grid-cols-2 gap-5' },
        h('div', { className: 'ft-card p-5 space-y-3' },
          h('div', { className: 'flex flex-wrap items-center justify-between gap-2' },
            h('h3', { className: 'text-base font-bold' }, d.importTitle),
            h('button', { className: 'ft-btn-primary text-xs py-1.5 px-3', onClick: downloadCsvTemplate }, d.downloadTpl)
          ),
          h('p', { className: 'text-xs', style: { color: 'var(--text-secondary)' } }, d.importDesc),
          h('table', { className: 'ft-table' },
            h('thead', null, h('tr', null,
              h('th', null, lang === 'fr' ? 'Colonne' : 'Column'),
              h('th', null, lang === 'fr' ? 'Règle' : 'Rule'),
              h('th', null, lang === 'fr' ? 'Exemples' : 'Examples')
            )),
            h('tbody', null,
              d.cols.map(c =>
                h('tr', { key: c.col },
                  h('td', { className: 'font-mono font-bold text-blue-600 text-xs' }, c.col),
                  h('td', { className: 'text-xs' }, c.req),
                  h('td', { className: 'text-xs', style: { color: 'var(--text-secondary)' } }, c.ex)
                )
              )
            )
          )
        ),

        // Formulas & Security
        h('div', { className: 'space-y-5' },
          h('div', { className: 'ft-card p-5 space-y-2.5' },
            h('h3', { className: 'text-base font-bold' }, d.formulaTitle),
            h('div', { className: 'ft-card-soft p-2.5 text-xs font-mono text-blue-600' }, d.formulaEffort),
            h('div', { className: 'text-xs', style: { color: 'var(--text-secondary)' } }, `• ${d.formulaScenarios}`),
            h('div', { className: 'text-xs', style: { color: 'var(--text-secondary)' } }, `• ${d.formulaRaci}`),
            h('div', { className: 'text-xs', style: { color: 'var(--text-secondary)' } }, `• ${d.formulaVendor}`)
          ),
          h('div', { className: 'ft-card p-5 space-y-2' },
            h('h3', { className: 'text-base font-bold' }, d.secTitle),
            d.secPoints.map((pt, i) =>
              h('div', { key: i, className: 'text-xs', style: { color: 'var(--text-secondary)' } }, `• ${pt}`)
            )
          )
        )
      ),

      // 10 Connectors Reference Table
      h('div', { className: 'ft-card p-5 overflow-x-auto space-y-3' },
        h('h3', { className: 'text-base font-bold' }, d.connTableTitle),
        h('table', { className: 'ft-table' },
          h('thead', null, h('tr', null,
            h('th', null, 'ID'),
            h('th', null, lang === 'fr' ? 'Connecteur' : 'Connector'),
            h('th', null, lang === 'fr' ? 'Jours de base' : 'Base Days')
          )),
          h('tbody', null,
            Catalog.CONNECTORS.map(c =>
              h('tr', { key: c.id },
                h('td', { className: 'font-mono text-xs text-blue-600' }, c.id),
                h('td', { className: 'font-medium text-xs' }, lang === 'fr' ? c.fr : c.en),
                h('td', { className: 'font-bold text-xs' }, `${c.baseDays} ${t.dash.daysUnit}`)
              )
            )
          )
        )
      )
    );
  }

  globalScope.ToolkitViewsDelivery = {
    RaciWavesView,
    ChecklistView,
    ComparatorView,
    DocsModopView
  };
})(window);

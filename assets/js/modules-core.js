(function (globalScope) {
  'use strict';

  const h = React.createElement;

  function KpiCard({ title, value, sub, iconBg, iconColor, svgPath }) {
    return h('div', { className: 'ft-card p-5 flex items-center gap-4' },
      h('div', { className: `w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${iconBg} ${iconColor}` },
        h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2', className: 'w-6 h-6' },
          h('path', { strokeLinecap: 'round', strokeLinejoin: 'round', d: svgPath })
        )
      ),
      h('div', { className: 'min-w-0' },
        h('div', { className: 'text-xs font-medium', style: { color: 'var(--text-secondary)' } }, title),
        h('div', { className: 'text-2xl font-bold tracking-tight mt-0.5' }, value),
        sub ? h('div', { className: 'text-[11px] truncate mt-0.5', style: { color: 'var(--text-muted)' } }, sub) : null
      )
    );
  }

  function DashboardView({ workspace, t, onNavigate }) {
    const lang = workspace.lang || 'fr';
    const Engine = globalScope.ToolkitEngine;
    const qProg = Engine.calculateQuestionnaireProgress(workspace);
    const est = Engine.calculateProjectEstimate(workspace.applications, workspace.estimationConfig);
    const goLive = Engine.evaluateGoLiveChecklist(workspace.checklist);
    const raciVal = Engine.validateRaci(workspace.raciRows);

    const progressBars = [
      { id: 'questionnaire', label: t.nav.questionnaire, pct: qProg.pct, bar: 'bg-blue-600' },
      { id: 'estimator', label: t.nav.estimator, pct: est.appCount > 0 ? 100 : 0, bar: 'bg-emerald-500' },
      { id: 'raci_waves', label: t.nav.raci_waves, pct: raciVal.totalRows > 0 ? Math.round((raciVal.validCount / raciVal.totalRows) * 100) : 0, bar: 'bg-violet-500' },
      { id: 'checklist', label: t.nav.checklist, pct: goLive.pct, bar: 'bg-amber-500' }
    ];

    const totalChk = goLive.passCount + goLive.progressCount + goLive.todoCount + goLive.blockedCount;
    const passPct = totalChk ? Math.round((goLive.passCount / totalChk) * 100) : 0;

    return h('div', { className: 'space-y-6' },
      // Welcome header
      h('div', { className: 'flex flex-wrap items-center justify-between gap-4' },
        h('div', null,
          h('h1', { className: 'text-2xl font-bold tracking-tight' }, t.dash.welcome),
          h('p', { className: 'text-sm mt-1', style: { color: 'var(--text-secondary)' } }, t.dash.subtitle)
        ),
        h('button', { className: 'ft-btn-primary', onClick: () => onNavigate('questionnaire') },
          `→ ${t.nav.questionnaire}`
        )
      ),

      // 4 KPI Cards (FlowTask Style)
      h('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4' },
        h(KpiCard, {
          title: t.dash.kpiQuest,
          value: `${qProg.pct}%`,
          sub: `${qProg.answered} / ${qProg.total} ${t.dash.answered}`,
          iconBg: 'bg-blue-500/10',
          iconColor: 'text-blue-600',
          svgPath: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z'
        }),
        h(KpiCard, {
          title: t.dash.kpiApps,
          value: `${est.appCount}`,
          sub: `${workspace.applications.filter(a => a.waveId).length} / ${est.appCount} ${t.dash.inWaves}`,
          iconBg: 'bg-emerald-500/10',
          iconColor: 'text-emerald-600',
          svgPath: 'M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z'
        }),
        h(KpiCard, {
          title: t.dash.kpiEffort,
          value: `${est.mostLikelyDays} ${t.dash.daysUnit}`,
          sub: `${est.bestCaseDays}–${est.worstCaseDays} ${t.dash.daysUnit}`,
          iconBg: 'bg-amber-500/10',
          iconColor: 'text-amber-600',
          svgPath: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
        }),
        h(KpiCard, {
          title: t.dash.kpiGoLive,
          value: `${goLive.pct}%`,
          sub: goLive.ready ? t.dash.ready : t.dash.blocked,
          iconBg: 'bg-violet-500/10',
          iconColor: 'text-violet-600',
          svgPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
        })
      ),

      // Progress & Donut Overview Row
      h('div', { className: 'grid grid-cols-1 lg:grid-cols-3 gap-5' },
        h('div', { className: 'ft-card p-5 lg:col-span-2 space-y-4' },
          h('div', { className: 'flex items-center justify-between' },
            h('h3', { className: 'text-base font-bold' }, t.dash.progressTitle),
            h('span', { className: 'text-xs', style: { color: 'var(--text-muted)' } }, workspace.projectName || (lang === 'fr' ? 'Nouveau projet' : 'New project'))
          ),
          h('div', { className: 'space-y-3.5' },
            progressBars.map(item =>
              h('div', { key: item.id, className: 'space-y-1.5 cursor-pointer', onClick: () => onNavigate(item.id) },
                h('div', { className: 'flex justify-between text-xs font-semibold' },
                  h('span', null, item.label),
                  h('span', null, `${item.pct}%`)
                ),
                h('div', { className: 'w-full h-2.5 rounded-full overflow-hidden', style: { background: 'var(--bg-input)' } },
                  h('div', { className: `h-full rounded-full transition-all duration-300 ${item.bar}`, style: { width: `${item.pct}%` } })
                )
              )
            )
          ),
          (qProg.answered === 0 && est.appCount === 0) ? h('div', { className: 'ft-card-soft p-3 text-xs', style: { color: 'var(--text-secondary)' } }, t.dash.emptyHint) : null
        ),

        // SVG Donut Chart Card
        h('div', { className: 'ft-card p-5 flex flex-col items-center justify-between gap-4' },
          h('h3', { className: 'text-base font-bold self-start' }, t.dash.overviewTitle),
          h('div', { className: 'relative w-32 h-32 flex items-center justify-center' },
            h('svg', { viewBox: '0 0 36 36', className: 'w-32 h-32 -rotate-90' },
              h('path', { d: 'M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831', fill: 'none', stroke: 'var(--bg-input)', strokeWidth: '3.6' }),
              h('path', { d: 'M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831', fill: 'none', stroke: '#2563eb', strokeWidth: '3.6', strokeDasharray: `${passPct}, 100`, strokeLinecap: 'round' })
            ),
            h('div', { className: 'absolute text-center' },
              h('div', { className: 'text-2xl font-bold' }, `${totalChk}`),
              h('div', { className: 'text-[10px] font-medium', style: { color: 'var(--text-muted)' } }, 'Checks')
            )
          ),
          h('div', { className: 'w-full space-y-1.5 text-xs' },
            h('div', { className: 'flex justify-between' }, h('span', { className: 'flex items-center gap-2' }, h('span', { className: 'w-2.5 h-2.5 rounded-full bg-blue-600' }), t.check.statuses.pass), h('span', { className: 'font-bold' }, goLive.passCount)),
            h('div', { className: 'flex justify-between' }, h('span', { className: 'flex items-center gap-2' }, h('span', { className: 'w-2.5 h-2.5 rounded-full bg-amber-500' }), t.check.statuses.progress), h('span', { className: 'font-bold' }, goLive.progressCount)),
            h('div', { className: 'flex justify-between' }, h('span', { className: 'flex items-center gap-2' }, h('span', { className: 'w-2.5 h-2.5 rounded-full bg-slate-300' }), t.check.statuses.todo), h('span', { className: 'font-bold' }, goLive.todoCount))
          )
        )
      ),

      // Quick Launch Grid
      h('div', { className: 'ft-card p-5 space-y-3' },
        h('h3', { className: 'text-base font-bold' }, t.dash.quickActions),
        h('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3' },
          ['questionnaire', 'estimator', 'raci_waves', 'checklist', 'comparator'].map(key =>
            h('button', {
              key,
              className: 'ft-card-soft p-3.5 text-left hover:border-blue-400 transition-colors cursor-pointer',
              onClick: () => onNavigate(key)
            },
              h('div', { className: 'text-xs font-bold text-blue-600' }, t.nav[key]),
              h('div', { className: 'text-[11px] mt-1', style: { color: 'var(--text-muted)' } }, '→')
            )
          )
        )
      )
    );
  }

  function QuestionnaireView({ workspace, t, searchQuery, onUpdate }) {
    const [subTab, setSubTab] = React.useState('form');
    const [activeSec, setActiveSec] = React.useState('ALL');
    const [filterUnanswered, setFilterUnanswered] = React.useState(false);
    const [customLabel, setCustomLabel] = React.useState('');
    const [clientInput, setClientInput] = React.useState((workspace.answers && workspace.answers.q_client) || '');
    const [confirmClearAll, setConfirmClearAll] = React.useState(false);
    const [reportTarget, setReportTarget] = React.useState(null); // null | 'ALL' | clientObj

    const lang = workspace.lang || 'fr';
    const Catalog = globalScope.ToolkitCatalog;
    const Engine = globalScope.ToolkitEngine;
    const prog = Engine.calculateQuestionnaireProgress(workspace);
    const savedClients = workspace.savedClients || [];
    const clientStats = Engine.calculateClientStats(savedClients);
    const isEditingExisting = Boolean(workspace.activeClientId && savedClients.some(c => c.id === workspace.activeClientId));

    React.useEffect(() => {
      setClientInput((workspace.answers && workspace.answers.q_client) || '');
    }, [workspace.activeClientId, workspace.answers && workspace.answers.q_client]);

    const setAnswer = (qId, val) => {
      if (qId === 'q_client') setClientInput(val);
      onUpdate({ ...workspace, answers: { ...(workspace.answers || {}), [qId]: val } });
    };

    const handleSaveClient = (e) => {
      if (e) e.preventDefault();
      const resolvedName = (clientInput || (workspace.answers && workspace.answers.q_client) || '').trim();
      if (!resolvedName) return;

      const updatedAnswers = { ...(workspace.answers || {}), q_client: resolvedName };
      const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');
      const clientRecord = {
        id: isEditingExisting ? workspace.activeClientId : ('cli-' + Date.now()),
        clientName: resolvedName,
        programType: updatedAnswers.q_type || '',
        updatedAt: nowStr,
        answers: JSON.parse(JSON.stringify(updatedAnswers)),
        customQuestions: JSON.parse(JSON.stringify(workspace.customQuestions || []))
      };

      const nextClients = isEditingExisting
        ? savedClients.map(c => c.id === clientRecord.id ? clientRecord : c)
        : [clientRecord, ...savedClients];

      onUpdate({
        ...workspace,
        activeClientId: clientRecord.id,
        savedClients: nextClients,
        answers: updatedAnswers
      });
    };

    const handleNewClient = () => {
      setClientInput('');
      onUpdate({
        ...workspace,
        activeClientId: null,
        answers: {},
        customQuestions: []
      });
    };

    const handleResetForm = () => {
      setClientInput('');
      onUpdate({
        ...workspace,
        answers: {},
        customQuestions: []
      });
    };

    const handleEditSavedClient = (client) => {
      setClientInput(client.clientName || '');
      onUpdate({
        ...workspace,
        activeClientId: client.id,
        answers: JSON.parse(JSON.stringify(client.answers || {})),
        customQuestions: JSON.parse(JSON.stringify(client.customQuestions || []))
      });
      setSubTab('form');
    };

    const handleDeleteSavedClient = (clientId) => {
      const next = savedClients.filter(c => c.id !== clientId);
      onUpdate({
        ...workspace,
        savedClients: next,
        activeClientId: workspace.activeClientId === clientId ? null : workspace.activeClientId
      });
    };

    const handleClearAllClients = () => {
      if (!confirmClearAll) {
        setConfirmClearAll(true);
        setTimeout(() => setConfirmClearAll(false), 3500);
        return;
      }
      setConfirmClearAll(false);
      setReportTarget(null);
      onUpdate({ ...workspace, savedClients: [], activeClientId: null });
    };

    const addCustomQuestion = (e) => {
      e.preventDefault();
      if (!customLabel.trim()) return;
      const cq = { id: 'cq-' + Date.now(), label: customLabel.trim() };
      onUpdate({ ...workspace, customQuestions: [...(workspace.customQuestions || []), cq] });
      setCustomLabel('');
    };

    const exportQuestCsv = () => {
      const rows = [];
      Catalog.SCOPING_QUESTIONNAIRE.forEach(sec => {
        sec.questions.forEach(q => {
          rows.push({
            Section: lang === 'fr' ? sec.frTitle : sec.enTitle,
            Question: lang === 'fr' ? q.fr : q.en,
            Answer: (workspace.answers && workspace.answers[q.id]) || ''
          });
        });
      });
      Engine.exportCsv(rows, 'Scoping_Questionnaire.csv');
    };

    const sectionsToShow = Catalog.SCOPING_QUESTIONNAIRE.filter(s => activeSec === 'ALL' || s.id === activeSec);

    return h('div', { className: 'space-y-5' },
      // Header Card with Sub-Tabs
      h('div', { className: 'ft-card p-5 flex flex-wrap items-center justify-between gap-4 no-print' },
        h('div', null,
          h('h2', { className: 'text-xl font-bold' }, t.quest.title),
          h('p', { className: 'text-xs mt-1', style: { color: 'var(--text-secondary)' } }, t.quest.subtitle)
        ),
        h('div', { className: 'flex flex-wrap items-center gap-2' },
          h('button', {
            className: subTab === 'form' ? 'ft-btn-primary' : 'ft-btn-secondary',
            onClick: () => setSubTab('form')
          }, `${t.quest.tabForm} (${prog.pct}%)`),
          h('button', {
            className: subTab === 'clients' ? 'ft-btn-primary' : 'ft-btn-secondary',
            onClick: () => setSubTab('clients')
          }, `${t.quest.tabClients} (${savedClients.length})`)
        )
      ),

      // SUB-TAB 1: SCOPING FORM
      subTab === 'form' ? h('div', { className: 'space-y-5' },
        // Save / Edit / Reset Bar
        h('form', { onSubmit: handleSaveClient, className: 'ft-card p-4 flex flex-wrap items-center justify-between gap-3 no-print' },
          h('div', { className: 'flex flex-wrap items-center gap-2 flex-1 min-w-[240px]' },
            isEditingExisting ? h('span', { className: 'px-2.5 py-1 rounded-full text-[11px] font-bold bg-amber-500/15 text-amber-700' }, t.quest.editingBadge) : null,
            h('input', {
              className: 'ft-input flex-1 min-w-[200px] font-medium',
              placeholder: t.quest.clientNamePlaceholder,
              value: clientInput,
              onChange: e => {
                setClientInput(e.target.value);
                onUpdate({ ...workspace, answers: { ...(workspace.answers || {}), q_client: e.target.value } });
              }
            }),
            h('button', {
              type: 'submit',
              className: 'ft-btn-primary',
              disabled: !(clientInput || (workspace.answers && workspace.answers.q_client) || '').trim()
            }, isEditingExisting ? t.quest.updateClient : t.quest.saveClient)
          ),
          h('div', { className: 'flex flex-wrap items-center gap-2' },
            h('button', { type: 'button', className: 'ft-btn-secondary', onClick: handleNewClient }, t.quest.newClient),
            h('button', { type: 'button', className: 'ft-btn-secondary text-rose-500', onClick: handleResetForm }, t.quest.resetForm),
            h('button', { type: 'button', className: 'ft-btn-secondary', onClick: exportQuestCsv }, t.quest.exportCsv),
            h('button', { type: 'button', className: 'ft-btn-secondary', onClick: () => window.print() }, t.topbar.printPdf)
          )
        ),

        // Section Pills & Unanswered Filter
        h('div', { className: 'flex flex-wrap items-center justify-between gap-3 no-print' },
          h('div', { className: 'flex flex-wrap gap-1.5' },
            h('button', { className: activeSec === 'ALL' ? 'ft-btn-primary' : 'ft-btn-secondary', onClick: () => setActiveSec('ALL') }, t.quest.allSections),
            Catalog.SCOPING_QUESTIONNAIRE.map(sec =>
              h('button', {
                key: sec.id,
                className: activeSec === sec.id ? 'ft-btn-primary' : 'ft-btn-secondary',
                onClick: () => setActiveSec(sec.id)
              }, lang === 'fr' ? sec.frTitle : sec.enTitle)
            )
          ),
          h('div', { className: 'flex items-center gap-2' },
            h('span', { className: 'px-3 py-1.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600' }, `${prog.answered} / ${prog.total} (${prog.pct}%)`),
            h('button', {
              className: filterUnanswered ? 'ft-btn-primary' : 'ft-btn-secondary',
              onClick: () => setFilterUnanswered(!filterUnanswered)
            }, filterUnanswered ? t.quest.onlyUnanswered : t.quest.allQuestions)
          )
        ),

        // Questions by Section
        sectionsToShow.map(sec => {
          const visibleQuestions = sec.questions.filter(q => {
            const label = (lang === 'fr' ? q.fr : q.en).toLowerCase();
            if (searchQuery && !label.includes(searchQuery.toLowerCase())) return false;
            if (filterUnanswered && ((workspace.answers && workspace.answers[q.id]) || '').trim() !== '') return false;
            return true;
          });
          if (visibleQuestions.length === 0) return null;

          return h('div', { key: sec.id, className: 'ft-card p-5 space-y-4' },
            h('h3', { className: 'text-base font-bold text-blue-600 border-b pb-2', style: { borderColor: 'var(--border-subtle)' } }, lang === 'fr' ? sec.frTitle : sec.enTitle),
            h('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
              visibleQuestions.map(q => {
                const val = (workspace.answers && workspace.answers[q.id]) || '';
                return h('div', { key: q.id, className: q.type === 'textarea' ? 'md:col-span-2' : '' },
                  h('label', { className: 'block text-xs font-semibold mb-1.5', style: { color: 'var(--text-secondary)' } }, lang === 'fr' ? q.fr : q.en),
                  q.type === 'select' ? h('select', { className: 'ft-select w-full', value: val, onChange: e => setAnswer(q.id, e.target.value) },
                    h('option', { value: '' }, t.quest.selectPlaceholder),
                    q.options.map(opt => h('option', { key: opt, value: opt }, opt))
                  ) : q.type === 'textarea' ? h('textarea', { className: 'ft-textarea w-full', rows: 2, value: val, onChange: e => setAnswer(q.id, e.target.value) })
                    : h('input', { className: 'ft-input w-full', value: val, onChange: e => setAnswer(q.id, e.target.value) })
                );
              })
            )
          );
        }),

        // Custom Questions Section
        h('div', { className: 'ft-card p-5 space-y-3 no-print' },
          h('form', { onSubmit: addCustomQuestion, className: 'flex gap-2' },
            h('input', { className: 'ft-input flex-1', placeholder: t.quest.customQPlaceholder, value: customLabel, onChange: e => setCustomLabel(e.target.value) }),
            h('button', { type: 'submit', className: 'ft-btn-primary', disabled: !customLabel.trim() }, t.quest.addCustomQ)
          ),
          (workspace.customQuestions || []).map(cq =>
            h('div', { key: cq.id, className: 'flex flex-col gap-1' },
              h('label', { className: 'text-xs font-semibold', style: { color: 'var(--text-secondary)' } }, cq.label),
              h('input', { className: 'ft-input w-full', value: (workspace.answers && workspace.answers[cq.id]) || '', onChange: e => setAnswer(cq.id, e.target.value) })
            )
          )
        )
      ) : null,

      // SUB-TAB 2: SAVED CLIENTS, STATISTICS & CONSOLIDATED REPORTS
      subTab === 'clients' ? h('div', { className: 'space-y-5' },
        // Multi-Client Statistics Cards
        h('div', { className: 'grid grid-cols-1 md:grid-cols-3 gap-4 no-print' },
          h(KpiCard, {
            title: t.quest.totalClients,
            value: `${clientStats.totalClients}`,
            iconBg: 'bg-blue-500/10',
            iconColor: 'text-blue-600',
            svgPath: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z'
          }),
          h(KpiCard, {
            title: t.quest.avgCompletion,
            value: `${clientStats.avgCompletionPct}%`,
            iconBg: 'bg-emerald-500/10',
            iconColor: 'text-emerald-600',
            svgPath: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
          }),
          h(KpiCard, {
            title: t.quest.byProgram,
            value: `IGA ${clientStats.byType.IGA} · PAM ${clientStats.byType.PAM}`,
            sub: `IGA+PAM: ${clientStats.byType['IGA + PAM']}`,
            iconBg: 'bg-violet-500/10',
            iconColor: 'text-violet-600',
            svgPath: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z'
          })
        ),

        // 6-Section Average Completion Bars
        savedClients.length > 0 ? h('div', { className: 'ft-card p-5 space-y-3 no-print' },
          h('h3', { className: 'text-sm font-bold' }, t.quest.sectionAvgTitle),
          h('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-3' },
            clientStats.sectionAverages.map(sec =>
              h('div', { key: sec.id, className: 'space-y-1' },
                h('div', { className: 'flex justify-between text-xs font-medium' },
                  h('span', null, lang === 'fr' ? sec.frTitle : sec.enTitle),
                  h('span', { className: 'font-bold text-blue-600' }, `${sec.avgPct}%`)
                ),
                h('div', { className: 'w-full h-2 rounded-full overflow-hidden', style: { background: 'var(--bg-input)' } },
                  h('div', { className: 'h-full bg-blue-600 rounded-full', style: { width: `${sec.avgPct}%` } })
                )
              )
            )
          )
        ) : null,

        // Global Actions Bar
        h('div', { className: 'ft-card p-4 flex flex-wrap items-center justify-between gap-2 no-print' },
          h('span', { className: 'text-sm font-bold' }, t.quest.statsTitle),
          h('div', { className: 'flex flex-wrap gap-2' },
            h('button', {
              className: 'ft-btn-primary',
              disabled: savedClients.length === 0,
              onClick: () => setReportTarget('ALL')
            }, t.quest.reportAllPdf),
            h('button', {
              className: 'ft-btn-secondary',
              disabled: savedClients.length === 0,
              onClick: () => Engine.exportAllClientsScopingXlsx(savedClients, lang)
            }, t.quest.exportAllXlsx),
            h('button', {
              className: 'ft-btn-secondary text-rose-500',
              disabled: savedClients.length === 0,
              onClick: handleClearAllClients
            }, confirmClearAll ? t.quest.confirmClearAll : t.quest.clearAllClients)
          )
        ),

        // Saved Clients Table
        h('div', { className: 'ft-card p-5 overflow-x-auto no-print' },
          savedClients.length === 0
            ? h('div', { className: 'text-sm text-center py-8', style: { color: 'var(--text-muted)' } }, t.quest.noSavedClients)
            : h('table', { className: 'ft-table' },
                h('thead', null,
                  h('tr', null,
                    h('th', null, 'Client'),
                    h('th', null, 'Programme'),
                    h('th', null, '%'),
                    h('th', null, t.quest.lastUpdated),
                    h('th', null, 'Actions')
                  )
                ),
                h('tbody', null,
                  savedClients.map(c => {
                    const cProg = Engine.calculateQuestionnaireProgress({ answers: c.answers || {}, customQuestions: c.customQuestions || [] });
                    return h('tr', { key: c.id },
                      h('td', { className: 'font-bold' }, c.clientName),
                      h('td', { className: 'text-xs' }, c.programType || '—'),
                      h('td', null, h('span', { className: 'px-2 py-0.5 rounded-full text-xs font-bold bg-blue-500/10 text-blue-600' }, `${cProg.pct}% (${cProg.answered}/${cProg.total})`)),
                      h('td', { className: 'text-xs', style: { color: 'var(--text-muted)' } }, c.updatedAt),
                      h('td', null,
                        h('div', { className: 'flex flex-wrap gap-1.5' },
                          h('button', { className: 'ft-btn-secondary text-xs py-1 px-2', onClick: () => handleEditSavedClient(c) }, t.quest.edit),
                          h('button', { className: 'ft-btn-secondary text-xs py-1 px-2', onClick: () => setReportTarget(c) }, t.quest.reportPdf),
                          h('button', { className: 'ft-btn-secondary text-xs py-1 px-2', onClick: () => Engine.exportClientScopingXlsx(c, lang) }, t.quest.exportXlsx),
                          h('button', { className: 'ft-btn-secondary text-xs py-1 px-2 text-rose-500', onClick: () => handleDeleteSavedClient(c.id) }, t.quest.deleteClient)
                        )
                      )
                    );
                  })
                )
              )
        ),

        // Printable Report Preview (Single Client OR All Clients)
        reportTarget ? h('div', { className: 'ft-card p-6 space-y-5 border-blue-400' },
          h('div', { className: 'flex flex-wrap items-center justify-between gap-3 border-b pb-3', style: { borderColor: 'var(--border-subtle)' } },
            h('div', null,
              h('div', { className: 'text-xs font-bold uppercase text-blue-600' }, 'Yousecops IGA/PAM Toolkit'),
              h('h3', { className: 'text-lg font-bold' },
                reportTarget === 'ALL' ? t.quest.allClientsReportTitle : `${t.quest.singleClientReportTitle} — ${reportTarget.clientName}`
              ),
              h('div', { className: 'text-xs', style: { color: 'var(--text-muted)' } }, `${new Date().toISOString().slice(0, 10)} · Y0C3F`)
            ),
            h('div', { className: 'flex gap-2 no-print' },
              h('button', { className: 'ft-btn-primary', onClick: () => window.print() }, t.quest.printReport),
              h('button', { className: 'ft-btn-secondary', onClick: () => setReportTarget(null) }, t.quest.closeReport)
            )
          ),

          reportTarget === 'ALL' ? h('div', { className: 'space-y-4' },
            h('div', { className: 'grid grid-cols-3 gap-3 text-xs' },
              h('div', { className: 'ft-card-soft p-3' }, h('div', { style: { color: 'var(--text-muted)' } }, t.quest.totalClients), h('div', { className: 'text-lg font-bold' }, clientStats.totalClients)),
              h('div', { className: 'ft-card-soft p-3' }, h('div', { style: { color: 'var(--text-muted)' } }, t.quest.avgCompletion), h('div', { className: 'text-lg font-bold text-blue-600' }, `${clientStats.avgCompletionPct}%`)),
              h('div', { className: 'ft-card-soft p-3' }, h('div', { style: { color: 'var(--text-muted)' } }, t.quest.byProgram), h('div', { className: 'text-sm font-bold' }, `IGA: ${clientStats.byType.IGA} · PAM: ${clientStats.byType.PAM} · IGA+PAM: ${clientStats.byType['IGA + PAM']}`))
            ),
            savedClients.map(c => {
              const cp = Engine.calculateQuestionnaireProgress({ answers: c.answers || {}, customQuestions: c.customQuestions || [] });
              return h('div', { key: c.id, className: 'ft-card-soft p-4 space-y-2 text-xs' },
                h('div', { className: 'flex justify-between font-bold text-sm' },
                  h('span', null, `${c.clientName} (${c.programType || '—'})`),
                  h('span', { className: 'text-blue-600' }, `${cp.pct}% (${cp.answered}/${cp.total})`)
                ),
                h('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-1.5' },
                  Object.entries(c.answers || {}).filter(([, v]) => String(v).trim() !== '').map(([k, v]) => {
                    let qLabel = k;
                    for (const sec of Catalog.SCOPING_QUESTIONNAIRE) {
                      const found = sec.questions.find(q => q.id === k);
                      if (found) { qLabel = lang === 'fr' ? found.fr : found.en; break; }
                    }
                    return h('div', { key: k }, h('span', { className: 'font-semibold' }, `${qLabel}: `), h('span', { style: { color: 'var(--text-secondary)' } }, v));
                  })
                )
              );
            })
          ) : h('div', { className: 'space-y-4' },
            Catalog.SCOPING_QUESTIONNAIRE.map(sec =>
              h('div', { key: sec.id, className: 'space-y-1.5' },
                h('h4', { className: 'text-sm font-bold text-blue-600' }, lang === 'fr' ? sec.frTitle : sec.enTitle),
                sec.questions.map(q => {
                  const ans = (reportTarget.answers && reportTarget.answers[q.id]) || '—';
                  return h('div', { key: q.id, className: 'text-xs flex justify-between gap-4 border-b py-1', style: { borderColor: 'var(--border-subtle)' } },
                    h('span', { className: 'font-medium' }, lang === 'fr' ? q.fr : q.en),
                    h('span', { className: 'text-right font-semibold', style: { color: ans === '—' ? 'var(--text-muted)' : 'var(--text-primary)' } }, ans)
                  );
                })
              )
            )
          )
        ) : null
      ) : null
    );
  }

  function EstimatorView({ workspace, t, onUpdate }) {
    const [appName, setAppName] = React.useState('');
    const [connType, setConnType] = React.useState('scim');
    const [comp, setComp] = React.useState('Medium');
    const [envs, setEnvs] = React.useState(2);

    const lang = workspace.lang || 'fr';
    const Catalog = globalScope.ToolkitCatalog;
    const Engine = globalScope.ToolkitEngine;
    const cfg = workspace.estimationConfig;
    const est = Engine.calculateProjectEstimate(workspace.applications, cfg);

    const addApp = (e) => {
      e.preventDefault();
      if (!appName.trim()) return;
      const newApp = {
        id: 'app-' + Date.now(),
        name: appName.trim(),
        connectorType: connType,
        complexity: comp,
        environments: Number(envs),
        waveId: ''
      };
      onUpdate({ ...workspace, applications: [newApp, ...workspace.applications] });
      setAppName('');
    };

    const handleImport = (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const ext = file.name.split('.').pop().toLowerCase();
      if (ext === 'csv' && typeof Papa !== 'undefined') {
        Papa.parse(file, {
          header: true,
          skipEmptyLines: true,
          complete: (res) => {
            const apps = Engine.parseImportedApps(res.data);
            onUpdate({ ...workspace, applications: [...apps, ...workspace.applications] });
          }
        });
      } else if ((ext === 'xlsx' || ext === 'xls') && typeof XLSX !== 'undefined') {
        const reader = new FileReader();
        reader.onload = (ev) => {
          const wb = XLSX.read(ev.target.result, { type: 'array' });
          const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]]);
          const apps = Engine.parseImportedApps(rows);
          onUpdate({ ...workspace, applications: [...apps, ...workspace.applications] });
        };
        reader.readAsArrayBuffer(file);
      }
      e.target.value = '';
    };

    return h('div', { className: 'space-y-5' },
      h('div', { className: 'ft-card p-5 flex flex-wrap items-center justify-between gap-3' },
        h('div', null,
          h('h2', { className: 'text-xl font-bold' }, t.est.title),
          h('p', { className: 'text-xs mt-1', style: { color: 'var(--text-secondary)' } }, t.est.subtitle)
        ),
        h('div', { className: 'flex flex-wrap gap-2' },
          h('button', {
            className: 'ft-btn-secondary',
            onClick: () => Engine.exportCsv([
              { name: 'SAP S/4HANA', connectorType: 'native', complexity: 'High', environments: 3 },
              { name: 'Salesforce', connectorType: 'scim', complexity: 'Low', environments: 2 }
            ], 'Yousecops_Apps_Import_Template.csv')
          }, t.docs.downloadTpl),
          h('label', { className: 'ft-btn-secondary cursor-pointer' },
            t.est.importCsv,
            h('input', { type: 'file', accept: '.csv,.xlsx,.xls', className: 'hidden', onChange: handleImport })
          )
        )
      ),

      h('div', { className: 'ft-card-soft p-3 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200' }, t.est.disclaimer),

      // KPI Summary
      h('div', { className: 'grid grid-cols-2 lg:grid-cols-4 gap-4' },
        h(KpiCard, { title: t.est.bestCase, value: `${est.bestCaseDays} ${t.dash.daysUnit}`, iconBg: 'bg-emerald-500/10', iconColor: 'text-emerald-600', svgPath: 'M5 13l4 4L19 7' }),
        h(KpiCard, { title: t.est.mostLikely, value: `${est.mostLikelyDays} ${t.dash.daysUnit}`, sub: `+${cfg.contingencyPct}% (${est.contingencyDays}d)`, iconBg: 'bg-blue-500/10', iconColor: 'text-blue-600', svgPath: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' }),
        h(KpiCard, { title: t.est.worstCase, value: `${est.worstCaseDays} ${t.dash.daysUnit}`, iconBg: 'bg-amber-500/10', iconColor: 'text-amber-600', svgPath: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z' }),
        h(KpiCard, { title: t.est.estCost, value: `${est.estimatedCost.toLocaleString()}`, sub: `${cfg.dailyRate} / d`, iconBg: 'bg-violet-500/10', iconColor: 'text-violet-600', svgPath: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z' })
      ),

      // Add App & Config Form
      h('div', { className: 'ft-card p-5 space-y-4' },
        h('form', { onSubmit: addApp, className: 'grid grid-cols-1 md:grid-cols-5 gap-3 items-end' },
          h('div', { className: 'md:col-span-2' },
            h('label', { className: 'block text-xs font-semibold mb-1', style: { color: 'var(--text-secondary)' } }, t.est.appName),
            h('input', { className: 'ft-input w-full', placeholder: 'SAP, Salesforce, AD...', value: appName, onChange: e => setAppName(e.target.value) })
          ),
          h('div', null,
            h('label', { className: 'block text-xs font-semibold mb-1', style: { color: 'var(--text-secondary)' } }, t.est.connector),
            h('select', { className: 'ft-select w-full', value: connType, onChange: e => setConnType(e.target.value) },
              Catalog.CONNECTORS.map(c => h('option', { key: c.id, value: c.id }, `${lang === 'fr' ? c.fr : c.en} (${c.baseDays}d)`))
            )
          ),
          h('div', { className: 'flex gap-2' },
            h('div', { className: 'w-1/2' },
              h('label', { className: 'block text-xs font-semibold mb-1', style: { color: 'var(--text-secondary)' } }, t.est.complexity),
              h('select', { className: 'ft-select w-full', value: comp, onChange: e => setComp(e.target.value) },
                h('option', { value: 'Low' }, t.common.low),
                h('option', { value: 'Medium' }, t.common.medium),
                h('option', { value: 'High' }, t.common.high)
              )
            ),
            h('div', { className: 'w-1/2' },
              h('label', { className: 'block text-xs font-semibold mb-1', style: { color: 'var(--text-secondary)' } }, t.est.envs),
              h('select', { className: 'ft-select w-full', value: envs, onChange: e => setEnvs(e.target.value) },
                h('option', { value: 1 }, '1'),
                h('option', { value: 2 }, '2'),
                h('option', { value: 3 }, '3')
              )
            )
          ),
          h('button', { type: 'submit', className: 'ft-btn-primary', disabled: !appName.trim() }, t.est.addApp)
        ),

        // Multipliers quick settings
        h('div', { className: 'grid grid-cols-2 md:grid-cols-5 gap-3 pt-3 border-t text-xs', style: { borderColor: 'var(--border-subtle)' } },
          h('div', null,
            h('label', { className: 'block mb-1', style: { color: 'var(--text-muted)' } }, t.est.dailyRate),
            h('input', { type: 'number', className: 'ft-input w-full', value: cfg.dailyRate, onChange: e => onUpdate({ ...workspace, estimationConfig: { ...cfg, dailyRate: Number(e.target.value) || 0 } }) })
          ),
          h('div', null,
            h('label', { className: 'block mb-1', style: { color: 'var(--text-muted)' } }, t.est.contingency),
            h('input', { type: 'number', className: 'ft-input w-full', value: cfg.contingencyPct, onChange: e => onUpdate({ ...workspace, estimationConfig: { ...cfg, contingencyPct: Number(e.target.value) || 0 } }) })
          ),
          ['Low', 'Medium', 'High'].map(lvl =>
            h('div', { key: lvl },
              h('label', { className: 'block mb-1', style: { color: 'var(--text-muted)' } }, `${t.common[lvl.toLowerCase()]} ×`),
              h('input', {
                type: 'number', step: '0.1', className: 'ft-input w-full',
                value: cfg.complexityMultipliers[lvl],
                onChange: e => onUpdate({ ...workspace, estimationConfig: { ...cfg, complexityMultipliers: { ...cfg.complexityMultipliers, [lvl]: Number(e.target.value) || 1 } } })
              })
            )
          )
        )
      ),

      // Apps Table
      h('div', { className: 'ft-card p-5 overflow-x-auto' },
        est.appBreakdown.length === 0
          ? h('div', { className: 'text-sm text-center py-8', style: { color: 'var(--text-muted)' } }, t.est.emptyApps)
          : h('table', { className: 'ft-table' },
              h('thead', null, h('tr', null, h('th', null, t.est.appName), h('th', null, t.est.connector), h('th', null, t.est.complexity), h('th', null, t.est.envs), h('th', null, 'Formule'), h('th', null, t.dash.daysUnit), h('th', null, ''))),
              h('tbody', null,
                est.appBreakdown.map(a => {
                  const connMeta = Catalog.CONNECTORS.find(c => c.id === a.connectorType);
                  const connLabel = connMeta ? (lang === 'fr' ? connMeta.fr : connMeta.en) : a.connectorType;
                  return h('tr', { key: a.id },
                    h('td', { className: 'font-semibold' }, a.name),
                    h('td', { className: 'text-xs' }, connLabel),
                    h('td', { className: 'text-xs' }, t.common[a.complexity.toLowerCase()] || a.complexity),
                    h('td', { className: 'text-xs' }, a.environments),
                    h('td', { className: 'font-mono text-xs', style: { color: 'var(--text-muted)' } }, `${a.baseDays} × ${a.compMult} × ${a.envMult}`),
                    h('td', { className: 'font-bold text-blue-600' }, `${a.days}`),
                    h('td', null,
                      h('button', {
                        className: 'text-xs text-rose-500 hover:underline',
                        onClick: () => onUpdate({ ...workspace, applications: workspace.applications.filter(x => x.id !== a.id) })
                      }, t.common.delete)
                    )
                  );
                })
              )
            )
      )
    );
  }

  globalScope.ToolkitViewsCore = {
    KpiCard,
    DashboardView,
    QuestionnaireView,
    EstimatorView
  };
})(window);

(function () {
  'use strict';

  const h = React.createElement;
  const Catalog = window.ToolkitCatalog;
  const Engine = window.ToolkitEngine;
  const Core = window.ToolkitViewsCore;
  const Delivery = window.ToolkitViewsDelivery;

  const NAV_KEYS = [
    { id: 'dashboard', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'questionnaire', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z' },
    { id: 'estimator', icon: 'M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z' },
    { id: 'raci_waves', icon: 'M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2' },
    { id: 'checklist', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
    { id: 'comparator', icon: 'M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3' },
    { id: 'docs', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' }
  ];

  function App() {
    const [workspace, setWorkspace] = React.useState(null);
    const [activeTab, setActiveTab] = React.useState('dashboard');
    const [searchQuery, setSearchQuery] = React.useState('');

    React.useEffect(() => {
      Engine.loadWorkspace().then(ws => setWorkspace(ws));
    }, []);

    React.useEffect(() => {
      if (workspace) {
        document.documentElement.setAttribute('data-theme', workspace.theme || 'light');
      }
    }, [workspace]);

    const updateWorkspace = React.useCallback((nextWs) => {
      setWorkspace(nextWs);
      Engine.saveWorkspace(nextWs);
    }, []);

    if (!workspace) {
      return h('div', { className: 'min-h-screen flex items-center justify-center text-sm', style: { color: 'var(--text-secondary)' } }, 'Loading...');
    }

    const lang = workspace.lang || 'fr';
    const t = Catalog.I18N[lang] || Catalog.I18N.fr;
    const theme = workspace.theme || 'light';

    return h('div', { className: 'min-h-screen flex' },
      // FlowTask Left Sidebar
      h('aside', { className: 'ft-sidebar w-64 shrink-0 flex flex-col justify-between p-4 no-print hidden md:flex' },
        h('div', { className: 'space-y-6' },
          h('div', { className: 'flex items-center gap-2.5 px-2' },
            h('div', { className: 'w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold text-sm shadow-sm' }, 'Y'),
            h('div', null,
              h('div', { className: 'font-bold text-sm leading-tight' }, 'Yousecops'),
              h('div', { className: 'text-[11px]', style: { color: 'var(--text-muted)' } }, t.appSub)
            )
          ),
          h('nav', { className: 'space-y-1' },
            NAV_KEYS.map(item =>
              h('button', {
                key: item.id,
                className: `ft-nav-item w-full text-left ${activeTab === item.id ? 'active' : ''}`,
                onClick: () => setActiveTab(item.id)
              },
                h('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: '2', className: 'w-4 h-4 shrink-0' },
                  h('path', { strokeLinecap: 'round', strokeLinejoin: 'round', d: item.icon })
                ),
                h('span', { className: 'truncate' }, t.nav[item.id])
              )
            )
          )
        ),

        // Bottom Blue Gradient Export Card (FlowTask Style)
        h('div', { className: 'ft-export-box p-4 space-y-2.5' },
          h('div', { className: 'font-bold text-sm' }, t.exportCard.title),
          h('p', { className: 'text-[11px] opacity-90 leading-relaxed' }, t.exportCard.desc),
          h('button', {
            className: 'w-full py-2 rounded-xl bg-white text-blue-600 font-bold text-xs shadow-sm hover:bg-blue-50 transition-colors cursor-pointer',
            onClick: () => Engine.exportWorkspaceXlsx(workspace)
          }, t.exportCard.btn)
        )
      ),

      // Main Workspace Area
      h('div', { className: 'flex-1 flex flex-col min-w-0' },
        // Top Header
        h('header', { className: 'ft-topbar ft-surface border-b px-4 md:px-6 py-3 flex flex-wrap items-center justify-between gap-3 no-print' },
          h('div', { className: 'flex items-center gap-2 flex-1 min-w-[220px]' },
            h('select', {
              className: 'ft-select w-56 md:w-64 font-semibold',
              value: workspace.activeClientId || '',
              onChange: e => {
                const selectedId = e.target.value;
                if (!selectedId) {
                  updateWorkspace({
                    ...workspace,
                    activeClientId: null,
                    projectName: '',
                    answers: {},
                    customQuestions: []
                  });
                  return;
                }
                const found = (workspace.savedClients || []).find(c => c.id === selectedId);
                if (found) {
                  updateWorkspace({
                    ...workspace,
                    activeClientId: found.id,
                    projectName: found.clientName,
                    answers: JSON.parse(JSON.stringify(found.answers || {})),
                    customQuestions: JSON.parse(JSON.stringify(found.customQuestions || []))
                  });
                }
              }
            },
              h('option', { value: '' }, `— ${t.quest.newClient} —`),
              (workspace.savedClients || []).map(c =>
                h('option', { key: c.id, value: c.id }, c.programType ? `${c.clientName} (${c.programType})` : c.clientName)
              )
            ),
            h('button', {
              className: 'ft-btn-secondary text-xs py-1.5 px-2.5 font-bold',
              title: t.quest.newClient,
              onClick: () => {
                updateWorkspace({
                  ...workspace,
                  activeClientId: null,
                  projectName: '',
                  answers: {},
                  customQuestions: []
                });
                setActiveTab('questionnaire');
              }
            }, '+'),
            h('input', {
              className: 'ft-input w-44 md:w-60 hidden sm:block',
              placeholder: t.topbar.searchPlaceholder,
              value: searchQuery,
              onChange: e => setSearchQuery(e.target.value)
            })
          ),

          h('div', { className: 'flex items-center gap-2 flex-wrap' },
            // Mobile Nav Select
            h('select', {
              className: 'ft-select md:hidden text-xs',
              value: activeTab,
              onChange: e => setActiveTab(e.target.value)
            },
              NAV_KEYS.map(n => h('option', { key: n.id, value: n.id }, t.nav[n.id]))
            ),

            // FR / EN Toggle
            h('div', { className: 'flex rounded-lg border overflow-hidden', style: { borderColor: 'var(--border-subtle)' } },
              h('button', {
                className: `px-2.5 py-1 text-xs font-bold cursor-pointer ${lang === 'fr' ? 'bg-blue-600 text-white' : ''}`,
                onClick: () => updateWorkspace({ ...workspace, lang: 'fr' })
              }, 'FR'),
              h('button', {
                className: `px-2.5 py-1 text-xs font-bold cursor-pointer ${lang === 'en' ? 'bg-blue-600 text-white' : ''}`,
                onClick: () => updateWorkspace({ ...workspace, lang: 'en' })
              }, 'EN')
            ),

            // Theme Toggle
            h('button', {
              className: 'ft-btn-secondary text-xs py-1.5 px-2.5',
              onClick: () => updateWorkspace({ ...workspace, theme: theme === 'light' ? 'dark' : 'light' })
            }, theme === 'light' ? t.topbar.dark : t.topbar.light),

            h('button', {
              className: 'ft-btn-secondary text-xs py-1.5 px-2.5',
              onClick: () => Engine.exportWorkspaceXlsx(workspace)
            }, t.topbar.exportAll),

            h('button', {
              className: 'ft-btn-secondary text-xs py-1.5 px-2.5 text-rose-500',
              onClick: () => updateWorkspace(Catalog.createEmptyWorkspace())
            }, t.topbar.reset),

            h('div', { className: 'flex items-center gap-2 pl-2 border-l', style: { borderColor: 'var(--border-subtle)' } },
              h('div', { className: 'w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold' }, 'Y'),
              h('span', { className: 'text-xs font-bold hidden sm:inline' }, 'Y0C3F')
            )
          )
        ),

        // Content Body
        h('main', { className: 'p-4 md:p-6 flex-1 overflow-y-auto' },
          activeTab === 'dashboard' ? h(Core.DashboardView, { workspace, t, onNavigate: setActiveTab }) : null,
          activeTab === 'questionnaire' ? h(Core.QuestionnaireView, { workspace, t, searchQuery, onUpdate: updateWorkspace }) : null,
          activeTab === 'estimator' ? h(Core.EstimatorView, { workspace, t, onUpdate: updateWorkspace }) : null,
          activeTab === 'raci_waves' ? h(Delivery.RaciWavesView, { workspace, t, onUpdate: updateWorkspace }) : null,
          activeTab === 'checklist' ? h(Delivery.ChecklistView, { workspace, t, onUpdate: updateWorkspace }) : null,
          activeTab === 'comparator' ? h(Delivery.ComparatorView, { workspace, t, onUpdate: updateWorkspace }) : null,
          activeTab === 'docs' ? h(Delivery.DocsModopView, { workspace, t }) : null
        )
      )
    );
  }

  const rootEl = document.getElementById('root');
  if (ReactDOM.createRoot) {
    ReactDOM.createRoot(rootEl).render(h(App));
  } else {
    ReactDOM.render(h(App), rootEl);
  }
})();

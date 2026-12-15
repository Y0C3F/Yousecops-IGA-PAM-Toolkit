(function (globalScope) {
  'use strict';

  const I18N = {
    fr: {
      appTitle: 'Yousecops IGA/PAM Toolkit',
      appSub: 'Boîte à outils Consultant',
      nav: {
        dashboard: 'Tableau de bord',
        questionnaire: 'Questionnaire cadrage',
        estimator: 'Estimateur d’effort',
        raci_waves: 'RACI & Vagues',
        checklist: 'Recette & Go-Live',
        comparator: 'Comparateur IGA/PAM',
        docs: 'Docs & ModOp'
      },
      topbar: {
        searchPlaceholder: 'Rechercher une question, app, critère...',
        projectPlaceholder: 'Nom du projet client...',
        exportAll: 'Exporter XLSX',
        printPdf: 'PDF / Imprimer',
        reset: 'Réinitialiser',
        dark: 'Mode Sombre',
        light: 'Mode Clair'
      },
      exportCard: {
        title: 'Dossier Consultant',
        desc: 'Exportez vos données réelles en Excel ou PDF à tout moment.',
        btn: 'Exporter le dossier'
      },
      dash: {
        welcome: 'Espace de travail Consultant IAM',
        subtitle: 'Suite modulaire pour cadrer, estimer, planifier, recetter et comparer vos projets IGA / PAM — sans données fictives.',
        kpiQuest: 'Questionnaire cadrage',
        kpiApps: 'Applications listées',
        kpiEffort: 'Effort estimé',
        kpiGoLive: 'Préparation Go-Live',
        progressTitle: 'Avancement par outil',
        overviewTitle: 'Synthèse Recette & Go-Live',
        quickActions: 'Démarrer un module',
        daysUnit: 'j/h',
        answered: 'répondues',
        ready: 'PRÊT',
        blocked: 'BLOQUÉ',
        inWaves: 'dans les vagues',
        emptyHint: 'Aucune donnée saisie. Commencez par le Questionnaire de cadrage ou ajoutez vos applications dans l’Estimateur.'
      },
      quest: {
        title: 'Générateur de Questionnaire de Cadrage',
        subtitle: 'Périmètre, sources d’identité, volumétrie, IGA, PAM et sécurité — toutes les questions clés pour vos ateliers.',
        allSections: 'Toutes les sections',
        onlyUnanswered: 'Non répondues uniquement',
        allQuestions: 'Toutes',
        selectPlaceholder: '-- Sélectionner --',
        addCustomQ: '+ Ajouter une question',
        customQPlaceholder: 'Intitulé de la question personnalisée...',
        exportCsv: 'Exporter CSV',
        tabForm: 'Formulaire',
        tabClients: 'Clients & Rapports',
        clientNamePlaceholder: 'Nom du client à sauvegarder...',
        saveClient: 'Sauvegarder client',
        updateClient: 'Mettre à jour client',
        newClient: 'Nouveau client',
        resetForm: 'Réinitialiser formulaire',
        editingBadge: 'Édition',
        statsTitle: 'Statistiques Multi-Clients',
        totalClients: 'Clients sauvegardés',
        avgCompletion: 'Complétion moyenne',
        byProgram: 'Répartition par programme',
        sectionAvgTitle: 'Taux de réponse moyen par section',
        noSavedClients: 'Aucun client sauvegardé pour le moment. Remplissez le formulaire et cliquez sur "Sauvegarder client".',
        edit: 'Modifier',
        reportPdf: 'Rapport PDF',
        exportXlsx: 'Export XLSX',
        deleteClient: 'Supprimer',
        reportAllPdf: 'Rapport Tous les Clients (PDF)',
        exportAllXlsx: 'Exporter Tous les Clients (XLSX)',
        clearAllClients: 'Tout supprimer',
        confirmClearAll: 'Confirmer suppression ?',
        closeReport: 'Fermer',
        printReport: 'Imprimer / Enregistrer PDF',
        lastUpdated: 'Mis à jour',
        allClientsReportTitle: 'Rapport Consolidé Multi-Clients — Cadrage IGA / PAM',
        singleClientReportTitle: 'Rapport de Cadrage Client — IGA / PAM'
      },
      est: {
        title: 'Estimateur d’Effort d’Intégration',
        subtitle: 'Formule transparente : Nb applications × Type de connecteur × Complexité × Environnements.',
        disclaimer: 'Hypothèses de départ configurables (non normatives) — ajustez les coefficients selon le contexte client.',
        appName: 'Nom de l’application',
        connector: 'Type de connecteur',
        complexity: 'Complexité',
        envs: 'Environnements',
        addApp: '+ Ajouter',
        importCsv: 'Importer CSV/XLSX',
        dailyRate: 'TJM (€ / $)',
        contingency: 'Marge (%)',
        bestCase: 'Optimiste',
        mostLikely: 'Probable',
        worstCase: 'Pessimiste',
        estCost: 'Budget estimé',
        emptyApps: 'Aucune application ajoutée. Saisissez une application ci-dessus pour calculer l’effort.'
      },
      raci: {
        tabRaci: 'Matrice RACI',
        tabWaves: 'Plan de déploiement par vagues',
        loadTemplate: 'Charger modèle :',
        addRow: '+ Ajouter activité',
        rowPlaceholder: 'Nouvelle activité...',
        validMsg: 'Gouvernance RACI valide (chaque ligne a 1 A et ≥1 R).',
        invalidMsg: 'Attention : ligne(s) sans A unique ou sans R.',
        clickHint: 'Cliquez une cellule pour changer : — → R → A → C → I',
        backlog: 'Backlog (Non assignées)',
        wave1: 'Vague 1 — Socle',
        wave2: 'Vague 2 — Cœur',
        wave3: 'Vague 3 — Final',
        moveTo: 'Déplacer vers',
        colActivity: 'Activité'
      },
      check: {
        title: 'Checklist de Recette & Go-Live par Composant',
        subtitle: 'Suivez la recette technique par composant et validez les critères obligatoires de mise en production.',
        statusBlocked: 'GO-LIVE BLOQUÉ',
        statusReady: 'GO-LIVE VALIDÉ',
        blockersLabel: 'critère(s) obligatoire(s) ou bloquant(s) restant(s)',
        loadDefaults: 'Charger checklists IGA/PAM standard',
        addItem: '+ Ajouter contrôle',
        itemPlaceholder: 'Description du test ou contrôle...',
        component: 'Composant',
        mandatory: 'Obligatoire',
        statuses: { todo: 'À faire', progress: 'En cours', pass: 'Validé', blocked: 'Bloqué', na: 'N/A' }
      },
      comp: {
        title: 'Comparateur de Solutions IGA / PAM',
        subtitle: 'Poids personnalisables (1–5) et notation (0–5) avec traçabilité. Les critères "Non évalué" ne pénalisent jamais un éditeur.',
        domainIga: 'Solutions IGA',
        domainPam: 'Solutions PAM',
        addCrit: '+ Ajouter critère',
        critPlaceholder: 'Nouveau critère d’évaluation...',
        weight: 'Poids',
        unscored: 'Non évalué',
        coverage: 'Couverture',
        colCriterion: 'Critère',
        provenances: { unknown: 'Non évalué', validate: 'À valider', user: 'Saisi', verified: 'Vérifié' }
      },
      docs: {
        title: 'Documentation & Mode Opératoire (ModOp)',
        subtitle: 'Guide pas-à-pas pour les consultants IAM : workflow d’atelier, import CSV/XLSX, formules de calcul et sécurité.',
        modopTitle: 'Mode Opératoire Consultant (5 étapes)',
        steps: [
          { n: '1', title: 'Cadrage (Questionnaire)', desc: 'Saisissez le nom du projet en haut puis menez l’atelier sur les 6 sections (53 questions). Utilisez le filtre "Non répondues" pour identifier les manques et exportez en PDF/CSV.' },
          { n: '2', title: 'Estimation d’effort', desc: 'Ajoutez vos applications manuellement ou importez un CSV/XLSX. Ajustez le TJM, la marge (%) et les coefficients multiplicateurs selon le contexte client.' },
          { n: '3', title: 'Gouvernance RACI & Vagues', desc: 'Chargez un modèle RACI (IGA, PAM ou Combiné), cliquez sur les cellules (R/A/C/I) pour valider la gouvernance, puis répartissez les applications dans les Vagues 1 à 3.' },
          { n: '4', title: 'Recette & Go-Live par composant', desc: 'Chargez la checklist standard et suivez l’avancement par composant. Le statut reste BLOQUÉ tant qu’un critère obligatoire est non validé ou bloqué.' },
          { n: '5', title: 'Comparateur IGA / PAM & Export', desc: 'Ajustez les poids (1–5) et notez les éditeurs (0–5) avec traçabilité. Les critères "Non évalué" ne pénalisent jamais un éditeur. Exportez le dossier complet en XLSX.' }
        ],
        importTitle: 'Guide d’import CSV / XLSX (Estimateur)',
        importDesc: 'Votre fichier CSV ou Excel doit contenir la première ligne d’en-tête avec ces colonnes exactes :',
        downloadTpl: 'Télécharger modèle CSV',
        cols: [
          { col: 'name', req: 'Obligatoire', ex: 'SAP S/4HANA, Salesforce, Active Directory' },
          { col: 'connectorType', req: 'Optionnel (défaut: rest)', ex: 'native, scim, rest, ldap, database, jdbc, powershell, flat_file, custom_api, manual' },
          { col: 'complexity', req: 'Optionnel (défaut: Medium)', ex: 'Low, Medium, High' },
          { col: 'environments', req: 'Optionnel (défaut: 2)', ex: '1, 2 ou 3' }
        ],
        formulaTitle: 'Formules & Règles Métier Transparentes',
        formulaEffort: 'Effort App (j/h) = Jours de base connecteur × Multiplicateur Complexité × Multiplicateur Environnements',
        formulaScenarios: 'Optimiste = 85% Base · Probable = Base + Marge (%) · Pessimiste = Probable × 1.35',
        formulaRaci: 'RACI : Chaque activité doit avoir exactement 1 Accountable (A) et au moins 1 Responsible (R).',
        formulaVendor: 'Comparateur : Score pondéré = Σ(Note × Poids) / Σ(Poids notés). Les cases "Non évalué" sont exclues du dénominateur.',
        connTableTitle: 'Référentiel des 10 connecteurs (Hypothèses de départ)',
        secTitle: 'Confidentialité, Persistance & Sécurité',
        secPoints: [
          '100% navigateur : aucune donnée client ne quitte votre poste. Persistance locale dans IndexedDB (YousecopsIGAPAMToolkitDB_v2).',
          'Protection contre l’injection de formules Excel/CSV : les cellules commençant par =, +, -, @ sont automatiquement neutralisées.',
          'Déploiement SaaS entreprise : les règles Firebase multi-tenant (firestore.rules & storage.rules) sont fournies dans le dépôt.'
        ]
      },
      common: {
        low: 'Simple',
        medium: 'Moyenne',
        high: 'Complexe',
        delete: 'Supprimer',
        notes: 'Notes / Preuve'
      }
    },
    en: {
      appTitle: 'Yousecops IGA/PAM Toolkit',
      appSub: 'Consultant Workspace',
      nav: {
        dashboard: 'Dashboard',
        questionnaire: 'Scoping Questionnaire',
        estimator: 'Effort Estimator',
        raci_waves: 'RACI & Waves',
        checklist: 'Testing & Go-Live',
        comparator: 'Vendor Comparator',
        docs: 'Docs & ModOp'
      },
      topbar: {
        searchPlaceholder: 'Search questions, apps, criteria...',
        projectPlaceholder: 'Client project name...',
        exportAll: 'Export XLSX',
        printPdf: 'PDF / Print',
        reset: 'Reset',
        dark: 'Dark Mode',
        light: 'Light Mode'
      },
      exportCard: {
        title: 'Consultant Pack',
        desc: 'Export your real project data to Excel or printable PDF anytime.',
        btn: 'Export Pack'
      },
      dash: {
        welcome: 'IAM Consultant Workspace',
        subtitle: 'Modular toolkit to scope, estimate, plan waves, test go-live, and compare IGA/PAM vendors — zero fake data.',
        kpiQuest: 'Scoping Questionnaire',
        kpiApps: 'Applications Scoped',
        kpiEffort: 'Estimated Effort',
        kpiGoLive: 'Go-Live Readiness',
        progressTitle: 'Progress by Tool',
        overviewTitle: 'Testing & Go-Live Overview',
        quickActions: 'Launch a Tool',
        daysUnit: 'days',
        answered: 'answered',
        ready: 'READY',
        blocked: 'BLOCKED',
        inWaves: 'in waves',
        emptyHint: 'No data entered yet. Start with the Scoping Questionnaire or add applications in the Effort Estimator.'
      },
      quest: {
        title: 'Scoping Questionnaire Generator',
        subtitle: 'Scope, identity sources, volumetry, IGA, PAM & security — all key discovery questions for client workshops.',
        allSections: 'All sections',
        onlyUnanswered: 'Unanswered only',
        allQuestions: 'All',
        selectPlaceholder: '-- Select --',
        addCustomQ: '+ Add question',
        customQPlaceholder: 'Custom question label...',
        exportCsv: 'Export CSV',
        tabForm: 'Scoping Form',
        tabClients: 'Clients & Reports',
        clientNamePlaceholder: 'Client name to save...',
        saveClient: 'Save Client',
        updateClient: 'Update Client',
        newClient: 'New Client',
        resetForm: 'Reset Form',
        editingBadge: 'Editing',
        statsTitle: 'Multi-Client Statistics',
        totalClients: 'Saved Clients',
        avgCompletion: 'Average Completion',
        byProgram: 'By Program Type',
        sectionAvgTitle: 'Average Completion by Section',
        noSavedClients: 'No saved clients yet. Fill out the form and click "Save Client".',
        edit: 'Edit',
        reportPdf: 'PDF Report',
        exportXlsx: 'Export XLSX',
        deleteClient: 'Delete',
        reportAllPdf: 'All Clients Report (PDF)',
        exportAllXlsx: 'Export All Clients (XLSX)',
        clearAllClients: 'Delete All',
        confirmClearAll: 'Confirm Delete All?',
        closeReport: 'Close',
        printReport: 'Print / Save PDF',
        lastUpdated: 'Updated',
        allClientsReportTitle: 'Consolidated Multi-Client Scoping Report — IGA / PAM',
        singleClientReportTitle: 'Client Scoping Report — IGA / PAM'
      },
      est: {
        title: 'Integration Effort Estimator',
        subtitle: 'Transparent formula: Applications × Connector Type × Complexity × Environments.',
        disclaimer: 'Configurable starting assumptions (not industry standards) — adjust multipliers to fit client context.',
        appName: 'Application Name',
        connector: 'Connector Type',
        complexity: 'Complexity',
        envs: 'Environments',
        addApp: '+ Add',
        importCsv: 'Import CSV/XLSX',
        dailyRate: 'Daily Rate',
        contingency: 'Buffer (%)',
        bestCase: 'Best Case',
        mostLikely: 'Most Likely',
        worstCase: 'Worst Case',
        estCost: 'Estimated Cost',
        emptyApps: 'No applications added yet. Add an application above to calculate effort.'
      },
      raci: {
        tabRaci: 'RACI Matrix',
        tabWaves: 'Wave Deployment Plan',
        loadTemplate: 'Load template:',
        addRow: '+ Add activity',
        rowPlaceholder: 'New activity...',
        validMsg: 'RACI Governance valid (each row has 1 A and ≥1 R).',
        invalidMsg: 'Warning: row(s) missing unique A or R.',
        clickHint: 'Click any cell to cycle: — → R → A → C → I',
        backlog: 'Backlog (Unassigned)',
        wave1: 'Wave 1 — Foundation',
        wave2: 'Wave 2 — Core',
        wave3: 'Wave 3 — Final',
        moveTo: 'Move to',
        colActivity: 'Activity'
      },
      check: {
        title: 'Testing & Go-Live Checklist by Component',
        subtitle: 'Track technical testing per component and validate mandatory production cutover gates.',
        statusBlocked: 'GO-LIVE BLOCKED',
        statusReady: 'GO-LIVE READY',
        blockersLabel: 'mandatory or blocking item(s) remaining',
        loadDefaults: 'Load standard IGA/PAM checklists',
        addItem: '+ Add check',
        itemPlaceholder: 'Test or gate description...',
        component: 'Component',
        mandatory: 'Mandatory',
        statuses: { todo: 'To Do', progress: 'In Progress', pass: 'Pass', blocked: 'Blocked', na: 'N/A' }
      },
      comp: {
        title: 'IGA / PAM Vendor Feature Comparator',
        subtitle: 'Customizable weights (1–5) & scoring (0–5) with provenance. "Unknown" items never penalize a vendor.',
        domainIga: 'IGA Solutions',
        domainPam: 'PAM Solutions',
        addCrit: '+ Add criterion',
        critPlaceholder: 'New evaluation criterion...',
        weight: 'Weight',
        unscored: 'Unknown',
        coverage: 'Coverage',
        colCriterion: 'Criterion',
        provenances: { unknown: 'Unknown', validate: 'Needs check', user: 'User-entered', verified: 'Verified' }
      },
      docs: {
        title: 'Documentation & Operating Procedure (ModOp)',
        subtitle: 'Step-by-step IAM consultant guide: workshop flow, CSV/XLSX import format, transparent formulas & security.',
        modopTitle: 'Consultant Operating Procedure (5 Steps)',
        steps: [
          { n: '1', title: 'Scoping (Questionnaire)', desc: 'Enter the client project name at the top, run workshops across all 6 sections (53 questions), filter "Unanswered only" to spot gaps, and export to PDF/CSV.' },
          { n: '2', title: 'Effort Estimation', desc: 'Add applications manually or import a CSV/XLSX inventory. Adjust daily rate, buffer (%), and multipliers to match client delivery velocity.' },
          { n: '3', title: 'RACI Governance & Waves', desc: 'Load an IGA, PAM, or Combined RACI template, click cells (R/A/C/I) to validate governance, and assign applications across Deployment Waves 1 to 3.' },
          { n: '4', title: 'Component Testing & Go-Live', desc: 'Load the standard checklist and track progress per component. Go-Live stays BLOCKED until all mandatory checks pass and zero items are blocked.' },
          { n: '5', title: 'IGA / PAM Comparator & Export', desc: 'Customize weights (1–5) and score vendors (0–5) with provenance. "Unknown" items never penalize a vendor. Export the full pack to XLSX.' }
        ],
        importTitle: 'CSV / XLSX Import Guide (Effort Estimator)',
        importDesc: 'Your CSV or Excel sheet should include a header row with these column names:',
        downloadTpl: 'Download CSV Template',
        cols: [
          { col: 'name', req: 'Required', ex: 'SAP S/4HANA, Salesforce, Active Directory' },
          { col: 'connectorType', req: 'Optional (default: rest)', ex: 'native, scim, rest, ldap, database, jdbc, powershell, flat_file, custom_api, manual' },
          { col: 'complexity', req: 'Optional (default: Medium)', ex: 'Low, Medium, High' },
          { col: 'environments', req: 'Optional (default: 2)', ex: '1, 2 or 3' }
        ],
        formulaTitle: 'Transparent Calculation & Governance Rules',
        formulaEffort: 'App Effort (days) = Connector Base Days × Complexity Multiplier × Environment Multiplier',
        formulaScenarios: 'Best Case = 85% Base · Most Likely = Base + Buffer (%) · Worst Case = Most Likely × 1.35',
        formulaRaci: 'RACI Rule: Every activity must have exactly 1 Accountable (A) and at least 1 Responsible (R).',
        formulaVendor: 'Comparator: Weighted Score = Σ(Score × Weight) / Σ(Scored Weights). "Unknown" cells are excluded.',
        connTableTitle: '10 Connector Base-Day Assumptions',
        secTitle: 'Privacy, Local Persistence & Security',
        secPoints: [
          '100% client-side: no client architecture data leaves your browser. State persists locally in IndexedDB (YousecopsIGAPAMToolkitDB_v2).',
          'Formula-injection protection: CSV/XLSX cells starting with =, +, -, @ are automatically neutralized.',
          'Enterprise SaaS ready: multi-tenant Firebase rules (firestore.rules & storage.rules) are included in the repository.'
        ]
      },
      common: {
        low: 'Low',
        medium: 'Medium',
        high: 'High',
        delete: 'Delete',
        notes: 'Notes / Evidence'
      }
    }
  };

  const CONNECTORS = [
    { id: 'native', baseDays: 3.0, fr: 'Connecteur Natif (OOTB)', en: 'Native Connector (OOTB)' },
    { id: 'scim', baseDays: 4.0, fr: 'SCIM 2.0', en: 'SCIM 2.0' },
    { id: 'rest', baseDays: 6.5, fr: 'API REST / JSON', en: 'REST API / JSON' },
    { id: 'ldap', baseDays: 4.5, fr: 'LDAP / LDAPS', en: 'LDAP / LDAPS' },
    { id: 'database', baseDays: 6.0, fr: 'Base de données / SQL', en: 'Database / SQL' },
    { id: 'jdbc', baseDays: 6.5, fr: 'JDBC', en: 'JDBC' },
    { id: 'powershell', baseDays: 7.5, fr: 'PowerShell / WinRM', en: 'PowerShell / WinRM' },
    { id: 'flat_file', baseDays: 5.0, fr: 'Fichier plat (CSV / SFTP)', en: 'Flat-File (CSV / SFTP)' },
    { id: 'custom_api', baseDays: 12.0, fr: 'API Custom / SDK', en: 'Custom API / SDK' },
    { id: 'manual', baseDays: 2.5, fr: 'Manuel / Ticket ITSM', en: 'Manual / ITSM Ticket' }
  ];

  const ESTIMATION_DEFAULTS = {
    dailyRate: 850,
    contingencyPct: 15,
    complexityMultipliers: { Low: 1.0, Medium: 1.5, High: 2.3 },
    environmentMultipliers: { 1: 1.0, 2: 1.15, 3: 1.35 }
  };

  const SCOPING_QUESTIONNAIRE = [
    {
      id: 'scope',
      frTitle: '1. Périmètre & Gouvernance',
      enTitle: '1. Scope & Governance',
      questions: [
        { id: 'q_client', type: 'text', fr: 'Nom du client / Entité juridique', en: 'Client Name / Legal Entity' },
        { id: 'q_type', type: 'select', fr: 'Type de programme', en: 'Program Type', options: ['IGA', 'PAM', 'IGA + PAM'] },
        { id: 'q_countries', type: 'text', fr: 'Pays / Filiales / Fuseaux horaires couverts', en: 'Countries / Subsidiaries / Timezones' },
        { id: 'q_sponsor', type: 'text', fr: 'Sponsor exécutif & Chef de projet client', en: 'Executive Sponsor & Client PM' },
        { id: 'q_target_date', type: 'text', fr: 'Date cible de mise en production (Go-Live)', en: 'Target Go-Live Date' },
        { id: 'q_maturity', type: 'select', fr: 'Niveau de maturité IAM actuel', en: 'Current IAM Maturity Level', options: ['1 - Manuel / Ad-hoc', '2 - Scripté / Partiel', '3 - Standardisé', '4 - Automatisé / Gouverné'] },
        { id: 'q_compliance', type: 'text', fr: 'Exigences réglementaires (ISO 27001, RGPD, SOX, DORA, PCI-DSS, Loi 09-08, BAM)', en: 'Compliance Frameworks (ISO 27001, GDPR, SOX, DORA, PCI-DSS)' },
        { id: 'q_existing_tools', type: 'text', fr: 'Outils IAM / IGA / PAM existants à remplacer ou faire coexister', en: 'Existing IAM / IGA / PAM Tools to Replace or Coexist With' },
        { id: 'q_change_mgmt', type: 'text', fr: 'Conduite du changement, formation utilisateurs et support MCO / Hypercare', en: 'Change Management, User Training & Post-Go-Live Hypercare' },
        { id: 'q_objectives', type: 'textarea', fr: 'Objectifs principaux et contraintes budgétaires / planning', en: 'Primary Objectives & Budget / Timeline Constraints' }
      ]
    },
    {
      id: 'sources',
      frTitle: '2. Sources d’identité & Annuaire',
      enTitle: '2. Identity Sources & Directory',
      questions: [
        { id: 'q_hr', type: 'text', fr: 'Système(s) SIRH autoritaire(s) (Workday, SAP SuccessFactors, ADP, autre)', en: 'Authoritative HR System(s) (Workday, SuccessFactors, ADP, etc.)' },
        { id: 'q_contractors', type: 'text', fr: 'Gestion des prestataires / externes (VMS, portail dédié, saisie manuelle ?)', en: 'Contractors / External Identities Management' },
        { id: 'q_ad', type: 'text', fr: 'Forêts et domaines Active Directory (nombre, niveaux fonctionnels)', en: 'Active Directory Forests & Domains' },
        { id: 'q_idp', type: 'text', fr: 'Annuaire Cloud / IdP (Microsoft Entra ID, Okta, Ping, OpenLDAP)', en: 'Cloud Directory / IdP (Entra ID, Okta, Ping, OpenLDAP)' },
        { id: 'q_corr', type: 'text', fr: 'Clé unique de corrélation (Matricule, Email, UPN, samAccountName)', en: 'Primary Correlation Key (EmployeeID, Email, UPN)' },
        { id: 'q_jml_sla', type: 'text', fr: 'Délais SLA Entrée / Mobilité / Sortie (ex: désactivation < 1h)', en: 'Joiner / Mover / Leaver SLA (e.g., disable < 1h)' },
        { id: 'q_multi_source', type: 'text', fr: 'Cas particuliers RH : multi-contrats, réembauches, congés longue durée, filiales', en: 'HR Edge Cases: Multi-Contracts, Re-Hires, Long-Term Leave, Subsidiaries' },
        { id: 'q_data_quality', type: 'select', fr: 'Qualité actuelle des données RH et annuaire AD (doublons, managers manquants)', en: 'Current HR & AD Data Quality (duplicates, missing managers)', options: ['Bonne / Good', 'Moyenne / Average (nettoyage requis)', 'Faible / Poor (chantier préalable)'] },
        { id: 'q_orphans', type: 'textarea', fr: 'Politique de traitement des comptes orphelins et comptes inactifs', en: 'Orphan & Inactive Account Remediation Policy' }
      ]
    },
    {
      id: 'volumetry',
      frTitle: '3. Applications & Volumétrie',
      enTitle: '3. Applications & Volumetry',
      questions: [
        { id: 'q_vol_emp', type: 'text', fr: 'Nombre total d’utilisateurs internes actifs', en: 'Total Active Internal Users' },
        { id: 'q_vol_ext', type: 'text', fr: 'Nombre d’utilisateurs externes / partenaires / prestataires', en: 'External / Contractor / Partner Users' },
        { id: 'q_vol_apps', type: 'text', fr: 'Nombre total d’applications dans le périmètre (Tier-0 / Tier-1 / Tier-2)', en: 'Total Target Applications (Tier-0 / Tier-1 / Tier-2)' },
        { id: 'q_vol_priv', type: 'text', fr: 'Nombre estimé de comptes à privilèges (Admin OS, DB, Cloud, Réseau)', en: 'Estimated Privileged Accounts (OS, DB, Cloud, Network)' },
        { id: 'q_vol_svc', type: 'text', fr: 'Nombre estimé de comptes de service et comptes applicatifs (A2A)', en: 'Estimated Service & Application Accounts (A2A)' },
        { id: 'q_envs', type: 'select', fr: 'Environnements disponibles pour l’intégration', en: 'Available Integration Environments', options: ['Prod uniquement', 'QA/UAT + Prod', 'Dev + QA/UAT + Prod'] },
        { id: 'q_protocols', type: 'text', fr: 'Répartition des protocoles cibles (SCIM, SAML/OIDC, REST, LDAP, SQL, CSV)', en: 'Target Protocols Breakdown (SCIM, SAML/OIDC, REST, LDAP, SQL, CSV)' },
        { id: 'q_sso_mfa', type: 'text', fr: 'Fédération SSO (SAML/OIDC), MFA et politiques d’accès conditionnel', en: 'SSO Federation (SAML/OIDC), MFA & Conditional Access Policies' },
        { id: 'q_shadow_it', type: 'text', fr: 'Shadow IT, applications Legacy / Mainframe et applications déconnectées', en: 'Shadow IT, Legacy / Mainframe & Disconnected Applications' },
        { id: 'q_non_human', type: 'text', fr: 'Identités non-humaines (NHI) : tokens API, bots RPA, workloads Cloud', en: 'Non-Human Identities (NHI): API Tokens, RPA Bots, Cloud Workloads' }
      ]
    },
    {
      id: 'iga',
      frTitle: '4. Gouvernance des Identités (IGA)',
      enTitle: '4. Identity Governance (IGA)',
      questions: [
        { id: 'q_iga_catalog', type: 'text', fr: 'Portail de demande d’accès et niveaux d’approbation (Manager, App Owner, RSSI)', en: 'Access Request Portal & Approval Levels' },
        { id: 'q_iga_birthright', type: 'text', fr: 'Règles de droits de naissance (Birthright) par département / poste / site', en: 'Birthright Access Rules by Department / Job Title / Site' },
        { id: 'q_iga_rbac', type: 'select', fr: 'Stratégie de modélisation des rôles', en: 'Role Modeling Strategy', options: ['Droits de naissance uniquement', 'RBAC + Role Mining', 'Hybride RBAC + ABAC'] },
        { id: 'q_iga_cert', type: 'select', fr: 'Fréquence des campagnes de recertification / revue d’accès', en: 'Access Certification Frequency', options: ['Trimestrielle', 'Semestrielle', 'Annuelle', 'Par criticité / risque'] },
        { id: 'q_iga_sod', type: 'text', fr: 'Règles de Séparation des Tâches (SoD) à implémenter (ex: SAP, Finance)', en: 'Segregation of Duties (SoD) Rules (e.g., SAP, Finance)' },
        { id: 'q_iga_emergency', type: 'text', fr: 'Accès d’urgence applicatif (Firefighter / SAP EAM) et accès temporaires', en: 'Emergency App Access (Firefighter / SAP EAM) & Time-Bound Access' },
        { id: 'q_iga_recon', type: 'textarea', fr: 'Exigences de réconciliation périodique et délégations d’absence', en: 'Periodic Reconciliation & Out-of-Office Delegation Requirements' }
      ]
    },
    {
      id: 'pam',
      frTitle: '5. Accès à Privilèges (PAM)',
      enTitle: '5. Privileged Access (PAM)',
      questions: [
        { id: 'q_pam_scope', type: 'text', fr: 'Types de cibles PAM (Linux/Windows, Oracle/SQL, Firewalls, AWS/Azure/GCP)', en: 'PAM Target Types (Linux/Win, DB, Network, Cloud)' },
        { id: 'q_pam_discovery', type: 'text', fr: 'Découverte des admins locaux (LAPS, root Linux, mots de passe codés en dur)', en: 'Local Admin Discovery (LAPS, Linux root, Hardcoded Credentials)' },
        { id: 'q_pam_rotation', type: 'select', fr: 'Politique de rotation automatique des mots de passe', en: 'Automated Password Rotation Policy', options: ['Après chaque checkout (One-Time)', 'Quotidienne (24h)', 'Hebdomadaire / Mensuelle'] },
        { id: 'q_pam_rec', type: 'select', fr: 'Enregistrement et surveillance de session', en: 'Session Recording & Monitoring', options: ['Vidéo + Frappes clavier + OCR', 'Vidéo Tier-0/1 uniquement', 'Logs d’audit uniquement'] },
        { id: 'q_pam_jit', type: 'text', fr: 'Besoin d’accès Just-in-Time (JIT) / élévation temporaire', en: 'Just-in-Time (JIT) / Ephemeral Elevation Requirements' },
        { id: 'q_pam_epm', type: 'text', fr: 'Gestion des privilèges postes clients (EPM — suppression des droits admin locaux)', en: 'Endpoint Privilege Management (EPM — Local Admin Removal)' },
        { id: 'q_pam_vendors', type: 'text', fr: 'Accès distants prestataires / fournisseurs tiers sans VPN (Remote Vendor PAM)', en: 'Remote Third-Party / Vendor PAM Access Without VPN' },
        { id: 'q_pam_ssh', type: 'text', fr: 'Gestion des clés SSH et secrets DevOps / CI-CD', en: 'SSH Key & DevOps / CI-CD Secrets Management' },
        { id: 'q_pam_breakglass', type: 'textarea', fr: 'Procédure d’accès d’urgence (Break-Glass) et double validation', en: 'Break-Glass Emergency Access & Dual-Control Procedure' }
      ]
    },
    {
      id: 'infra',
      frTitle: '6. Infrastructure, Réseau & Sécurité',
      enTitle: '6. Infrastructure, Network & Security',
      questions: [
        { id: 'q_inf_hosting', type: 'select', fr: 'Modèle d’hébergement souhaité', en: 'Target Hosting Model', options: ['SaaS / Cloud', 'On-Premises', 'Hybride (SaaS + Collecteurs locaux)'] },
        { id: 'q_inf_net', type: 'text', fr: 'Contraintes réseau (Segmentation, Pare-feu, Proxy, Bastion, VPN)', en: 'Network Constraints (Segmentation, Firewall, Proxy, VPN)' },
        { id: 'q_inf_siem', type: 'text', fr: 'Intégration SIEM / SOC (Splunk, Sentinel, QRadar) et alerting', en: 'SIEM / SOC Integration (Splunk, Sentinel, QRadar)' },
        { id: 'q_inf_itsm', type: 'text', fr: 'Intégration ITSM / CMDB (ServiceNow, Jira, GLPI)', en: 'ITSM / CMDB Integration (ServiceNow, Jira)' },
        { id: 'q_inf_hadr', type: 'text', fr: 'Exigences Haute Disponibilité (HA) et PRA (RTO / RPO)', en: 'High Availability (HA) & Disaster Recovery (RTO / RPO)' },
        { id: 'q_inf_pki', type: 'text', fr: 'Certificats PKI / TLS, chiffrement du coffre (HSM / BYOK / KMS) et souveraineté', en: 'PKI / TLS Certificates, Vault Encryption (HSM / BYOK / KMS) & Sovereignty' },
        { id: 'q_inf_backup', type: 'text', fr: 'Sauvegardes hors-ligne / immuables et tests périodiques de restauration', en: 'Offline / Immutable Backups & Periodic Restore Drills' },
        { id: 'q_inf_retention', type: 'select', fr: 'Durée de rétention des logs d’audit et vidéos de session', en: 'Audit Log & Recording Retention Period', options: ['1 an / 1 year', '3 ans / 3 years', '5 ans / 5 years', '7 ans / 7 years'] }
      ]
    }
  ];

  const RACI_ROLES = [
    'Sponsor', 'Chef de Projet / PM', 'Architecte IAM', 'Consultant IGA', 'Consultant PAM',
    'Équipe Infra / Réseau', 'App Owner', 'Équipe Sécurité / SOC', 'RH / HR'
  ];

  const RACI_TEMPLATES = {
    IGA: [
      { id: 'r1', fr: 'Cadrage & définition du périmètre', en: 'Scoping & program charter approval', assignments: {} },
      { id: 'r2', fr: 'Définition des règles JML avec les RH', en: 'Define HR authoritative source & JML rules', assignments: {} },
      { id: 'r3', fr: 'Conception modèle RBAC & SoD', en: 'Design RBAC model & SoD policies', assignments: {} },
      { id: 'r4', fr: 'Intégration des connecteurs applicatifs', en: 'Configure application connectors', assignments: {} },
      { id: 'r5', fr: 'Recette UAT & campagnes de revue', en: 'Execute UAT & certification dry-runs', assignments: {} },
      { id: 'r6', fr: 'Validation Go-Live & transfert MCO', en: 'Approve Go-Live & operational handover', assignments: {} }
    ],
    PAM: [
      { id: 'p1', fr: 'Politique d’accès privilégiés & Break-Glass', en: 'Approve privileged policy & break-glass', assignments: {} },
      { id: 'p2', fr: 'Déploiement Coffre, PSM & CPM (HA/PRA)', en: 'Deploy hardened Vault, PSM & CPM', assignments: {} },
      { id: 'p3', fr: 'Découverte des comptes privilégiés & service', en: 'Run privileged & service account discovery', assignments: {} },
      { id: 'p4', fr: 'Onboarding coffres, rotation & enregistrement', en: 'Onboard safes, rotation & session recording', assignments: {} },
      { id: 'p5', fr: 'Intégration alertes PAM vers SIEM / SOC', en: 'Integrate PAM alerts into SIEM / SOC', assignments: {} }
    ],
    Combined: [
      { id: 'c1', fr: 'Alignement architecture IGA + PAM', en: 'Align combined IGA + PAM architecture', assignments: {} },
      { id: 'c2', fr: 'Workflow demande privilège IGA → Coffre PAM', en: 'Integrate IGA request flow with PAM Vault', assignments: {} },
      { id: 'c3', fr: 'Intégration vagues applicatives Tier-0/1', en: 'Onboard Tier-0/1 apps & privileged safes', assignments: {} },
      { id: 'c4', fr: 'Validation conformité & pistes d’audit', en: 'Validate compliance & audit trails', assignments: {} }
    ]
  };

  const STANDARD_CHECKLIST = [
    { id: 'chk1', component: 'Source RH & Corrélation', mandatory: false, fr: 'Agrégation complète & delta SIRH validée sans erreur de schéma', en: 'HR full & delta aggregation validated with zero schema errors', status: 'todo', notes: '' },
    { id: 'chk2', component: 'Source RH & Corrélation', mandatory: false, fr: 'Règles de corrélation (zéro faux positif) vérifiées sur échantillon', en: 'Identity correlation rules verified (zero false matches)', status: 'todo', notes: '' },
    { id: 'chk3', component: 'Annuaire AD / Entra ID', mandatory: false, fr: 'Connexion LDAPS (636) / Graph API sécurisée et compte de service moindre privilège', en: 'LDAPS (636) / Graph API TLS verified with least-privilege bind', status: 'todo', notes: '' },
    { id: 'chk4', component: 'Provisioning & JML', mandatory: false, fr: 'Scénario Entrée (Joiner) : création compte + droits de naissance', en: 'Joiner flow: account creation & birthright entitlements', status: 'todo', notes: '' },
    { id: 'chk5', component: 'Provisioning & JML', mandatory: true, fr: 'Scénario Sortie (Leaver) : désactivation immédiate dans le SLA défini', en: 'Leaver flow: immediate disable within defined SLA', status: 'todo', notes: '' },
    { id: 'chk6', component: 'Workflows & Recertification', mandatory: false, fr: 'Circuit d’approbation + détection SoD testés en UAT', en: 'Approval workflow & SoD conflict detection tested in UAT', status: 'todo', notes: '' },
    { id: 'chk7', component: 'Coffre PAM & Rotation', mandatory: true, fr: 'Rotation automatique des mots de passe OS/DB/Réseau validée', en: 'Automated OS/DB/Network password rotation validated', status: 'todo', notes: '' },
    { id: 'chk8', component: 'Enregistrement Session', mandatory: false, fr: 'Enregistrement vidéo SSH/RDP + indexation commandes opérationnels', en: 'SSH/RDP session video recording & keystroke indexing active', status: 'todo', notes: '' },
    { id: 'chk9', component: 'SIEM / Sécurité / PRA', mandatory: true, fr: 'Remontée des logs et alertes Break-Glass vers SIEM vérifiée', en: 'Audit logs & Break-Glass alerts forwarding to SIEM verified', status: 'todo', notes: '' },
    { id: 'chk10', component: 'SIEM / Sécurité / PRA', mandatory: true, fr: 'Test de sauvegarde / restauration (PRA) et plan de rollback validés', en: 'Backup/restore (DR) & rollback plan validated', status: 'todo', notes: '' },
    { id: 'chk11', component: 'Go-Live Gates', mandatory: true, fr: 'Validation Architecture & Revue Sécurité signées', en: 'Architecture & Security Review sign-off obtained', status: 'todo', notes: '' },
    { id: 'chk12', component: 'Go-Live Gates', mandatory: true, fr: 'Zéro anomalie critique (Sev-1) ouverte & UAT signée par le métier', en: 'Zero open Sev-1 defects & formal Business UAT sign-off', status: 'todo', notes: '' }
  ];

  const VENDOR_CATALOG = {
    IGA: [
      { id: 'sailpoint_isc', name: 'SailPoint Identity Security Cloud', type: 'SaaS' },
      { id: 'sailpoint_iiq', name: 'SailPoint IdentityIQ', type: 'Self-Hosted' },
      { id: 'saviynt_eic', name: 'Saviynt Enterprise Identity Cloud', type: 'SaaS' },
      { id: 'one_identity_im', name: 'One Identity Manager', type: 'Hybrid' },
      { id: 'omada', name: 'Omada Identity', type: 'SaaS / Self-Hosted' },
      { id: 'entra_id_gov', name: 'Microsoft Entra ID Governance', type: 'SaaS' }
    ],
    PAM: [
      { id: 'cyberark_cloud', name: 'CyberArk Privilege Cloud', type: 'SaaS / Hybrid' },
      { id: 'cyberark_self', name: 'CyberArk PAM Self-Hosted', type: 'Self-Hosted' },
      { id: 'beyondtrust_ps', name: 'BeyondTrust Password Safe', type: 'SaaS / Appliance' },
      { id: 'delinea_ss', name: 'Delinea Secret Server', type: 'SaaS / Self-Hosted' },
      { id: 'one_identity_sg', name: 'One Identity Safeguard', type: 'Appliance / Cloud' },
      { id: 'wallix_bastion', name: 'WALLIX Bastion', type: 'Appliance / Cloud' },
      { id: 'manageengine_pam360', name: 'ManageEngine PAM360', type: 'Self-Hosted' }
    ]
  };

  const VENDOR_CRITERIA = {
    IGA: [
      { id: 'ic1', fr: 'Cycle de vie des identités (JML)', en: 'Identity Lifecycle (JML)', weight: 5 },
      { id: 'ic2', fr: 'Demandes d’accès & Workflows', en: 'Access Requests & Workflows', weight: 4 },
      { id: 'ic3', fr: 'Campagnes de recertification', en: 'Access Certification', weight: 5 },
      { id: 'ic4', fr: 'Séparation des tâches (SoD)', en: 'Segregation of Duties (SoD)', weight: 5 },
      { id: 'ic5', fr: 'Catalogue de connecteurs (SCIM/REST/ERP)', en: 'Connector Ecosystem', weight: 5 },
      { id: 'ic6', fr: 'Role Mining & Modèle RBAC/ABAC', en: 'Role Mining & RBAC/ABAC', weight: 4 },
      { id: 'ic7', fr: 'Reporting & Conformité Audit', en: 'Audit & Compliance Reporting', weight: 4 }
    ],
    PAM: [
      { id: 'pc1', fr: 'Coffre-fort & Rotation automatique', en: 'Password Vaulting & Rotation', weight: 5 },
      { id: 'pc2', fr: 'Enregistrement & Monitoring de session', en: 'Session Recording & Monitoring', weight: 5 },
      { id: 'pc3', fr: 'Accès Just-in-Time (JIT) & MFA', en: 'Just-in-Time (JIT) & MFA', weight: 5 },
      { id: 'pc4', fr: 'Gestion comptes de service & DevOps', en: 'Service Accounts & Secrets Mgmt', weight: 5 },
      { id: 'pc5', fr: 'Découverte automatique de comptes', en: 'Privileged Account Discovery', weight: 4 },
      { id: 'pc6', fr: 'Haute disponibilité & Intégration SIEM', en: 'HA/DR & SIEM Integration', weight: 5 },
      { id: 'pc7', fr: 'Support Cloud, DB & Équipements réseau', en: 'Cloud, DB & Network Support', weight: 4 }
    ]
  };

  function createEmptyWorkspace() {
    return {
      version: '2.0.0',
      lang: 'fr',
      theme: 'light',
      projectName: '',
      activeClientId: null,
      savedClients: [],
      answers: {},
      customQuestions: [],
      applications: [],
      estimationConfig: JSON.parse(JSON.stringify(ESTIMATION_DEFAULTS)),
      raciRoles: RACI_ROLES.slice(0, 7),
      raciRows: [],
      waves: [
        { id: 'w1', number: 1, startDate: '', endDate: '' },
        { id: 'w2', number: 2, startDate: '', endDate: '' },
        { id: 'w3', number: 3, startDate: '', endDate: '' }
      ],
      checklist: [],
      vendorDomain: 'IGA',
      selectedVendors: ['sailpoint_isc', 'saviynt_eic', 'entra_id_gov'],
      vendorCriteria: {
        IGA: JSON.parse(JSON.stringify(VENDOR_CRITERIA.IGA)),
        PAM: JSON.parse(JSON.stringify(VENDOR_CRITERIA.PAM))
      },
      vendorScores: {}
    };
  }

  const ToolkitCatalog = {
    I18N,
    CONNECTORS,
    ESTIMATION_DEFAULTS,
    SCOPING_QUESTIONNAIRE,
    RACI_ROLES,
    RACI_TEMPLATES,
    STANDARD_CHECKLIST,
    VENDOR_CATALOG,
    VENDOR_CRITERIA,
    createEmptyWorkspace
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = ToolkitCatalog;
  } else {
    globalScope.ToolkitCatalog = ToolkitCatalog;
  }
})(typeof window !== 'undefined' ? window : globalThis);

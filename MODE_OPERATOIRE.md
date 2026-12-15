# Mode Opératoire (ModOp) — Yousecops IGA/PAM Toolkit

**Auteur :** Y0C3F  
**Langues :** Français (`FR`) / English (`EN`)  
**Persistance :** 100 % navigateur via `IndexedDB` (`YousecopsIGAPAMToolkitDB_v2`) — aucune donnée client ne quitte votre poste.

---

## 1. Workflow Consultant en 5 Étapes

1. **Questionnaire de cadrage (53 questions / 6 sections)**
   - Saisissez le nom du client en haut ou dans l'onglet `Questionnaire cadrage`.
   - Menez l'atelier sur les 6 sections : *Périmètre & Gouvernance*, *Sources d'identité & Annuaire*, *Applications & Volumétrie*, *IGA*, *PAM*, *Infrastructure & Sécurité*.
   - Utilisez le filtre **Non répondues uniquement** pour repérer les informations manquantes.
   - Cliquez sur **Sauvegarder client** (ou **Nouveau client** pour démarrer un autre dossier).
   - Consultez **Clients & Rapports** pour voir les statistiques multi-clients, modifier un dossier existant, ou générer des rapports **PDF** et **XLSX** (par client ou consolidé).

2. **Estimateur d'effort d'intégration**
   - Ajoutez vos applications manuellement ou importez un inventaire CSV/XLSX.
   - Ajustez le TJM, la marge (%) et les coefficients multiplicateurs (*Hypothèses de départ configurables*).
   - Formule : `Effort App (j/h) = Base Connecteur × Complexité × Environnements`.

3. **Matrice RACI & Plan par vagues (Kanban)**
   - Chargez un modèle RACI (`IGA`, `PAM`, `Combined`) et cliquez sur les cellules pour basculer `— → R → A → C → I`.
   - Vérifiez la règle de gouvernance : exactement `1 Accountable (A)` et au moins `1 Responsible (R)` par activité.
   - Basculez sur **Plan de déploiement par vagues** pour répartir vos applications dans `Vague 1 — Socle`, `Vague 2 — Cœur` et `Vague 3 — Final`.

4. **Recette & Go-Live par composant**
   - Chargez la checklist standard IGA/PAM et suivez l'avancement par composant.
   - Le statut reste **GO-LIVE BLOQUÉ** tant qu'un critère obligatoire n'est pas `Validé` ou qu'un contrôle est `Bloqué`.

5. **Comparateur IGA / PAM**
   - Sélectionnez `Solutions IGA` (6 éditeurs) ou `Solutions PAM` (7 éditeurs).
   - Personnalisez les poids (`1–5`) et notez (`0–5`) avec traçabilité (*Non évalué*, *À valider*, *Saisi*, *Vérifié*). Les critères *Non évalué* ne pénalisent jamais un éditeur.

---

## 2. Format d'Import CSV / XLSX (Estimateur)

| Colonne | Règle | Valeurs / Exemples |
| :--- | :--- | :--- |
| `name` | Obligatoire | `SAP S/4HANA`, `Salesforce`, `Active Directory` |
| `connectorType` | Optionnel (défaut: `rest`) | `native`, `scim`, `rest`, `ldap`, `database`, `jdbc`, `powershell`, `flat_file`, `custom_api`, `manual` |
| `complexity` | Optionnel (défaut: `Medium`) | `Low`, `Medium`, `High` |
| `environments` | Optionnel (défaut: `2`) | `1`, `2`, `3` |

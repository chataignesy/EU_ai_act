// @ts-check
(function () {
  'use strict';

  /** @type {RiskDimensionSpec[]} */
  const RISK_DIMENSIONS = [
    { key: 'validation_outcome', label: '1. Validation outcome', group: 'v1' },
    { key: 'open_findings', label: '2. Open findings', group: 'v1' },
    { key: 'monitoring', label: '3. Monitoring', group: 'v1' },
    { key: 'data_quality', label: '4. Data quality', group: 'v1' },
    { key: 'use_and_overrides', label: '5. Use and overrides', group: 'v1' },
    { key: 'ai_act_fairness', label: '6. AI Act & fairness compliance', group: 'ai' },
    { key: 'ict_dora', label: '7. ICT & third-party resilience (DORA)', group: 'dora' }
  ];

  /** @type {Record<ControlRating, number>} */
  const CONTROL_RANK = { Strong: 0, Adequate: 1, Weak: 2 };
  /** @type {Record<ResidualRiskLevel, number>} */
  const RISK_RANK = { Low: 0, Medium: 1, High: 2, 'Very High': 3 };

  /** @type {Record<ModelTier, Record<ControlRating, ResidualRiskLevel>>} */
  const RISK_MATRIX = {
    'Tier 1': { Strong: 'Medium', Adequate: 'High', Weak: 'Very High' }, // High inherent
    'Tier 2': { Strong: 'Low', Adequate: 'Medium', Weak: 'High' },       // Medium inherent
    'Tier 3': { Strong: 'Low', Adequate: 'Low', Weak: 'Medium' }         // Low inherent
  };

  /** @type {Record<ModelTier, string>} */
  const INHERENT_LABEL = {
    'Tier 1': 'High',
    'Tier 2': 'Medium',
    'Tier 3': 'Low'
  };

  /** @type {ExplorerState} */
  const state = {
    data: null,
    showBaseline: true,
    showAiAct: true,
    showDora: true,
    highlightBridges: false,
    activeBridgeId: null,
    activeTab: 'lifecycle',
    chapterStatusFilter: 'ALL',
    chapterSearch: '',
    regLayerFilter: 'ALL',
    regTagFilter: 'ALL',
    regTypeFilter: 'ALL',
    regBridgeFilter: 'ALL',
    regSearch: '',
    activeExampleId: 'G.6',
    calcTier: 'Tier 1',
    calcDims: {},
    calcReasons: {}
  };

  /** @returns {MrmDiffData} */
  function requireData() {
    if (!state.data) throw new Error('MRM diff data not loaded yet.');
    return state.data;
  }

  /**
   * @param {unknown} val
   * @returns {string}
   */
  function esc(val) {
    if (val === null || val === undefined) return '';
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * @param {string} tag
   * @returns {string}
   */
  function formatDiffTag(tag) {
    /** @type {Record<string, string>} */
    const map = {
      REUSED: 'Reused from v1.0',
      EXTENDED: 'Extended in v2.0',
      'NET-NEW': 'New in v2.0',
      BRIDGE: 'Shared control'
    };
    return map[tag] || String(tag || '');
  }

  /**
   * @param {string} id
   * @returns {string}
   */
  function formatBridgeLabel(id) {
    /** @type {Record<string, string>} */
    const map = {
      bridge_1: 'Shared control: cybersecurity (bridge_1)',
      bridge_2: 'Shared control: vendors (bridge_2)',
      bridge_3: 'Shared control: incidents (bridge_3)'
    };
    return map[id] || String(id || '');
  }

  /**
   * @param {string} tag
   * @returns {string}
   */
  function tagBadge(tag) {
    /** @type {Record<string, string>} */
    const map = {
      'REUSED': 'badge-reused',
      'EXTENDED': 'badge-extended',
      'NET-NEW': 'badge-netnew',
      'BRIDGE': 'badge-bridge'
    };
    return `<span class="badge ${map[tag] || 'badge-reused'}" title="Code: ${esc(tag)}">${esc(formatDiffTag(tag))}</span>`;
  }

  /**
   * @param {string} status
   * @returns {string}
   */
  function statusBadge(status) {
    if (status === 'MAJOR UPDATE') return '<span class="badge badge-major">MAJOR UPDATE</span>';
    if (status === 'EXTENDED') return '<span class="badge badge-extended">EXTENDED</span>';
    return '<span class="badge badge-unchanged">UNCHANGED</span>';
  }

  /**
   * @param {string} layer
   * @returns {string}
   */
  function layerBadge(layer) {
    if (layer === 'eu_ai_act') return '<span class="badge badge-ai">EU AI Act</span>';
    if (layer === 'dora') return '<span class="badge badge-dora">DORA</span>';
    if (layer === 'bridge_3' || layer === 'bridge_1' || layer === 'bridge_2') {
      return `<span class="badge badge-bridge">Bridge</span>`;
    }
    return `<span class="badge badge-reused">${esc(layer)}</span>`;
  }

  /**
   * @param {ResidualRiskLevel} level
   * @returns {string}
   */
  function riskClass(level) {
    if (level === 'Very High') return 'risk-veryhigh';
    if (level === 'High') return 'risk-high';
    if (level === 'Medium') return 'risk-medium';
    return 'risk-low';
  }

  /**
   * @param {LayerId} layerKey
   * @returns {boolean}
   */
  function isLayerVisible(layerKey) {
    if (layerKey === 'eu_ai_act') return state.showAiAct;
    if (layerKey === 'dora') return state.showDora;
    if (layerKey === 'bridge_1' || layerKey === 'bridge_2' || layerKey === 'bridge_3') {
      return state.showAiAct || state.showDora;
    }
    return true;
  }

  /**
   * @param {RiskDimensionKey[]} keys
   * @returns {ControlRating}
   */
  function weakestRating(keys) {
    /** @type {ControlRating} */
    let worst = 'Strong';
    keys.forEach((k) => {
      const r = state.calcDims[k] || 'Strong';
      if (CONTROL_RANK[r] > CONTROL_RANK[worst]) worst = r;
    });
    return worst;
  }

  /**
   * @param {string} exampleId
   */
  function applyExamplePreset(exampleId) {
    const ex = requireData().worked_examples.find((x) => x.id === exampleId);
    if (!ex || !ex.residual_risk_preset) return;
    const preset = ex.residual_risk_preset;
    state.calcTier = preset.tier;
    RISK_DIMENSIONS.forEach((d) => {
      const entry = preset.dimensions[d.key];
      state.calcDims[d.key] = entry ? entry.rating : 'Strong';
      state.calcReasons[d.key] = entry ? entry.reason : '';
    });
  }

  function resetAllStrong() {
    RISK_DIMENSIONS.forEach((d) => {
      state.calcDims[d.key] = 'Strong';
      state.calcReasons[d.key] = 'No open issues in this control dimension.';
    });
  }

  /**
   * @param {string} id
   * @returns {RequirementDelta | null}
   */
  function getReqById(id) {
    return requireData().requirements_delta.find((r) => r.id === id) || null;
  }

  /**
   * @param {string} id
   * @returns {ConvergenceBridge | null}
   */
  function getBridgeById(id) {
    return requireData().convergence_bridges.find((b) => b.id === id) || null;
  }

  /**
   * @param {LifecycleStage} stage
   * @param {BridgeId | null} bridgeId
   * @returns {boolean}
   */
  function stageMatchesBridge(stage, bridgeId) {
    if (!bridgeId) return false;
    const br = getBridgeById(bridgeId);
    if (!br) return false;
    return stage.touched_chapters.some((ch) =>
      br.touched_sections.some((sec) => {
        const cleanSec = sec.split(' ')[0].replace(/[^0-9.A-Za-z]/g, '');
        if (ch.startsWith('App.')) return sec.startsWith(ch);
        if (ch.startsWith('Ch.')) {
          const chNum = ch.replace('Ch. ', '').trim();
          return cleanSec.split('.')[0] === chNum;
        }
        return false;
      })
    );
  }

  /**
   * @param {LifecycleStage} stage
   * @returns {boolean}
   */
  function stageHasAnyBridge(stage) {
    return requireData().convergence_bridges.some((b) => stageMatchesBridge(stage, b.id));
  }

  function renderKpis() {
    const d = requireData();
    const touchedChapters = d.full_toc_heatmap.filter((c) => {
      if (c.status === 'UNCHANGED') return false;
      if (state.showAiAct && c.has_ai_act) return true;
      if (state.showDora && c.has_dora) return true;
      return !state.showAiAct && !state.showDora ? false : false;
    }).length;

    const visibleReqs = d.requirements_delta.filter((r) => {
      if (r.layer === 'eu_ai_act') return state.showAiAct;
      if (r.layer === 'dora') return state.showDora;
      return true;
    });
    const newReqs = visibleReqs.filter((r) => r.id.match(/^(AIR-(1\d|2\d)|DOR-\d{2})$/));
    const visibleKris = d.new_kris.filter((k) => isLayerVisible(k.layer));
    const visibleTests = d.new_validation_tests.filter((t) => isLayerVisible(t.layer));
    const activeBridges = state.showAiAct && state.showDora ? d.convergence_bridges.length : (state.showAiAct || state.showDora ? d.convergence_bridges.length : 0);

    const kpiStrip = document.getElementById('kpi-strip');
    if (!kpiStrip) return;
    kpiStrip.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Lifecycle Stages</div>
        <div class="kpi-value">${d.lifecycle_stages.length}</div>
        <div class="kpi-sub">Anchored to v1.0 &sect;6.1.1</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Touched Ch. &amp; App.</div>
        <div class="kpi-value">${touchedChapters} / ${d.full_toc_heatmap.length}</div>
        <div class="kpi-sub">28 chapters + 11 appendices</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">New / Delta Reqs</div>
        <div class="kpi-value">${newReqs.length}</div>
        <div class="kpi-sub">${visibleReqs.length} total incl. v1.0 AI IDs</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">New KRIs &amp; Tests</div>
        <div class="kpi-value">+${visibleKris.length} / +${visibleTests.length}</div>
        <div class="kpi-sub">${visibleKris.length ? esc(visibleKris.map((k) => k.id).join(', ')) : 'No active KRIs'}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Convergence Bridges</div>
        <div class="kpi-value">${activeBridges}</div>
        <div class="kpi-sub">AI Act &harr; DORA shared controls</div>
      </div>
    `;
  }

  function renderBridgeBanner() {
    const banner = document.getElementById('active-bridge-banner');
    if (!banner) return;
    if (!state.activeBridgeId) {
      banner.classList.add('hidden');
      return;
    }
    const br = getBridgeById(state.activeBridgeId);
    if (!br) {
      banner.classList.add('hidden');
      return;
    }
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div>
        <strong>Active Bridge: ${esc(br.id)} — ${esc(br.name)}</strong>
        <span style="margin-left:8px;">(${esc(br.ai_act_articles.join(', '))} &harr; ${esc(br.dora_articles.join(', '))})</span>
      </div>
      <button type="button" id="clear-bridge-btn">Clear highlight</button>
    `;
    const clearBtn = banner.querySelector('#clear-bridge-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        state.activeBridgeId = null;
        renderAll();
      });
    }
  }

  function renderLifecycleTab() {
    const d = requireData();
    const stagesHtml = d.lifecycle_stages.map((st) => {
      const hasBr = stageHasAnyBridge(st);
      const matchesActiveBr = state.activeBridgeId ? stageMatchesBridge(st, state.activeBridgeId) : false;
      let cls = 'stage-card';
      if (state.activeBridgeId) {
        cls += matchesActiveBr ? ' is-bridge-match' : ' is-dimmed';
      } else if (state.highlightBridges && hasBr) {
        cls += ' is-bridge-match';
      } else if (state.highlightBridges && !hasBr) {
        cls += ' is-dimmed';
      }

      const l0 = state.showBaseline ? `
        <div class="layer-block layer-block-l0">
          <div class="layer-block-title"><span>Layer 0 &middot; v1.0 Baseline</span></div>
          <p>${esc(st.v1_baseline)}</p>
        </div>` : '';

      const l1 = state.showAiAct ? `
        <div class="layer-block layer-block-l1">
          <div class="layer-block-title"><span>Layer 1 &middot; EU AI Act</span><span>${st.ai_act_additions.length} ${st.ai_act_additions.length === 1 ? 'item' : 'items'}</span></div>
          <ul>${st.ai_act_additions.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
        </div>` : '';

      const l2 = state.showDora ? `
        <div class="layer-block layer-block-l2">
          <div class="layer-block-title"><span>Layer 2 &middot; DORA</span><span>${st.dora_additions.length} ${st.dora_additions.length === 1 ? 'item' : 'items'}</span></div>
          <ul>${st.dora_additions.map((a) => `<li>${esc(a)}</li>`).join('')}</ul>
        </div>` : '';

      const emptyMsg = (!state.showBaseline && !state.showAiAct && !state.showDora)
        ? '<p class="empty-msg">All layers toggled off.</p>'
        : '';

      const chips = st.touched_chapters.map((ch) =>
        `<button type="button" class="chip" data-open-chapter="${esc(ch)}" title="Inspect ${esc(ch)}">${esc(ch)}</button>`
      ).join('');

      return `
        <article class="${cls}" data-open-stage="${esc(st.id)}" tabindex="0" role="button" aria-label="Inspect stage ${st.order}: ${esc(st.name)}">
          <div class="stage-head">
            <div>
              <div class="stage-num">Stage ${st.order} of 7</div>
              <h3 class="stage-title">${esc(st.name)}</h3>
            </div>
            <span class="stage-inspect-hint">Inspect &rsaquo;</span>
          </div>
          ${l0}${l1}${l2}${emptyMsg}
          <div class="chip-row">${chips}</div>
        </article>
      `;
    }).join('');

    const bridgesHtml = d.convergence_bridges.map((br) => {
      const isActive = state.activeBridgeId === br.id;
      return `
        <div class="bridge-card ${isActive ? 'active' : ''}" data-select-bridge="${esc(br.id)}" tabindex="0" role="button">
          <div class="bridge-id">${esc(br.id)} &middot; Shared Control</div>
          <h3>${esc(br.name)}</h3>
          <div class="bridge-hooks">
            <span class="hook-ai">${esc(br.ai_act_articles.join(', '))}</span>
            <span>&harr;</span>
            <span class="hook-dora">${esc(br.dora_articles.join(', '))}</span>
          </div>
          <p>${esc(br.unified_control)}</p>
          <div class="bridge-meta">
            Sections: ${esc(br.touched_sections.join(', '))} &middot; Reqs: ${esc(br.req_ids.join(', '))}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="section-header">
        <div>
          <h2>7-Stage Model Lifecycle Diff (Anchored to v1.0 &sect;6.1.1)</h2>
          <p>Toggle Layer 1 (EU AI Act) and Layer 2 (DORA) above to isolate each regime&rsquo;s additions. Click any stage card for full clause detail and linked requirements.</p>
        </div>
      </div>
      <div class="lifecycle-grid">${stagesHtml}</div>

      <section class="bridges-section">
        <div class="section-header">
          <div>
            <h2>3 Convergence Bridges (One Unified Control, Two Regimes)</h2>
            <p>Click a Bridge card to highlight all affected lifecycle stages and open its linked requirements in the inspector drawer.</p>
          </div>
        </div>
        <div class="bridges-grid">${bridgesHtml}</div>
      </section>
    `;
  }

  function renderChaptersTab() {
    const d = requireData();
    const groups = ['Part I: Framework', 'Part II: Lifecycle', 'Part III: Oversight', 'Part IV: Specific Models', 'Appendices'];

    const heatmapGroups = groups.map((grp) => {
      const items = d.full_toc_heatmap.filter((item) => item.group === grp);
      const tiles = items.map((item) => {
        const stCls = item.status === 'MAJOR UPDATE' ? 'status-major' : item.status === 'EXTENDED' ? 'status-extended' : 'status-unchanged';
        const aiDot = item.has_ai_act
          ? `<span class="toc-dot ${state.showAiAct ? 'toc-dot-ai' : 'toc-dot-off'}" title="EU AI Act impact"></span>` : '';
        const doraDot = item.has_dora
          ? `<span class="toc-dot ${state.showDora ? 'toc-dot-dora' : 'toc-dot-off'}" title="DORA impact"></span>` : '';
        return `
          <div class="toc-tile ${stCls}" data-open-chapter="${esc(item.id)}" tabindex="0" role="button" title="${esc(item.id + ': ' + item.title + ' — ' + item.note)}">
            <div class="toc-tile-top">
              <span class="toc-tile-id">${esc(item.id)}</span>
              <span class="toc-dots">${aiDot}${doraDot}</span>
            </div>
            <div class="toc-tile-title">${esc(item.title)}</div>
          </div>
        `;
      }).join('');
      return `
        <div class="toc-group">
          <div class="toc-group-label">${esc(grp)}</div>
          <div class="toc-tiles">${tiles}</div>
        </div>
      `;
    }).join('');

    const q = state.chapterSearch.trim().toLowerCase();
    const cardsSource = d.full_toc_heatmap.filter((item) => {
      if (state.chapterStatusFilter !== 'ALL' && item.status !== state.chapterStatusFilter) return false;
      const detailed = d.chapter_redlines.find((r) => r.chapter_id === item.id);
      if (!q) return true;
      const hay = [
        item.id, item.title, item.note, item.status,
        detailed ? detailed.v1_anchor : '',
        detailed ? detailed.ai_act_changes.join(' ') : '',
        detailed ? detailed.dora_changes.join(' ') : '',
        detailed ? detailed.req_ids.join(' ') : ''
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    const cardsHtml = cardsSource.map((item) => {
      const det = d.chapter_redlines.find((r) => r.chapter_id === item.id);
      const aiBlock = (det && state.showAiAct && det.ai_act_changes.length)
        ? `<div class="layer-block layer-block-l1"><div class="layer-block-title"><span>EU AI Act Redline</span></div><ul>${det.ai_act_changes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
      const doraBlock = (det && state.showDora && det.dora_changes.length)
        ? `<div class="layer-block layer-block-l2"><div class="layer-block-title"><span>DORA Redline</span></div><ul>${det.dora_changes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : '';
      const unchangedNote = !det
        ? `<div class="layer-block layer-block-l0"><p>${esc(item.note)}</p></div>` : '';
      const reqPills = det && det.req_ids.length
        ? `<div class="chip-row">${det.req_ids.map((rid) => {
            const cls = rid.startsWith('DOR-') ? 'req-dora' : 'req-ai';
            return `<button type="button" class="req-pill-btn ${cls}" data-open-req="${esc(rid)}">${esc(rid)}</button>`;
          }).join('')}</div>` : '';

      return `
        <article class="redline-card">
          <div class="redline-head">
            <div>
              <div class="redline-id">${esc(item.id)} &middot; ${esc(item.group)}</div>
              <h3>${esc(item.title)}</h3>
              ${det ? `<div class="redline-anchor">v1.0 anchor: ${esc(det.v1_anchor)}</div>` : ''}
            </div>
            ${statusBadge(item.status)}
          </div>
          ${unchangedNote}${aiBlock}${doraBlock}${reqPills}
        </article>
      `;
    }).join('');

    return `
      <div class="section-header">
        <div>
          <h2>Chapter-by-Chapter Impact Map (28 Chapters + Appendices A–K)</h2>
          <p>Click any tile to inspect its redline and linked requirement IDs. Dots reflect active layer toggles.</p>
        </div>
      </div>

      <div class="heatmap-panel">
        <div class="heatmap-legend">
          <span>${statusBadge('MAJOR UPDATE')} Structural / new controls</span>
          <span>${statusBadge('EXTENDED')} Clause or appendix expanded</span>
          <span>${statusBadge('UNCHANGED')} Retained from v1.0</span>
          <span style="display:inline-flex;align-items:center;gap:5px;"><span class="toc-dot toc-dot-ai"></span>EU AI Act</span>
          <span style="display:inline-flex;align-items:center;gap:5px;"><span class="toc-dot toc-dot-dora"></span>DORA</span>
        </div>
        ${heatmapGroups}
      </div>

      <div class="filter-bar">
        ${['ALL', 'MAJOR UPDATE', 'EXTENDED', 'UNCHANGED'].map((st) => `
          <button type="button" class="filter-btn ${state.chapterStatusFilter === st ? 'active' : ''}" data-ch-status="${esc(st)}">
            ${st === 'ALL' ? 'All (39)' : esc(st)}
          </button>
        `).join('')}
        <input type="search" class="search-input" id="ch-search" placeholder="Search chapter, clause, AIR/DOR ID..." value="${esc(state.chapterSearch)}" />
      </div>

      <div class="redline-grid">
        ${cardsHtml || '<p class="empty-msg">No chapters match the current filter.</p>'}
      </div>
    `;
  }

  function renderOperationalTab() {
    const d = requireData();
    /** @type {RiskDimensionKey[]} */
    const v1Keys = ['validation_outcome', 'open_findings', 'monitoring', 'data_quality', 'use_and_overrides'];
    /** @type {RiskDimensionKey[]} */
    const v2Keys = RISK_DIMENSIONS.map((x) => x.key);

    const v1Ctrl = weakestRating(v1Keys);
    const v2Ctrl = weakestRating(v2Keys);
    const v1Res = RISK_MATRIX[state.calcTier][v1Ctrl];
    const v2Res = RISK_MATRIX[state.calcTier][v2Ctrl];
    const lifted = RISK_RANK[v2Res] > RISK_RANK[v1Res];

    const dimDrivers = RISK_DIMENSIONS
      .filter((dim) => (dim.group === 'ai' || dim.group === 'dora') && state.calcDims[dim.key] === v2Ctrl && CONTROL_RANK[v2Ctrl] > CONTROL_RANK[v1Ctrl])
      .map((dim) => dim.label);

    const dimRows = RISK_DIMENSIONS.map((dim) => {
      const val = state.calcDims[dim.key] || 'Strong';
      const rowCls = dim.group === 'ai' ? 'dim-ai' : dim.group === 'dora' ? 'dim-dora' : '';
      const badge = dim.group === 'ai'
        ? '<span class="badge badge-ai">v2.0 EU AI Act</span>'
        : dim.group === 'dora'
          ? '<span class="badge badge-dora">v2.0 DORA</span>'
          : '<span class="badge badge-reused">v1.0 Baseline</span>';
      const reason = state.calcReasons[dim.key] || '';
      return `
        <div class="dim-row ${rowCls}">
          <div>
            <div class="dim-meta">
              <span class="dim-name">${esc(dim.label)}</span>
              ${badge}
            </div>
            ${reason ? `<div class="dim-reason">${esc(reason)}</div>` : ''}
          </div>
          <div class="seg-group" role="group" aria-label="${esc(dim.label)} rating">
            ${['Strong', 'Adequate', 'Weak'].map((opt) => {
              const activeCls = val === opt ? `active-${opt.toLowerCase()}` : '';
              return `<button type="button" class="seg-btn ${activeCls}" data-dim-key="${esc(dim.key)}" data-dim-val="${esc(opt)}">${opt}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');

    /** @type {ControlRating[]} */
    const matrixCols = ['Strong', 'Adequate', 'Weak'];
    /** @type {ModelTier[]} */
    const matrixTiers = ['Tier 1', 'Tier 2', 'Tier 3'];
    const matrixRows = matrixTiers.map((tier) => {
      const cells = matrixCols.map((ctrl) => {
        const res = RISK_MATRIX[tier][ctrl];
        const hi = (tier === state.calcTier && ctrl === v2Ctrl) ? 'cell-highlight' : '';
        return `<td class="${riskClass(res)} ${hi}">${res}</td>`;
      }).join('');
      return `<tr><th>${tier} (${INHERENT_LABEL[tier]})</th>${cells}</tr>`;
    }).join('');

    const visibleKris = d.new_kris.filter((k) => isLayerVisible(k.layer));
    const kriRows = visibleKris.map((k) => `
      <tr>
        <td class="mono"><strong>${esc(k.id)}</strong></td>
        <td>${esc(k.indicator)}</td>
        <td>${layerBadge(k.layer)}</td>
        <td><span class="rag-pill rag-green">${esc(k.green)}</span></td>
        <td><span class="rag-pill rag-amber">${esc(k.amber)}</span></td>
        <td><span class="rag-pill rag-red">${esc(k.red)}</span></td>
      </tr>
    `).join('');

    const visibleTests = d.new_validation_tests.filter((t) => isLayerVisible(t.layer));
    const testRows = visibleTests.map((t) => `
      <tr>
        <td><strong>${esc(t.model)}</strong></td>
        <td>${esc(t.property)}</td>
        <td>${esc(t.metric)}</td>
        <td>${layerBadge(t.layer)}</td>
        <td><span class="rag-pill rag-green">${esc(t.green)}</span></td>
        <td><span class="rag-pill rag-amber">${esc(t.amber)}</span></td>
        <td><span class="rag-pill rag-red">${esc(t.red)}</span></td>
      </tr>
    `).join('');

    return `
      <div class="section-header">
        <div>
          <h2>Interactive 7-Dimension Residual Risk Calculator (&sect;19.2.3 &ndash; &sect;19.2.6)</h2>
          <p>Implements v1.0&rsquo;s exact &ldquo;weakest dimension counts&rdquo; rule alongside the 2 new v2.0 dimensions (EU AI Act &amp; fairness; ICT &amp; DORA). Load a preset to see when v2.0 lifts a model&rsquo;s residual risk.</p>
        </div>
      </div>

      <div class="calc-layout">
        <div class="card-panel">
          <h3>Control-Effectiveness Dimensions</h3>
          <p class="panel-sub">Select a preset from Appendix G.6&ndash;G.8 or adjust individual control ratings manually.</p>
          <div class="preset-row">
            <button type="button" class="preset-btn" data-preset="G.6">Load G.6 (Mortgage ML)</button>
            <button type="button" class="preset-btn" data-preset="G.7">Load G.7 (Regulatory RAG)</button>
            <button type="button" class="preset-btn" data-preset="G.8">Load G.8 (Vendor SaaS)</button>
            <button type="button" class="preset-btn" data-preset="RESET">Reset All Strong</button>
          </div>
          <div class="tier-row">
            <span class="controls-label">Model Tier (Inherent Risk):</span>
            ${matrixTiers.map((t) => `
              <button type="button" class="filter-btn ${state.calcTier === t ? 'active' : ''}" data-calc-tier="${t}">
                ${t} (${INHERENT_LABEL[t]})
              </button>
            `).join('')}
          </div>
          <div class="dim-list">${dimRows}</div>
        </div>

        <div class="card-panel">
          <h3>v1.0 vs. v2.0 Residual Risk Comparison</h3>
          <p class="panel-sub">Same model, same tier — comparing 5-dimension v1.0 against 7-dimension v2.0.</p>
          <div class="compare-grid">
            <div class="risk-box ${riskClass(v1Res)}">
              <div class="risk-box-label">v1.0 (5 Dimensions)</div>
              <div class="risk-box-value">${v1Res}</div>
              <div class="risk-box-sub">Weakest control: <strong>${v1Ctrl}</strong></div>
            </div>
            <div class="risk-box ${riskClass(v2Res)}">
              <div class="risk-box-label">v2.0 (7 Dimensions)</div>
              <div class="risk-box-value">${v2Res}</div>
              <div class="risk-box-sub">Weakest control: <strong>${v2Ctrl}</strong></div>
            </div>
          </div>
          <div class="lift-alert ${lifted ? 'upgraded' : 'same'}">
            ${lifted
              ? `<strong>v2.0 lifts Residual Risk from ${v1Res} &rarr; ${v2Res}.</strong> Driven by: ${esc(dimDrivers.join(' & '))}. This blind spot was invisible to v1.0&rsquo;s 5 prudential dimensions.`
              : `<strong>No delta between v1.0 and v2.0 (${v2Res}).</strong> Either existing prudential controls already set the weakest link, or Dimensions 6 and 7 are at least as strong as Dimensions 1&ndash;5.`
            }
          </div>
          <h4 class="drawer-section-title">Matrix Reference (v1.0 &sect;19.2.5)</h4>
          <div class="data-table-wrap">
            <table class="matrix-mini">
              <thead>
                <tr><th>Tier (Inherent)</th><th>Strong</th><th>Adequate</th><th>Weak</th></tr>
              </thead>
              <tbody>${matrixRows}</tbody>
            </table>
          </div>
        </div>
      </div>

      <div class="stacked-tables">
        <div>
          <div class="section-header">
            <div>
              <h2>New Key Risk Indicators (Appendix C: KRI-14 &ndash; KRI-18)</h2>
              <p>Appended alongside v1.0&rsquo;s existing KRI-01 to KRI-13. Respects active Layer 1 / Layer 2 toggles.</p>
            </div>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>ID</th><th>Indicator</th><th>Layer</th><th>Green</th><th>Amber</th><th>Red</th></tr>
              </thead>
              <tbody>${kriRows || '<tr><td colspan="6" class="text-muted">Enable Layer 1 or Layer 2 to view new KRIs.</td></tr>'}</tbody>
            </table>
          </div>
        </div>

        <div>
          <div class="section-header">
            <div>
              <h2>New AI/ML &amp; GenAI Validation Tests (Appendix E.2: +6 Rows)</h2>
              <p>Extends v1.0&rsquo;s 13 statistical tests (Jeffreys, t-test, AUC, PSI) with fairness, explainability stability, robustness, grounding, hallucination, and cybersecurity (<code>bridge_1</code>) checks.</p>
            </div>
          </div>
          <div class="data-table-wrap">
            <table class="data-table">
              <thead>
                <tr><th>Model</th><th>Property</th><th>Metric</th><th>Layer</th><th>Green</th><th>Amber</th><th>Red</th></tr>
              </thead>
              <tbody>${testRows || '<tr><td colspan="7" class="text-muted">Enable Layer 1 or Layer 2 to view new validation tests.</td></tr>'}</tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  function renderExamplesTab() {
    const d = requireData();
    /** @param {string} id */
    const findEx = (id) => d.worked_examples.find((x) => x.id === id);
    const g6 = findEx('G.6');
    const g7 = findEx('G.7');
    const g8 = findEx('G.8');
    const active = findEx(state.activeExampleId) || g6;
    if (!g6 || !g7 || !g8 || !active) return '<p class="empty-msg">Worked examples unavailable.</p>';

    const metricsEntries = Object.entries(active.key_numbers || {}).map(([k, v]) => {
      const formatted = k
        .replace(/_/g, ' ')
        .replace(/\bpct\b/i, '(%)')
        .replace(/\brwea\b/i, 'RWEA')
        .replace(/\brbac\b/i, 'RBAC')
        .replace(/\bapi\b/i, 'API');
      const label = formatted.charAt(0).toUpperCase() + formatted.slice(1);
      return `
        <div class="profile-box">
          <div class="profile-box-label">${esc(label)}</div>
          <div class="profile-box-val mono">${esc(v)}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="section-header">
        <div>
          <h2>The 2&times;2 Risk Asymmetry Matrix: Low AI Act Risk &ne; Low AI Risk</h2>
          <p>Why separating EU AI Act and DORA reveals governance priorities invisible to a single merged AI score. Click any archetype to inspect.</p>
        </div>
      </div>

      <div class="asymmetry-wrap">
        <div class="matrix-2x2">
          <div class="axis-head">EU AI Act &darr;<br/>DORA &rarr;</div>
          <div class="axis-head axis-head-dora">Moderate DORA<br/><span style="font-weight:400;">(mostly internal stack)</span></div>
          <div class="axis-head axis-head-dora">High DORA<br/><span style="font-weight:400;">(external LLM API / SaaS / CTPP)</span></div>

          <div class="axis-head axis-head-ai">High AI Act<br/><span style="font-weight:400;">(Annex III 5(b))</span></div>
          <button type="button" class="quad-card ${active.id === 'G.6' ? 'active' : ''}" data-select-example="G.6">
            <div class="quad-axes-mobile"><span class="badge badge-ai">High AI Act</span><span class="badge badge-dora">Mod DORA</span></div>
            <div class="quad-id"><span>G.6 &middot; Tier 1</span><span class="badge badge-ai">Provider+Deployer</span></div>
            <div class="quad-title">${esc(g6.name)}</div>
            <div class="quad-desc">Heavy fairness &amp; conformity burden (2 Dec 2027); internal IT covers most DORA risk.</div>
          </button>
          <button type="button" class="quad-card ${active.id === 'G.8' ? 'active' : ''}" data-select-example="G.8">
            <div class="quad-axes-mobile"><span class="badge badge-ai">High AI Act</span><span class="badge badge-dora">High DORA</span></div>
            <div class="quad-id"><span>G.8 &middot; Tier 1</span><span class="badge badge-netnew">Dual Peak</span></div>
            <div class="quad-title">${esc(g8.name)}</div>
            <div class="quad-desc">Full intensity on both overlays + Art. 25 role-flip &amp; silent vendor API traps.</div>
          </button>

          <div class="axis-head axis-head-ai">Lower AI Act<br/><span style="font-weight:400;">(Minimal / Limited)</span></div>
          <div class="quad-card quad-oos">
            <div class="quad-axes-mobile"><span class="badge badge-unchanged">Lower AI Act</span><span class="badge badge-reused">Low/Mod DORA</span></div>
            <div class="quad-id"><span>v1.0 &sect;2.3.3</span><span class="badge badge-unchanged">Out of Scope</span></div>
            <div class="quad-title">Deterministic Calculators / EUCs</div>
            <div class="quad-desc">Fixed-rule spreadsheets without estimation, AI, or external API dependency.</div>
          </div>
          <button type="button" class="quad-card ${active.id === 'G.7' ? 'active' : ''}" data-select-example="G.7">
            <div class="quad-axes-mobile"><span class="badge badge-unchanged">Lower AI Act</span><span class="badge badge-dora">High DORA</span></div>
            <div class="quad-id"><span>G.7 &middot; Tier 2</span><span class="badge badge-dora">Live Today</span></div>
            <div class="quad-title">${esc(g7.name)}</div>
            <div class="quad-desc"><strong>Low AI Act risk &ne; low risk:</strong> missing DORA Art. 30 clause lifts residual risk to High.</div>
          </button>
        </div>
      </div>

      <article class="example-detail">
        <div class="example-head">
          <div>
            <div class="drawer-eyebrow">Worked Example ${esc(active.id)} &middot; ${esc(active.tier)}</div>
            <h3>${esc(active.name)}</h3>
            <p class="subtitle">Residual risk before mitigation: <strong>${esc(active.residual_risk_before_mitigation)}</strong></p>
          </div>
          <button type="button" class="btn-primary" data-jump-calc="${esc(active.id)}">
            Open in 7-Dim Residual Risk Calculator &rarr;
          </button>
        </div>

        <div class="profile-grid">
          <div class="profile-box">
            <div class="profile-box-label">EU AI Act Level &amp; Role</div>
            <div class="profile-box-val">${esc(active.ai_act_level)} &mdash; ${esc(active.ai_act_role)}</div>
          </div>
          <div class="profile-box">
            <div class="profile-box-label">DORA Criticality</div>
            <div class="profile-box-val">${esc(active.dora_criticality)}</div>
          </div>
          ${metricsEntries}
        </div>

        <div class="two-col">
          <div class="list-box">
            <h4>Key v2.0 Lifecycle Impacts</h4>
            <ul>${active.stage_impacts.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
          </div>
          <div class="list-box">
            <h4>Common pitfalls</h4>
            <ul>${active.traps.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
          </div>
        </div>
      </article>
    `;
  }

  function getFilteredRequirements() {
    const q = state.regSearch.trim().toLowerCase();
    return requireData().requirements_delta.filter((r) => {
      if (r.layer === 'eu_ai_act' && !state.showAiAct) return false;
      if (r.layer === 'dora' && !state.showDora) return false;
      if (state.regLayerFilter !== 'ALL' && r.layer !== state.regLayerFilter) return false;
      if (state.regTagFilter !== 'ALL' && r.diff_tag !== state.regTagFilter) return false;
      if (state.regTypeFilter !== 'ALL' && r.type !== state.regTypeFilter) return false;
      if (state.regBridgeFilter === 'ANY' && !r.bridge_id) return false;
      if (state.regBridgeFilter !== 'ALL' && state.regBridgeFilter !== 'ANY' && r.bridge_id !== state.regBridgeFilter) return false;
      if (q) {
        const hay = [r.id, r.requirement, r.source, r.target_section, r.models, r.diff_tag, r.bridge_id || ''].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function exportFilteredCsv() {
    const rows = getFilteredRequirements();
    const header = ['ID', 'Layer', 'Requirement', 'Type', 'Models', 'Inst.', 'Source', 'Target v1.0 Section', 'Diff Tag', 'Bridge'];
    /** @param {unknown} v */
    const csvEsc = (v) => `"${String(v === null || v === undefined ? '' : v).replace(/"/g, '""')}"`;
    const lines = [header.map(csvEsc).join(',')];
    rows.forEach((r) => {
      lines.push([r.id, r.layer, r.requirement, r.type, r.models, r.inst, r.source, r.target_section, r.diff_tag, r.bridge_id || ''].map(csvEsc).join(','));
    });
    const blob = new Blob([lines.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'mrm_v1_to_v2_delta_requirements.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function renderRegisterTab() {
    const rows = getFilteredRequirements();
    const rowsHtml = rows.map((r) => `
      <tr>
        <td><button type="button" class="req-pill-btn ${r.layer === 'dora' ? 'req-dora' : 'req-ai'}" data-open-req="${esc(r.id)}">${esc(r.id)}</button></td>
        <td>${layerBadge(r.layer)}</td>
        <td>${esc(r.requirement)}</td>
        <td><span class="badge ${r.type === 'Law' ? 'badge-law' : 'badge-design'}">${esc(r.type)}</span></td>
        <td>${esc(r.models)}</td>
        <td class="meta-mono">${esc(r.source)}</td>
        <td class="meta-mono">${esc(r.target_section)}</td>
        <td>${tagBadge(r.diff_tag)}</td>
        <td>${r.bridge_id ? `<span class="badge badge-bridge">${esc(formatBridgeLabel(r.bridge_id))}</span>` : '<span class="dash-muted">&mdash;</span>'}</td>
      </tr>
    `).join('');

    return `
      <div class="section-header">
        <div>
          <h2>Delta Requirements Register (SKL-05, AIR-01&ndash;26 &amp; DOR-01&ndash;10)</h2>
          <p>Showing <strong>${rows.length}</strong> of ${requireData().requirements_delta.length} rows matching active layers and filters.</p>
        </div>
      </div>

      <div class="filter-bar">
        <select class="select-input" id="reg-layer">
          <option value="ALL" ${state.regLayerFilter === 'ALL' ? 'selected' : ''}>Layer: All</option>
          <option value="eu_ai_act" ${state.regLayerFilter === 'eu_ai_act' ? 'selected' : ''}>EU AI Act</option>
          <option value="dora" ${state.regLayerFilter === 'dora' ? 'selected' : ''}>DORA</option>
        </select>
        <select class="select-input" id="reg-tag">
          <option value="ALL" ${state.regTagFilter === 'ALL' ? 'selected' : ''}>Tag: All</option>
          <option value="REUSED" ${state.regTagFilter === 'REUSED' ? 'selected' : ''}>Reused from v1.0 (REUSED)</option>
          <option value="EXTENDED" ${state.regTagFilter === 'EXTENDED' ? 'selected' : ''}>Extended in v2.0 (EXTENDED)</option>
          <option value="NET-NEW" ${state.regTagFilter === 'NET-NEW' ? 'selected' : ''}>New in v2.0 (NET-NEW)</option>
          <option value="BRIDGE" ${state.regTagFilter === 'BRIDGE' ? 'selected' : ''}>Shared control (BRIDGE)</option>
        </select>
        <select class="select-input" id="reg-type">
          <option value="ALL" ${state.regTypeFilter === 'ALL' ? 'selected' : ''}>Type: All</option>
          <option value="Law" ${state.regTypeFilter === 'Law' ? 'selected' : ''}>Law</option>
          <option value="Design" ${state.regTypeFilter === 'Design' ? 'selected' : ''}>Design</option>
        </select>
        <select class="select-input" id="reg-bridge">
          <option value="ALL" ${state.regBridgeFilter === 'ALL' ? 'selected' : ''}>Bridge: All</option>
          <option value="ANY" ${state.regBridgeFilter === 'ANY' ? 'selected' : ''}>Any Bridge</option>
          <option value="bridge_1" ${state.regBridgeFilter === 'bridge_1' ? 'selected' : ''}>bridge_1 (Cyber &amp; Robustness)</option>
          <option value="bridge_2" ${state.regBridgeFilter === 'bridge_2' ? 'selected' : ''}>bridge_2 (Third-Party &amp; GPAI)</option>
          <option value="bridge_3" ${state.regBridgeFilter === 'bridge_3' ? 'selected' : ''}>bridge_3 (Incidents)</option>
        </select>
        <input type="search" class="search-input" id="reg-search" placeholder="Search ID, article, requirement..." value="${esc(state.regSearch)}" />
        <button type="button" class="btn-export" id="export-csv-btn">Export Filtered CSV</button>
      </div>

      <div class="data-table-wrap">
        <table class="data-table">
          <thead>
            <tr><th>ID</th><th>Layer</th><th>Requirement</th><th>Type</th><th>Models</th><th>Source</th><th>Target v1.0</th><th>Diff Tag</th><th>Bridge</th></tr>
          </thead>
          <tbody>${rowsHtml || '<tr><td colspan="9" class="text-muted">No requirements match current filters.</td></tr>'}</tbody>
        </table>
      </div>
      ${Array.isArray(requireData().open_legal_points) && /** @type {OpenLegalPoint[]} */ (requireData().open_legal_points).length ? `
        <details class="support-details open-legal-wrap">
          <summary>Open legal points (${/** @type {OpenLegalPoint[]} */ (requireData().open_legal_points).length}) — require Legal / DPO confirmation</summary>
          <div class="support-body open-legal-list">
            ${/** @type {OpenLegalPoint[]} */ (requireData().open_legal_points).map((pt) => `
              <div class="open-legal-item">
                <div class="open-legal-head">
                  <strong>${esc(pt.topic)}</strong>
                  <span class="meta-mono">${esc(pt.req_ids.join(', '))}</span>
                </div>
                <p>${esc(pt.uncertainty)}</p>
                <div class="open-legal-meta"><strong>Who should confirm:</strong> ${esc(pt.who_confirms)} &middot; <span class="mono">${esc(pt.reference)}</span></div>
              </div>
            `).join('')}
          </div>
        </details>
      ` : ''}
    `;
  }

  /** @type {Element | null} */
  let lastDrawerTrigger = null;

  /** @param {string} msg */
  function announceStatus(msg) {
    const el = document.getElementById('status-announcer');
    if (!el) return;
    el.textContent = '';
    setTimeout(() => { el.textContent = String(msg || ''); }, 10);
  }

  /**
   * @param {Element} container
   * @returns {HTMLElement[]}
   */
  function getFocusableIn(container) {
    return /** @type {HTMLElement[]} */ (Array.from(container.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [tabindex]:not([tabindex="-1"])')))
      .filter((el) => el.offsetParent !== null || el === document.activeElement);
  }

  /** @param {boolean} isInert */
  function setBackgroundInert(isInert) {
    document.querySelectorAll('header, .sticky-controls, .layer-bar, .sticky-tabs, main, footer').forEach((el) => {
      /** @type {HTMLElement} */ (el).inert = isInert;
      if (isInert) el.setAttribute('aria-hidden', 'true');
      else el.removeAttribute('aria-hidden');
    });
    document.body.classList.toggle('drawer-open', isInert);
  }

  /** @param {KeyboardEvent} e */
  function handleDrawerKeydown(e) {
    const drawer = document.getElementById('inspector-drawer');
    if (!drawer || drawer.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDrawer();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = getFocusableIn(drawer);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  /**
   * @param {Element | null} rootEl
   * @returns {FocusSnapshot}
   */
  function captureFocusSnapshot(rootEl) {
    const active = document.activeElement;
    /** @type {FocusSnapshot} */
    const snap = { scrollX: window.scrollX, scrollY: window.scrollY, selector: null, selStart: null, selEnd: null };
    if (!active || !rootEl || !rootEl.contains(active)) return snap;
    if (active.id) {
      snap.selector = `#${typeof CSS !== 'undefined' && CSS.escape ? CSS.escape(active.id) : active.id}`;
    } else {
      for (const attr of ['data-open-req', 'data-open-chapter', 'data-open-stage', 'data-select-bridge', 'data-ch-status', 'data-preset', 'data-calc-tier', 'data-select-example', 'data-jump-calc']) {
        if (active.hasAttribute(attr)) {
          const val = active.getAttribute(attr) || '';
          snap.selector = `[${attr}="${val.replace(/"/g, '\\"')}"]`;
          break;
        }
      }
      if (!snap.selector && active.hasAttribute('data-dim-key')) {
        snap.selector = `[data-dim-key="${active.getAttribute('data-dim-key') || ''}"][data-dim-val="${active.getAttribute('data-dim-val') || ''}"]`;
      }
    }
    if (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement) {
      if (typeof active.selectionStart === 'number') {
        snap.selStart = active.selectionStart;
        snap.selEnd = active.selectionEnd;
      }
    }
    return snap;
  }

  /**
   * @param {Element | null} rootEl
   * @param {FocusSnapshot | null} snap
   */
  function restoreFocusSnapshot(rootEl, snap) {
    if (!snap) return;
    window.scrollTo(snap.scrollX, snap.scrollY);
    if (!snap.selector || !rootEl) return;
    /** @type {HTMLElement | null} */
    let target = null;
    try { target = /** @type {HTMLElement | null} */ (rootEl.querySelector(snap.selector)); } catch (_err) { target = null; }
    if (!target) return;
    target.focus({ preventScroll: true });
    if (snap.selStart !== null && (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) {
      try { target.setSelectionRange(snap.selStart, snap.selEnd); } catch (_err) {}
    }
  }

  /**
   * @param {string} eyebrow
   * @param {string} title
   * @param {string} bodyHtml
   */
  function openDrawer(eyebrow, title, bodyHtml) {
    const drawer = document.getElementById('inspector-drawer');
    const eyebrowEl = document.getElementById('drawer-eyebrow');
    const titleEl = document.getElementById('drawer-title');
    const bodyEl = document.getElementById('drawer-body');
    const backdrop = document.getElementById('drawer-backdrop');
    if (!drawer || !eyebrowEl || !titleEl || !bodyEl || !backdrop) return;
    if (drawer.classList.contains('hidden')) {
      lastDrawerTrigger = document.activeElement;
    }
    eyebrowEl.textContent = eyebrow;
    titleEl.textContent = title;
    bodyEl.innerHTML = bodyHtml;
    backdrop.classList.remove('hidden');
    drawer.classList.remove('hidden');
    setBackgroundInert(true);
    bindDynamicEvents(bodyEl);
    const closeBtn = document.getElementById('drawer-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeDrawer() {
    const drawer = document.getElementById('inspector-drawer');
    const backdrop = document.getElementById('drawer-backdrop');
    if (!drawer || !backdrop || drawer.classList.contains('hidden')) return;
    backdrop.classList.add('hidden');
    drawer.classList.add('hidden');
    setBackgroundInert(false);
    if (lastDrawerTrigger instanceof HTMLElement && lastDrawerTrigger.isConnected) {
      lastDrawerTrigger.focus({ preventScroll: true });
    }
    lastDrawerTrigger = null;
  }

  /**
   * @param {string[]} reqIds
   * @returns {string}
   */
  function renderReqMiniList(reqIds) {
    const items = /** @type {RequirementDelta[]} */ (reqIds.map(getReqById).filter(Boolean));
    if (!items.length) return '<p class="empty-msg">No linked delta requirement IDs.</p>';
    return items.map((r) => `
      <div class="drawer-req-item">
        <div class="drawer-req-head">
          <strong class="mono">${esc(r.id)}</strong>
          ${layerBadge(r.layer)}
          ${tagBadge(r.diff_tag)}
          <span class="badge ${r.type === 'Law' ? 'badge-law' : 'badge-design'}">${esc(r.type)}</span>
          ${r.bridge_id ? `<span class="badge badge-bridge">${esc(r.bridge_id)}</span>` : ''}
        </div>
        <div class="drawer-req-text">${esc(r.requirement)}</div>
        <div class="drawer-req-meta">Source: ${esc(r.source)} &middot; v1.0: ${esc(r.target_section)}</div>
      </div>
    `).join('');
  }

  /** @param {string} stageId */
  function openStageDrawer(stageId) {
    const st = requireData().lifecycle_stages.find((x) => x.id === stageId);
    if (!st) return;
    /** @type {string[]} */
    const reqIds = [];
    /** @param {string[]} arr */
    const extract = (arr) => arr.forEach((line) => {
      const matches = line.match(/\b(SKL-05|AIR-\d{2}|DOR-\d{2})\b/g);
      if (matches) matches.forEach((m) => { if (!reqIds.includes(m)) reqIds.push(m); });
    });
    extract(st.ai_act_additions);
    extract(st.dora_additions);

    const html = `
      <div class="layer-block layer-block-l0">
        <div class="layer-block-title"><span>Layer 0 &middot; v1.0 Baseline</span></div>
        <p>${esc(st.v1_baseline)}</p>
      </div>
      <div class="layer-block layer-block-l1">
        <div class="layer-block-title"><span>Layer 1 &middot; EU AI Act Additions</span></div>
        <ul>${st.ai_act_additions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
      <div class="layer-block layer-block-l2">
        <div class="layer-block-title"><span>Layer 2 &middot; DORA Additions</span></div>
        <ul>${st.dora_additions.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </div>
      <div>
        <h4 class="drawer-section-title">Touched Chapters &amp; Appendices</h4>
        <div class="chip-row chip-row-flat">
          ${st.touched_chapters.map((ch) => `<button type="button" class="chip" data-open-chapter="${esc(ch)}">${esc(ch)}</button>`).join('')}
        </div>
      </div>
      <div>
        <h4 class="drawer-section-title">Linked Delta Requirements (${reqIds.length})</h4>
        ${renderReqMiniList(reqIds)}
      </div>
    `;
    openDrawer(`Stage ${st.order} of 7 · v1.0 §6.1.1`, st.name, html);
  }

  /** @param {string} chapterId */
  function openChapterDrawer(chapterId) {
    const toc = requireData().full_toc_heatmap.find((x) => x.id === chapterId);
    const det = requireData().chapter_redlines.find((x) => x.chapter_id === chapterId);
    if (!toc && !det) return;
    const title = toc ? toc.title : /** @type {ChapterRedline} */ (det).title;
    const status = toc ? toc.status : /** @type {ChapterRedline} */ (det).status;

    const html = `
      <div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">
        ${statusBadge(status)}
        ${toc ? `<span class="badge badge-reused">${esc(toc.group)}</span>` : ''}
      </div>
      ${det ? `<div class="layer-block layer-block-l0"><div class="layer-block-title"><span>v1.0 Anchor</span></div><p class="mono">${esc(det.v1_anchor)}</p></div>` : `<div class="layer-block layer-block-l0"><p>${esc(/** @type {TocHeatmapItem} */ (toc).note)}</p></div>`}
      ${det && det.ai_act_changes.length ? `<div class="layer-block layer-block-l1"><div class="layer-block-title"><span>EU AI Act Redline</span></div><ul>${det.ai_act_changes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      ${det && det.dora_changes.length ? `<div class="layer-block layer-block-l2"><div class="layer-block-title"><span>DORA Redline</span></div><ul>${det.dora_changes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
      ${det ? `<div><h4 class="drawer-section-title">Linked Requirements (${det.req_ids.length})</h4>${renderReqMiniList(det.req_ids)}</div>` : ''}
    `;
    openDrawer(`Policy Reference · ${chapterId}`, title, html);
  }

  /** @param {string} reqId */
  function openReqDrawer(reqId) {
    const r = getReqById(reqId);
    if (!r) return;
    const br = r.bridge_id ? getBridgeById(r.bridge_id) : null;
    const html = `
      <div class="drawer-badge-row">
        ${layerBadge(r.layer)}
        ${tagBadge(r.diff_tag)}
        <span class="badge ${r.type === 'Law' ? 'badge-law' : 'badge-design'}">${esc(r.type)}</span>
        ${r.bridge_id ? `<span class="badge badge-bridge">${esc(r.bridge_id)}</span>` : ''}
      </div>
      <div class="layer-block ${r.layer === 'dora' ? 'layer-block-l2' : 'layer-block-l1'}">
        <div class="layer-block-title"><span>Requirement Statement</span></div>
        <p class="req-statement">${esc(r.requirement)}</p>
      </div>
      <div class="profile-grid drawer-meta-grid">
        <div class="profile-box"><div class="profile-box-label">Source</div><div class="profile-box-val meta-mono">${esc(r.source)}</div></div>
        <div class="profile-box"><div class="profile-box-label">Target v1.0 Section</div><div class="profile-box-val meta-mono">${esc(r.target_section)}</div></div>
        <div class="profile-box"><div class="profile-box-label">Models</div><div class="profile-box-val">${esc(r.models)}</div></div>
        <div class="profile-box"><div class="profile-box-label">Institutions</div><div class="profile-box-val">${esc(r.inst)}</div></div>
      </div>
      ${br ? `<div class="bridge-card active" style="cursor:default;"><div class="bridge-id">${esc(br.id)} &middot; ${esc(br.name)}</div><p class="drawer-bridge-text">${esc(br.unified_control)}</p></div>` : ''}
    `;
    openDrawer(`Requirement · ${r.id}`, `${r.id} (${r.type})`, html);
  }

  /** @param {string} bridgeId */
  function openBridgeDrawer(bridgeId) {
    const br = getBridgeById(bridgeId);
    if (!br) return;
    const html = `
      <div class="bridge-hooks">
        <span class="hook-ai">${esc(br.ai_act_articles.join(', '))}</span>
        <span>&harr;</span>
        <span class="hook-dora">${esc(br.dora_articles.join(', '))}</span>
      </div>
      <div class="layer-block layer-block-bridge">
        <div class="layer-block-title"><span>Unified Bank Control</span></div>
        <p class="req-statement">${esc(br.unified_control)}</p>
      </div>
      <div>
        <h4 class="drawer-section-title">Touched v1.0 Sections</h4>
        <div class="drawer-bridge-sections">${esc(br.touched_sections.join(', '))}</div>
      </div>
      <div>
        <h4 class="drawer-section-title">Linked Requirements (${br.req_ids.length})</h4>
        ${renderReqMiniList(br.req_ids)}
      </div>
    `;
    openDrawer(`Convergence Bridge · ${br.id}`, br.name, html);
  }

  /** @param {Element} root */
  function bindDynamicEvents(root) {
    root.querySelectorAll('[data-open-chapter]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = el.getAttribute('data-open-chapter');
        if (id) openChapterDrawer(id);
      });
    });

    root.querySelectorAll('[data-open-req]').forEach((el) => {
      el.addEventListener('click', (e) => {
        e.stopPropagation();
        const id = el.getAttribute('data-open-req');
        if (id) openReqDrawer(id);
      });
    });

    root.querySelectorAll('[data-open-stage]').forEach((el) => {
      const open = () => {
        const id = el.getAttribute('data-open-stage');
        if (id) openStageDrawer(id);
      };
      el.addEventListener('click', open);
      el.addEventListener('keydown', (ev) => {
        const e = /** @type {KeyboardEvent} */ (ev);
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
      });
    });

    root.querySelectorAll('[data-select-bridge]').forEach((el) => {
      const act = () => {
        const bid = /** @type {BridgeId | null} */ (el.getAttribute('data-select-bridge'));
        state.activeBridgeId = (state.activeBridgeId === bid) ? null : bid;
        renderAll();
        if (state.activeBridgeId) openBridgeDrawer(state.activeBridgeId);
      };
      el.addEventListener('click', act);
      el.addEventListener('keydown', (ev) => {
        const e = /** @type {KeyboardEvent} */ (ev);
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); act(); }
      });
    });

    root.querySelectorAll('[data-ch-status]').forEach((el) => {
      el.addEventListener('click', () => {
        const st = /** @type {ExplorerState['chapterStatusFilter'] | null} */ (el.getAttribute('data-ch-status'));
        if (st) state.chapterStatusFilter = st;
        renderView();
      });
    });

    const chSearch = root.querySelector('#ch-search');
    if (chSearch instanceof HTMLInputElement) {
      chSearch.addEventListener('input', (e) => {
        const inp = /** @type {HTMLInputElement} */ (e.target);
        const pos = inp.selectionStart;
        state.chapterSearch = inp.value;
        renderView();
        const next = document.getElementById('ch-search');
        if (next instanceof HTMLInputElement) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }

    root.querySelectorAll('[data-preset]').forEach((el) => {
      el.addEventListener('click', () => {
        const p = el.getAttribute('data-preset');
        if (p === 'RESET') resetAllStrong();
        else if (p) applyExamplePreset(p);
        renderView();
      });
    });

    root.querySelectorAll('[data-calc-tier]').forEach((el) => {
      el.addEventListener('click', () => {
        const t = /** @type {ModelTier | null} */ (el.getAttribute('data-calc-tier'));
        if (t) state.calcTier = t;
        renderView();
      });
    });

    root.querySelectorAll('[data-dim-key]').forEach((el) => {
      el.addEventListener('click', () => {
        const k = /** @type {RiskDimensionKey | null} */ (el.getAttribute('data-dim-key'));
        const v = /** @type {ControlRating | null} */ (el.getAttribute('data-dim-val'));
        if (k && v) {
          state.calcDims[k] = v;
          state.calcReasons[k] = `Manually set to ${v}.`;
        }
        renderView();
      });
    });

    root.querySelectorAll('[data-select-example]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-select-example');
        if (id) state.activeExampleId = id;
        renderView();
      });
    });

    root.querySelectorAll('[data-jump-calc]').forEach((el) => {
      el.addEventListener('click', () => {
        const id = el.getAttribute('data-jump-calc');
        if (id) applyExamplePreset(id);
        state.activeTab = 'operational';
        syncTabButtons(false);
        renderAll();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    const regLayer = root.querySelector('#reg-layer');
    if (regLayer instanceof HTMLSelectElement) {
      regLayer.addEventListener('change', (e) => {
        state.regLayerFilter = /** @type {ExplorerState['regLayerFilter']} */ (/** @type {HTMLSelectElement} */ (e.target).value);
        renderView();
      });
    }

    const regTag = root.querySelector('#reg-tag');
    if (regTag instanceof HTMLSelectElement) {
      regTag.addEventListener('change', (e) => {
        state.regTagFilter = /** @type {ExplorerState['regTagFilter']} */ (/** @type {HTMLSelectElement} */ (e.target).value);
        renderView();
      });
    }

    const regType = root.querySelector('#reg-type');
    if (regType instanceof HTMLSelectElement) {
      regType.addEventListener('change', (e) => {
        state.regTypeFilter = /** @type {ExplorerState['regTypeFilter']} */ (/** @type {HTMLSelectElement} */ (e.target).value);
        renderView();
      });
    }

    const regBridge = root.querySelector('#reg-bridge');
    if (regBridge instanceof HTMLSelectElement) {
      regBridge.addEventListener('change', (e) => {
        state.regBridgeFilter = /** @type {ExplorerState['regBridgeFilter']} */ (/** @type {HTMLSelectElement} */ (e.target).value);
        renderView();
      });
    }

    const regSearch = root.querySelector('#reg-search');
    if (regSearch instanceof HTMLInputElement) {
      regSearch.addEventListener('input', (e) => {
        const inp = /** @type {HTMLInputElement} */ (e.target);
        const pos = inp.selectionStart;
        state.regSearch = inp.value;
        renderView();
        const next = document.getElementById('reg-search');
        if (next instanceof HTMLInputElement) { next.focus(); next.setSelectionRange(pos, pos); }
      });
    }

    const exportBtn = root.querySelector('#export-csv-btn');
    if (exportBtn) exportBtn.addEventListener('click', exportFilteredCsv);
  }

  /** @param {boolean} [shouldFocus] */
  function syncTabButtons(shouldFocus) {
    /** @type {HTMLElement | null} */
    let activeBtn = null;
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      const isAct = btn.getAttribute('data-tab') === state.activeTab;
      btn.classList.toggle('active', isAct);
      btn.setAttribute('aria-selected', isAct ? 'true' : 'false');
      btn.setAttribute('tabindex', isAct ? '0' : '-1');
      if (isAct && btn instanceof HTMLElement) activeBtn = btn;
    });
    const panel = document.getElementById('app-view');
    if (panel) panel.setAttribute('aria-labelledby', `tab-${state.activeTab}`);
    const targetBtn = /** @type {HTMLElement | null} */ (activeBtn);
    if (targetBtn) {
      if (typeof targetBtn.scrollIntoView === 'function') {
        targetBtn.scrollIntoView({ behavior: 'auto', block: 'nearest', inline: 'center' });
      }
      if (shouldFocus) targetBtn.focus({ preventScroll: true });
    }
  }

  function renderView() {
    const view = document.getElementById('app-view');
    if (!view) return;
    const snap = captureFocusSnapshot(view);
    if (state.activeTab === 'lifecycle') view.innerHTML = renderLifecycleTab();
    else if (state.activeTab === 'chapters') view.innerHTML = renderChaptersTab();
    else if (state.activeTab === 'operational') view.innerHTML = renderOperationalTab();
    else if (state.activeTab === 'examples') view.innerHTML = renderExamplesTab();
    else if (state.activeTab === 'register') view.innerHTML = renderRegisterTab();
    bindDynamicEvents(view);
    restoreFocusSnapshot(view, snap);
  }

  function renderAll() {
    renderKpis();
    renderBridgeBanner();
    renderView();
  }

  function bindShellEvents() {
    document.querySelectorAll('[data-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = /** @type {'showBaseline' | 'showAiAct' | 'showDora' | 'highlightBridges' | null} */ (btn.getAttribute('data-toggle'));
        if (!key) return;
        state[key] = !state[key];
        btn.classList.toggle('active', state[key]);
        btn.setAttribute('aria-pressed', state[key] ? 'true' : 'false');
        renderAll();
      });
    });

    const tabButtons = /** @type {HTMLElement[]} */ (Array.from(document.querySelectorAll('.tab-btn')));
    tabButtons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        const tab = /** @type {ExplorerTab | null} */ (btn.getAttribute('data-tab'));
        if (tab) state.activeTab = tab;
        syncTabButtons(false);
        renderAll();
        announceStatus(`Showing ${(btn.textContent || '').replace(/\s+/g, ' ').trim()}`);
      });
      btn.addEventListener('keydown', (e) => {
        let nextIdx = -1;
        if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabButtons.length;
        else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabButtons.length) % tabButtons.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabButtons.length - 1;
        if (nextIdx >= 0) {
          e.preventDefault();
          const tab = /** @type {ExplorerTab | null} */ (tabButtons[nextIdx].getAttribute('data-tab'));
          if (tab) state.activeTab = tab;
          syncTabButtons(true);
          renderAll();
          announceStatus(`Showing ${(tabButtons[nextIdx].textContent || '').replace(/\s+/g, ' ').trim()}`);
        }
      });
    });

    const drawerClose = document.getElementById('drawer-close');
    const drawerBackdrop = document.getElementById('drawer-backdrop');
    if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', handleDrawerKeydown);
  }

  /** @returns {Promise<MrmDiffData>} */
  async function loadData() {
    if (window.location.protocol === 'http:' || window.location.protocol === 'https:') {
      try {
        const res = await fetch('data/mrm_v1_to_v2_diff.json', { cache: 'no-store' });
        if (res.ok) return /** @type {MrmDiffData} */ (await res.json());
      } catch (_err) {
        // Fallback to window.MRM_DIFF_DATA
      }
    }
    if (window.MRM_DIFF_DATA) return window.MRM_DIFF_DATA;
    throw new Error('Could not load data/mrm_v1_to_v2_diff.json or data/mrm_v1_to_v2_diff.js');
  }

  async function init() {
    try {
      state.data = await loadData();
      applyExamplePreset('G.6');
      bindShellEvents();
      renderAll();
    } catch (err) {
      const view = document.getElementById('app-view');
      const message = err instanceof Error ? err.message : String(err);
      if (view) {
        view.innerHTML = `
        <div class="card-panel" style="border-color:#FCA5A5;background:#FEF2F2;color:#991B1B;">
          <h3>Failed to load MRM Diff data</h3>
          <p>${esc(message)}</p>
        </div>
      `;
      }
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();

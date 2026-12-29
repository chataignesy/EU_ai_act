// Ambient TypeScript definitions for zero-build JS + JSDoc + // @ts-check.
// Used strictly by `tsc -p jsconfig.json --noEmit` and IDE IntelliSense.
// Never loaded at runtime in the browser or server.py.

type DiffTag = 'REUSED' | 'EXTENDED' | 'NET-NEW' | 'BRIDGE';
type LayerId = 'eu_ai_act' | 'dora' | 'bridge_1' | 'bridge_2' | 'bridge_3';
type BridgeId = 'bridge_1' | 'bridge_2' | 'bridge_3';
type RequirementType = 'Law' | 'Expectation' | 'Design';
type ChapterStatus = 'MAJOR UPDATE' | 'EXTENDED' | 'UNCHANGED';

interface LayerSpec {
  id: string;
  name: string;
  risk_lens: string;
  core_question: string;
  primary_2lod_owners: string[];
  color_hint: string;
}

interface LifecycleStage {
  id: string;
  order: number;
  name: string;
  v1_baseline: string;
  ai_act_additions: string[];
  dora_additions: string[];
  touched_chapters: string[];
}

interface ChapterRedline {
  chapter_id: string;
  title: string;
  status: ChapterStatus;
  v1_anchor: string;
  ai_act_changes: string[];
  dora_changes: string[];
  req_ids: string[];
}

interface TocHeatmapItem {
  id: string;
  group: string;
  title: string;
  status: ChapterStatus;
  has_ai_act: boolean;
  has_dora: boolean;
  note: string;
}

interface RequirementDelta {
  id: string;
  layer: 'eu_ai_act' | 'dora';
  requirement: string;
  type: RequirementType;
  models: string;
  inst: string;
  source: string;
  target_section: string;
  diff_tag: DiffTag;
  bridge_id: BridgeId | null;
}

interface NewKri {
  id: string;
  indicator: string;
  layer: LayerId;
  green: string;
  amber: string;
  red: string;
}

interface NewValidationTest {
  model: string;
  property: string;
  metric: string;
  green: string;
  amber: string;
  red: string;
  layer: LayerId;
}

interface ConvergenceBridge {
  id: BridgeId;
  name: string;
  ai_act_articles: string[];
  dora_articles: string[];
  touched_sections: string[];
  req_ids: string[];
  unified_control: string;
}

interface ResidualRiskPresetDim {
  rating: ControlRating;
  reason: string;
}

interface WorkedExample {
  id: string;
  name: string;
  ai_act_level: string;
  dora_level: string;
  ai_act_role: string;
  dora_criticality: string;
  tier: ModelTier;
  residual_risk_before_mitigation: string;
  key_numbers?: Record<string, string | number>;
  stage_impacts: string[];
  traps: string[];
  residual_risk_preset?: {
    tier: ModelTier;
    dimensions: Partial<Record<RiskDimensionKey, ResidualRiskPresetDim>>;
  };
}

interface OpenLegalPoint {
  id: string;
  req_ids: string[];
  topic: string;
  uncertainty: string;
  who_confirms: string;
  reference: string;
}

interface MrmDiffData {
  metadata?: Record<string, any>;
  layers: LayerSpec[];
  lifecycle_stages: LifecycleStage[];
  chapter_redlines: ChapterRedline[];
  full_toc_heatmap: TocHeatmapItem[];
  requirements_delta: RequirementDelta[];
  new_kris: NewKri[];
  new_validation_tests: NewValidationTest[];
  convergence_bridges: ConvergenceBridge[];
  worked_examples: WorkedExample[];
  open_legal_points?: OpenLegalPoint[];
  assessor_system_prompt?: string;
}

// =========================================================================
// Diff Explorer (app.js) types
// =========================================================================
type ControlRating = 'Strong' | 'Adequate' | 'Weak';
type ModelTier = 'Tier 1' | 'Tier 2' | 'Tier 3';
type ResidualRiskLevel = 'Low' | 'Medium' | 'High' | 'Very High';
type RiskDimensionKey =
  | 'validation_outcome'
  | 'open_findings'
  | 'monitoring'
  | 'data_quality'
  | 'use_and_overrides'
  | 'ai_act_fairness'
  | 'ict_dora';
type ExplorerTab = 'lifecycle' | 'chapters' | 'operational' | 'examples' | 'register';

interface RiskDimensionSpec {
  key: RiskDimensionKey;
  label: string;
  group: 'v1' | 'ai' | 'dora';
}

interface ExplorerState {
  data: MrmDiffData | null;
  showBaseline: boolean;
  showAiAct: boolean;
  showDora: boolean;
  highlightBridges: boolean;
  activeBridgeId: BridgeId | null;
  activeTab: ExplorerTab;
  chapterStatusFilter: 'ALL' | ChapterStatus;
  chapterSearch: string;
  regLayerFilter: 'ALL' | 'eu_ai_act' | 'dora';
  regTagFilter: 'ALL' | DiffTag;
  regTypeFilter: 'ALL' | RequirementType;
  regBridgeFilter: 'ALL' | 'ANY' | BridgeId;
  regSearch: string;
  activeExampleId: string;
  calcTier: ModelTier;
  calcDims: Partial<Record<RiskDimensionKey, ControlRating>>;
  calcReasons: Partial<Record<RiskDimensionKey, string>>;
}

// =========================================================================
// Use-Case Assessor (assessor.js) types
// =========================================================================
type GateId =
  | 'gate_1_scope'
  | 'gate_2_prohibited'
  | 'gate_3_natural_person_credit'
  | 'gate_4_fraud_derogation'
  | 'gate_5_role'
  | 'gate_6_interaction_gpai'
  | 'gate_7_autonomy_materiality'
  | 'gate_8_dora_hosting'
  | 'gate_9_data_dynamic';

type SingleGateId = Exclude<GateId, 'gate_9_data_dynamic'>;
type GateScopeValue = 'ai_ml' | 'genai_rag' | 'simple_scorecard' | 'fixed_rules';
type GateProhibitedValue = 'no' | 'potential' | 'yes';
type GateCreditValue = 'yes' | 'corporate_only' | 'no' | 'out_of_domain';
type GateFraudValue = 'pure_fraud' | 'profiles_natural_persons' | 'non_material_support' | 'not_applicable';
type GateRoleValue = 'in_house' | 'vendor_as_is' | 'vendor_finetuned' | 'vendor_rebranded_repurposed' | 'vendor_modified';
type GateInteractionValue = 'direct_interaction_gpai' | 'direct_interaction_only' | 'synthetic_content' | 'none';
type GateMaterialityValue = 'automated_core' | 'irb_or_medium' | 'low_support';
type GateDoraValue = 'external_critical' | 'external_non_critical' | 'internal_critical' | 'internal_low';
type GateDataFlag = 'confidential_external_api' | 'special_category_bias' | 'dynamic_production_updates';

interface GateAnswers {
  gate_1_scope: GateScopeValue | null;
  gate_2_prohibited: GateProhibitedValue | null;
  gate_3_natural_person_credit: GateCreditValue | null;
  gate_4_fraud_derogation: GateFraudValue | null;
  gate_5_role: GateRoleValue | null;
  gate_6_interaction_gpai: GateInteractionValue | null;
  gate_7_autonomy_materiality: GateMaterialityValue | null;
  gate_8_dora_hosting: GateDoraValue | null;
  gate_9_data_dynamic: GateDataFlag[];
}

type GateProvenance = 'preset' | 'inferred' | 'confirmed' | 'overridden' | 'unset';
type GateProvenanceMap = Partial<Record<GateId, GateProvenance>>;

interface GateExtraction<T = string | string[] | null> {
  value: T;
  inferred: boolean;
  evidence: string[];
}

type ExtractedGates = Partial<Record<GateId, GateExtraction<any>>>;

interface GateOption {
  value: string;
  label: string;
  hint: string;
}

interface GateDefinition {
  id: GateId;
  number: number;
  title: string;
  plainTitle?: string;
  question: string;
  citation: string;
  type: 'single' | 'multi';
  options: GateOption[];
}

interface PresetDefinition {
  id: string;
  shortLabel: string;
  badge: string;
  badgeClass: string;
  text: string;
}

type BackendId = 'agy_cli' | 'claude_cli' | 'gemini_api' | 'openai_api' | 'offline';
type ApiProviderId = 'gemini_api' | 'openai_api';

interface ProxyConfig {
  available: boolean;
  defaultBackend: BackendId | null;
  backends: Record<'agy_cli' | 'claude_cli' | 'gemini_api' | 'openai_api', boolean>;
}

interface LlmClarifyQuestion {
  id?: string;
  question: string;
  why_it_matters?: string;
  quick_options?: string[];
}

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  questions?: LlmClarifyQuestion[];
}

interface LlmHistoryMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface LlmPayload {
  status: 'need_clarification' | 'ready';
  understood_summary?: string;
  questions?: LlmClarifyQuestion[];
  project_summary?: string;
  gates: Partial<GateAnswers>;
  rationales?: Partial<Record<GateId, string>>;
  missingGates?: GateId[];
}

type LlmParseResult =
  | { ok: true; payload: LlmPayload }
  | { ok: false; error: string };

interface OfflineQuestionOption {
  id: string;
  label: string;
  hint: string;
  maps: Record<string, any>;
}

interface OfflineQuestion {
  id: string;
  title: string;
  subtitle: string;
  options: OfflineQuestionOption[];
}

interface FollowUpConflict {
  gateId: string;
  currentValue: string;
  proposedValue: string;
  reason: string;
}

interface VerdictWarning {
  severity: 'critical' | 'warning' | 'info';
  title: string;
  detail: string;
  citation: string;
}

interface EvaluationVerdict {
  aiActTier: string;
  aiActLevel: 'PROHIBITED' | 'REVIEW_REQUIRED' | 'OUT_OF_DOMAIN' | 'HIGH' | 'LOWER' | 'NONE' | 'UNDETERMINED';
  aiActRole: string;
  art25Flip: boolean;
  doraLevel: 'HIGH' | 'MODERATE' | 'LOW' | 'UNDETERMINED';
  mrmTier: string;
  quadrant: 'G.6' | 'G.7' | 'G.8' | 'OOS' | 'BLOCKED' | 'UNDETERMINED';
  isComplete: boolean;
  missingGates: GateId[];
  deadlines: { liveToday: string[]; dueDec2027: string[] };
  warnings: VerdictWarning[];
  openLegalPoints?: OpenLegalPoint[];
  triggeredReqIds: string[];
  triggeredBridgeIds: BridgeId[];
  triggeredKriIds: string[];
  triggeredTestTypes: 'none' | 'ml' | 'genai' | 'both';
  ruleTrace: string[];
}

interface VerdictCardMeta {
  id: 'ai_act' | 'role' | 'dora' | 'mrm_tier';
  label: string;
  value: string;
  toneClass: 'verdict-blocked' | 'verdict-high' | 'verdict-medium' | 'verdict-low' | 'verdict-undetermined';
  severityTag: string;
  severityRank: number;
}

interface TopAction {
  id: string;
  layer: 'eu_ai_act' | 'dora';
  type: RequirementType;
  reason: string;
  requirement: string;
}

interface StageChecklistItem {
  req: RequirementDelta;
  alsoInStages: string[];
}

interface StageChecklistGroup {
  id: string;
  order: number;
  name: string;
  unassigned: boolean;
  items: StageChecklistItem[];
}

interface MissingGateGuidance {
  gateId: string;
  number: number;
  title: string;
  question: string;
  whyItMatters: string;
  whoCanAnswer: string;
}

interface FormattedRequestError {
  plainMessage: string;
  technicalDetail: string;
}

interface FocusSnapshot {
  scrollX: number;
  scrollY: number;
  selector: string | null;
  selStart: number | null;
  selEnd: number | null;
}

interface PrePrintDetailsEntry {
  el: HTMLDetailsElement;
  open: boolean;
}

interface AssessorState {
  data: MrmDiffData | null;
  proxyConfig: ProxyConfig;
  selectedBackend: BackendId;
  apiModels: Record<ApiProviderId, string>;
  apiKeys: Record<ApiProviderId, string>;
  connOpen: boolean;
  draftInput: string;
  replyInput: string;
  messages: ChatMessage[];
  llmHistory: LlmHistoryMessage[];
  loading: boolean;
  loadingElapsedSec: number;
  loadingStartedAt: number;
  loadingTimerId: ReturnType<typeof setInterval> | null;
  abortController: AbortController | null;
  lastFailedText: string;
  error: string;
  errorDetail: string;
  fallbackQuestions: OfflineQuestion[];
  fallbackSelections: Record<string, string>;
  fallbackAttempted: boolean;
  projectSummary: string;
  extracted: ExtractedGates;
  answers: GateAnswers;
  gateProvenance: GateProvenanceMap;
  isPresetReport: boolean;
  activePresetLabel: string;
  conflicts: FollowUpConflict[];
  awaitingConfirmation: boolean;
  gatesExpanded: boolean;
  showReport: boolean;
  checklistFilter: 'ALL' | 'AI' | 'DORA' | 'BRIDGES';
  checkedReqs: Record<string, boolean>;
  openDetails: Record<string, boolean>;
}

interface Window {
  MRM_DIFF_DATA?: MrmDiffData;
}

declare var module: { exports?: Record<string, any> } | undefined;

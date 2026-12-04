export type PhaseNumber = 1 | 2 | 3;
export type AccentTone = "teal" | "amber" | "terracotta";
export type WidgetKind = "token-cache" | "rrf" | "pass-k";

export interface LessonItem {
  id: string;
  code: string;
  titleTh: string;
  hours: number;
  summaryTh: string;
  keyConcepts: string[];
}

export interface LessonSection {
  headingTh: string;
  bodyTh: string;
  bulletsTh?: string[];
}

export interface LessonDeepDive {
  whyItMattersTh: string;
  sections: LessonSection[];
  codeExample?: {
    titleTh: string;
    lang: string;
    code: string;
  };
  doListTh: string[];
  dontListTh: string[];
  keyTakeawayTh: string;
}

export interface TocGuideItem {
  id: string;
  titleTh: string;
  guideTh: string;
}

export interface TrapItem {
  titleTh: string;
  detailTh: string;
}

export interface ComparisonTableData {
  titleTh: string;
  headers: string[];
  rows: string[][];
}

export interface ReferenceLink {
  label: string;
  url: string;
  groupTh: string;
}

export interface CodeBlockItem {
  titleTh: string;
  lang: string;
  code: string;
}

export interface ModuleMilestone {
  id: string;
  code: string;
  titleTh: string;
  deliverableTh: string;
  passRubricTh: string;
  distinctionRubricTh: string;
}

export interface ModuleContent {
  slug: string;
  code: string;
  canonicalNumber: number;
  sequencePosition: number;
  phase: PhaseNumber;
  phaseLabelTh: string;
  accent: AccentTone;
  heroImage: string;
  titleTh: string;
  titleEn: string;
  subtitleTh: string;
  hours: number;
  estimatedReadMin: number;
  readingGuide: {
    whoShouldReadTh: string;
    focusPointsTh: string[];
    skippableTh: string;
  };
  tocGuide: TocGuideItem[];
  prerequisitesTh: string[];
  stackTags: string[];
  inScopeTh: string[];
  deferredTh: string[];
  lessons: LessonItem[];
  architectureTitleTh: string;
  architectureFlow: string;
  codeBlocks?: CodeBlockItem[];
  traps: TrapItem[];
  comparison: ComparisonTableData;
  securityAndCaveatsTh: string[];
  drillsTh: string[];
  milestone: ModuleMilestone;
  openGapsTh: string[];
  references: ReferenceLink[];
  widget?: WidgetKind;
}

export interface RoleGuide {
  id: string;
  roleTh: string;
  badgeTh: string;
  descriptionTh: string;
  recommendedPath: string[];
  firstModuleSlug: string;
}

export interface EvaluationGate {
  id: string;
  gateTh: string;
  modulesTh: string;
  passCriteriaTh: string;
  distinctionCriteriaTh: string;
}

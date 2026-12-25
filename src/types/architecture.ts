export type StackId =
  | "react"
  | "express"
  | "next"
  | "fastapi"
  | "laravel"
  | "springboot"
  | "flutter"
  | "vps-cicd"
  | "frontend-deploy"
  | "cli-packages"
  | "system-design-pdf";

export type FileExt =
  | "ts"
  | "js"
  | "py"
  | "php"
  | "java"
  | "dart"
  | "yaml"
  | "sh"
  | "conf";

export interface TreeNode {
  name: string;
  type: "folder" | "file";
  ext?: FileExt;
  comment?: string;
  children?: TreeNode[];
}

export interface HowItWorksStep {
  title: string;
  description: string;
}

export interface LandingStructure {
  title: string;
  badge: string;
  rawTree: string;
  tree: TreeNode;
}

export interface CursorPromptConfig {
  title: string;
  subtitle: string;
  prompt: string;
}

export type StackKind =
  | "Library"
  | "Framework"
  | "UI Toolkit"
  | "Backend CI/CD"
  | "Frontend CI/CD"
  | "CLI Starter"
  | "PDF Guide";

export interface KnowledgeMilestone {
  year: string;
  event: string;
}

export interface CoreConcept {
  title: string;
  summary: string;
  analogy: string;
}

export interface CodeExample {
  title: string;
  filename: string;
  code: string;
  explanation: string;
}

export interface EcosystemItem {
  name: string;
  role: string;
}

export interface CommonMistake {
  mistake: string;
  fix: string;
}

export interface InterviewQA {
  question: string;
  answer: string;
}

export interface StackKnowledge {
  createdBy: string;
  firstReleased: string;
  language: string;
  usedBy: string[];
  originTitle: string;
  originStory: string;
  problemBefore: string;
  howItSolved: string;
  coreConcepts: CoreConcept[];
  realWorldExampleTitle: string;
  realWorldExample: string;
  codeExample: CodeExample;
  ecosystem: EcosystemItem[];
  commonMistakes: CommonMistake[];
  milestones: KnowledgeMilestone[];
  whenToUse: string[];
  whenNotToUse: string[];
  interviewQA: InterviewQA[];
}

export interface ArchitectureSection {
  id: StackId;
  path: string;
  label: string;
  kind: StackKind;
  title: string;
  badge: string;
  badgeClass: string;
  accentGradient: string;
  accentDot: string;
  whatIsIt: string;
  howItWorks: HowItWorksStep[];
  strengths: string[];
  rawTree: string;
  tree: TreeNode;
  landingStructure?: LandingStructure;
  cursorPrompt: CursorPromptConfig;
}

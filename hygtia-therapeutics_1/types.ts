
export interface PipelineItem {
  id: string;
  program: string;
  indication: string;
  phase: number; // 0: Discovery, 1: Pre-clinical, 2: Phase 1, 3: Phase 2, 4: Phase 3
}

export enum NavPage {
  HOME = 'home',
  SCIENCE = 'science',
  PIPELINE = 'pipeline',
  ABOUT = 'about',
  CONTACT = 'contact'
}

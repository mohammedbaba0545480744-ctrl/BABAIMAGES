
export interface EmailState {
  subject: string;
  headline: string;
  body: string;
  buttonText: string;
  buttonColor: string;
  backgroundColor: string;
  textColor: string;
  heroImageUrl: string;
  footerText: string;
}

export enum GenerationStep {
  IDLE = 'IDLE',
  GENERATING_TEXT = 'GENERATING_TEXT',
  GENERATING_IMAGE = 'GENERATING_IMAGE',
  COMPLETED = 'COMPLETED',
  ERROR = 'ERROR'
}

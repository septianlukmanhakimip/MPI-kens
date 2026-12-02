export type PageId =
  | 'H01'
  | 'H02'
  | 'H03'
  | 'H04'
  | 'H05'
  | 'H06'
  | 'H07'
  | 'H08'
  | 'H09'
  | 'H10'
  | 'H11'
  | 'H12'
  | 'H13'
  | 'H14'
  | 'H15'
  | 'H16';

export interface PageMeta {
  id: PageId;
  number: number;
  title: string;
  section: 'Pembuka' | 'Materi' | 'Rangkuman' | 'Kuis' | 'Penutup';
  narrationText: string;
  prev?: PageId;
  next?: PageId;
}

export interface Point2D {
  x: number;
  y: number;
  label?: string;
}

export interface EdgeSpec {
  from: number;
  to: number;
  tickCount?: 0 | 1 | 2 | 3;
  parallelCount?: 0 | 1 | 2;
  lengthLabel?: string;
}

export interface AngleSpec {
  vertexIndex: number;
  isRightAngle?: boolean;
  arcCount?: 0 | 1 | 2 | 3;
  degreeLabel?: string;
}

export interface ShapeDefinition {
  id: string;
  name: string;
  category: 'segitiga-sisi' | 'segitiga-sudut' | 'segi-empat';
  sideCount: number;
  vertexCount: number;
  shortRule: string;
  keyProperties: string[];
  commonMistakeNote?: string;
  vertices: Point2D[];
  edges: EdgeSpec[];
  angles: AngleSpec[];
  comparisonProfile: {
    sisiSama: '4 sisi sama' | '2 pasang berhadapan sama' | '2 pasang berdekatan sama' | 'Tidak wajib sama';
    sisiSejajar: '2 pasang sejajar' | '1 pasang sejajar' | 'Tidak ada';
    sudutSiku: '4 sudut siku-siku' | 'Tidak wajib siku-siku';
  };
}

export interface RealWorldObject {
  id: string;
  name: string;
  shapeType: 'segitiga' | 'segi-empat';
  specificShape: string;
  description: string;
  hint: string;
}

export interface QuizResults {
  H11: boolean | null;
  H12: boolean | null;
  H13: boolean | null;
}

export interface ReflectionData {
  easiestShape: string;
  confusingShape: string;
  squareVsRectNote: string;
  studentName: string;
}

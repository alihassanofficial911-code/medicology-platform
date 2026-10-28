import { SubjectDefinition } from './defs_year1';
import { YEAR1_SUBJECTS } from './defs_year1';
import { YEAR2_SUBJECTS } from './defs_year2';
import { YEAR3_4_SUBJECTS } from './defs_year3_4';
import { YEAR5_6_SUBJECTS } from './defs_year5_6';

export const SUBJECT_DEFINITIONS: SubjectDefinition[] = [
  ...YEAR1_SUBJECTS,
  ...YEAR2_SUBJECTS,
  ...YEAR3_4_SUBJECTS,
  ...YEAR5_6_SUBJECTS,
];

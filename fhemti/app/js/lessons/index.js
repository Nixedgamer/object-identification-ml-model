import { parseCourse } from '../format.js';
import * as maths from './maths.js';
import * as sciences from './sciences.js';
import * as langues from './langues_eco.js';

export const SOURCES = [maths.derivee, sciences.ohm, sciences.photosynthese, langues.marche, maths.pythagore, sciences.mole, langues.perfect, langues.participe];
export const LESSONS = SOURCES.map(src => ({ ...parseCourse(src, { multi: true }), builtin: true }));

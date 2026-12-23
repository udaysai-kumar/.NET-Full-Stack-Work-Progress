import { ExperienceLabelPipe } from './experience-label.pipe';
describe('ExperienceLabelPipe', () => { it('formats experience', () => expect(new ExperienceLabelPipe().transform('Experienced', 3)).toBe('Experienced · 3 years')); });

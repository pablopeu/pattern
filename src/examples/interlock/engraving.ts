import { dot, move } from '../prints/blocks';
import type { Wing } from './profiles';

// One tapered line at each feather division. Leave the wing itself unbroken.
const swallow = {
  ink:
    dot(-19, -1, 1.92) +
    `M-33 0L-26 -1.8L-25 0L-26 1Z
  M-16 -3Q-10 0 -6 -2Q-11 0 -16 -3Z M-22 4Q-16 7 -11 3Q-16 8 -22 4Z`,
  light: dot(-19.45, -1.52, 0.68),
  wing: `M1 -14Q4 -8 13 -8Q4 -7 1 -14Z M4 -17Q7 -31 17 -37Q8.4 -30 4 -17Z M10 -16Q13 -26 21 -34Q14.5 -25 10 -16Z
  M16 -15Q20 -25 25 -31Q21.3 -24 16 -15Z M22 -14Q24 -21 29 -29Q25.4 -20 22 -14Z
  M35 -4Q42 -6 46 -9Q43 -6 35 -4Z M50 -9Q60 -11 65 -19Q60 -10 50 -9Z`,
  pairedWing: `M1 -14Q4 -8 13 -8Q4 -7 1 -14Z M5 -16Q9 -30 19 -36Q10 -29 5 -16Z M12 -14Q18 -27 24 -32Q19 -26 12 -14Z
  M20 -13Q24 -22 28 -28Q25 -21 20 -13Z M26 -10Q34 -20 40 -30Q35 -19 26 -10Z`,
};
const butterfly = {
  ink:
    dot(-7, -1.9, 1.22) +
    dot(-7, 1.9, 1.22) +
    `M-6 0Q-4 -2 0 -1C4 -4 10 -4 15 -2Q28 -3 46 0Q28 3 15 2C10 4 4 4 0 1Z`,
  light:
    'M1 0Q5 -2 12 0Q6 -1 1 0Z M17 -1.5Q19 0 17 1.5Q20 0 17 -1.5Z M23 -1.3Q25 0 23 1.3Q26 0 23 -1.3Z M29 -1Q31 0 29 1Q32 0 29 -1Z',
  wing: `M13 -4Q14 -22 -3 -41Q15.5 -23 13 -4Z M13 -8Q17 -23 10 -37Q18.5 -23 13 -8Z
  M14 -4Q21 -11 23 -13Q21 -9 14 -4Z M15 -4Q26 -11 34 -23Q27.5 -10 15 -4Z
  M21 -5Q36 -11 42 -15Q36 -9.5 21 -5Z`,
  pairedWing: `M13 -4Q17 -19 7 -36Q18.5 -20 13 -4Z M14 -6Q21 -20 19 -37Q22.6 -20 14 -6Z
  M15 -4Q23 -11 24 -17Q25 -11 15 -4Z M20 -4Q30 -10 33 -15Q30 -8.5 20 -4Z`,
};
export function drawing(type: Wing, paired = false) {
  const bird = type === 'swift';
  const animal = bird ? swallow : butterfly;
  const both = (d: string) => d + ' ' + move(d, [1, 0, 0, -1, 0, 0]);
  const wash = bird ? 'M-4 -5Q0 -7 1 -19Q3 -9 -4 -5Z' : 'M13 -5Q19 -10 20 -20Q21 -10 13 -5Z';
  return {
    wash: both(wash),
    ink: animal.ink + ' ' + both(paired ? animal.pairedWing : animal.wing),
    gold: animal.light,
  };
}

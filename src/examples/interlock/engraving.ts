import { dot, move, repeat } from '../prints/blocks';
import type { Wing } from './profiles';

export interface Engraving {
  wash: string;
  ink: string;
  gold: string;
}
const flight: Engraving = {
  wash: `M1 -26C6 -39 18 -38 28 -46C21 -40 13 -36 11 -29C8 -21 12 -15 3 -10C7 -16 0 -19 1 -26Z
 M12 -9C24 -18 22 -29 31 -28C35 -23 28 -21 27 -17C24 -12 20 -8 12 -9Z
 M40 -6Q52 -11 62 -14Q58 -10 52 -9Q46 -9 40 -6Z`,
  ink:
    `M2 -19C0 -33 9 -35 22 -41Q6 -33 2 -19Z
 M6 -19C9 -31 13 -35 17 -38C14 -34 11 -30 6 -19Z
 M10 -21C15 -31 18 -34 23 -38Q15 -28 10 -21Z
 M13 -22Q21 -32 27 -35Q20 -29 13 -22Z
 M16 -20Q24 -30 31 -31Q22 -27 16 -20Z
 M19 -18Q29 -28 33 -26Q27 -25 19 -18Z
 M22 -16Q29 -24 35 -24Q28 -21 22 -16Z
 M24 -13Q31 -18 36 -19Q27 -15 24 -13Z
 M25 -10Q31 -15 34 -16Q32 -13 25 -10Z
 M26 -7Q32 -11 36 -12Q34 -10 26 -7Z
 M23 -2Q34 -5 36 -4Q30 -3 23 -2Z
 M31 -2Q37 -4 43 -3L34 -1.4Z
 M-4 -4Q0 -6 1 -16Q2 -8 -4 -4Z` +
    repeat(5, (i) => `M${1 + i * 3.1} ${-11 - (i % 2) * 1.8}q1.5 -1 2 -4q1.5 4 -2 4Z`),
  gold:
    `M2 -28Q8 -38 19 -39Q8 -36 2 -28Z M4 -19Q6 -27 12 -31Q6 -23 4 -19Z M14 -27L19 -33L17 -29Z M39 -5Q46 -8 55 -10Q45 -9 39 -5Z` +
    repeat(6, (i) => dot(7 + i * 3, -17 - (i % 2) * 1.3, 0.7 - i * 0.043)),
};
const silk: Engraving = {
  wash: `M11 -7C12 -20 -11 -49 4 -43Q21 -35 21 -15L19 -6Z
 M26 -8C22 -14 25 -31 36 -25C45 -21 44 -28 45 -30Q50 -14 59 -10C46 -15 39 -20 41 -9Z`,
  ink:
    `M11 -8C16 -23 2 -28 1 -39C4 -34 11 -32 15 -23Q13 -33 5 -41C21 -28 13 -24 19 -11L17 -8Q15 -22 10 -27Q14 -17 11 -8Z
 M20 -9Q19 -26 11 -39Q20 -30 20 -9Z M21 -9Q21 -16 22 -17Q22 -14 21 -9Z
 M24 -10Q27 -26 32 -25Q28 -22 24 -10Z
 M28 -9Q32 -17 41 -23Q33 -14 28 -9Z
 M32 -8Q39 -16 43 -15L37 -10Z M40 -7L44 -11L48 -10Z
 M47 -23Q51 -12 57 -12Q53 -13 47 -23Z
 M7 -22Q11 -12 11 -6Q10 -10 7 -22Z ` +
    dot(6, -34, 6.2, 6.9) +
    dot(34, -18, 5.9, 6.2) +
    repeat(6, (i) => dot(4 + i * 2.65, -43 + i * 3.5, 1.15 - i * 0.077)),
  gold:
    dot(6, -34, 4.6, 5.2) +
    dot(34, -18, 4.5) +
    repeat(5, (i) => dot(9 + i * 2.4, -37 + i * 4.5, 0.83)) +
    repeat(5, (i) => dot(25 + i * 3.9, -17 - Math.sin(i * 0.8) * 8, 0.82)) +
    'M9 -21Q11 -15 10 -9Q13 -14 9 -21Z M21 -7L20 -14L23 -9Z',
};
const swift: Engraving = {
  wash: 'M-25 -2C-21 -6 -16 -5 -11 -2Q1 -2 17 -8Q9 0 15 6Q1 0 -12 3Q-22 8 -25 -2Z',
  ink: `M-33 0L-25 -2.4L-21 0L-25 2.4Z M-24 -1Q-18 -6 -8 0Q-20 5 -24 -1Z
 M-11 -3Q-3 0 3 -6Q-1 0 -9 0Z M-12 3Q-4 2 1 5Q-5 4 -12 3Z
 M-6 0Q3 -2 14 -6Q5 0 -6 0Z M0 1C15 2 20 -6 28 -4Q15 1 0 1Z M4 3Q15 4 21 2Q17 6 4 3Z`,
  gold:
    dot(-19, -1, 1.85) +
    'M-31 0L-25 -.8L-24 0Z M-23 3Q-14 6 -10 1Q-14 5 -23 3Z M-15 -4L-9 -1L-13 -1Z M-6 1C7 0 9 -5 19 -5Q9 -1 -6 1Z',
};
const moth: Engraving = {
  wash: 'M-7 0C-3 -5 17 -5 51 0C17 5 -3 5 -7 0Z',
  ink: `M-8 0Q-5 -4 0 -2Q7 -5 17 -3Q27 -5 54 0Q27 5 17 3Q7 5 0 2Q-5 4 -8 0Z`,
  gold:
    dot(-5, -1.9, 1) +
    dot(-5, 1.9, 1) +
    repeat(
      10,
      (i) =>
        `M${5 + i * 4.2} ${-2.7 + i * 0.19}l${2.6 - i * 0.16} ${2.7 - i * 0.19}l${-2.6 + i * 0.16} ${2.7 - i * 0.19}l1 ${-2.7 + i * 0.19}Z`,
    ),
};
const hybrid: Engraving = {
  wash: 'M-16 0Q-8 -5 7 -3L39 0L7 3Q-8 5 -16 0Z',
  ink: 'M-25 0L-16 -2Q-9 -4 0 0Q-9 4 -16 2Z M-4 0Q20 -6 39 0Q20 6 -4 0Z',
  gold: dot(-11, 0, 1.9) + repeat(8, (i) => `M${i * 4} -2l3 2l-3 2l1 -2Z`),
};
export function drawing(top: Wing, bottom: Wing) {
  const upper = top === 'swift' ? flight : silk,
    lower = bottom === 'swift' ? flight : silk;
  const body = top === bottom ? (top === 'swift' ? swift : moth) : hybrid;
  const join = (layer: keyof Engraving) =>
    [upper[layer], move(lower[layer], [1, 0, 0, -1, 0, 0]), body[layer]].join(' ');
  return { wash: join('wash'), ink: join('ink'), gold: join('gold') };
}

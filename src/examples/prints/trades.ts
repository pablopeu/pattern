import { dot, repeat, type Block } from './blocks';

const temple =
  'M0 0L0 13L-5 19L2 20L1 27L-8 39Q-8 41 1 41L0 45L2 47L1 50Q-1 59 15 57L16 64L0 72L0 80';
const brow =
  'M4 27Q14 20 24 29L14 26L4 30Z M4 32L17 29L23 33L16 32Q10 38 4 32Z M7 37L20 35Q15 38 7 37Z M-5 39L6 37L4 40Z M1 45Q5 42 14 46L6 46Z M2 49L10 48L6 50Z';
const ear = 'M36 32C44 18 56 33 43 44Q55 26 36 32Z M39 37Q45 26 46 35Q41 34 43 39Q36 44 39 37Z';
const shade = repeat(8, (i) => `M${15 + 2 * i} ${54 - i}l7 -10l-4 9Z`);
const collar = 'M16 64L37 47L50 51L25 71Z M36 66L54 53L72 61L43 58Z';
const braid = repeat(7, (i) => `M${27 + 2 * i} ${64 - 1.6 * i}l1.7 -1.4l1.4 2l-1.6 1.4Z`);
export function soldier(): Block {
  return {
    top: 'M0 0Q22 -12 47 -6Q63 -2 80 0',
    left: temple,
    accent:
      'M1 11L2 1Q19 -9 48 -4L67 7L61 16L30 21L-3 19Z M7 70L39 50L51 56L24 71Z M41 66L60 58L78 69L71 76Z',
    light:
      'M2 21L32 22L36 29Q51 20 49 37L35 44L14 56L4 54L2 46L3 40L-6 39L2 28Z M5 6Q27 0 56 7L63 9L7 9Z ' +
      dot(31, 9, 8) +
      dot(55, 65, 3),
    ink:
      brow +
      ear +
      shade +
      collar +
      'M-3 18L10 11L54 14L29 21L9 19L4 22Z M26 21L60 15L68 3L76 7L68 27L71 40L59 50L54 44L47 48L52 34Q52 23 37 30L30 40Z M7 42Q18 38 28 48Q17 45 9 44L3 46Z M7 55Q24 56 35 45L16 61L16 57Z M55 48L78 56L75 63Z M3 71L17 64L22 71Z ' +
      dot(31, 9, 6.8) +
      repeat(6, (i) => `M${58 + i * 2.3} ${70 + i * 0.6}l2 -6l1 1Z`),
    cut:
      braid +
      'M31 3L32.5 7L37 7L33 10L35 14L31 11L27 14L29 10L25 7L30 7Z M0 17L19 13L10 16Z M53 22L65 18L59 22Z M57 25L66 21L59 25Z M53 42L62 32L60 38Z M52 65L55 63L58 65L55 67Z M43 55L61 56L52 57Z M4 32L9 31L7 33Z ' +
      dot(11, 31.5, 0.8) +
      dot(18, 69, 1.4),
  };
}
export function miner(): Block {
  return {
    top: 'M0 0C10 -2 20 -12 40 -10C63 -8 70 -3 80 0',
    left: temple,
    accent:
      'M1 11Q2 0 25 -6Q49 -15 68 4L76 16L0 18Z M4 71L35 54L44 50L70 62L75 74L52 66Z M4 36L30 31L16 44Z',
    light:
      'M2 22L36 21L40 27Q56 22 47 40L26 49L13 44L2 43L2 40L-6 39L3 29Z M9 9Q15 -3 34 -5Q21 1 21 10Z M34 -6Q60 -7 65 9Q46 4 34 -6Z ' +
      dot(13, 10, 10) +
      dot(61, 39, 10.6),
    ink:
      brow +
      ear +
      'M-3 18L5 13L70 10L75 18L32 19L25 27L7 23Z M24 21L48 20L69 24L68 31L49 31Q45 24 36 30L32 37L28 38Z M2 44Q11 40 21 45L32 36L38 43L18 59L4 55L7 52L12 48L2 47Z M16 62L42 42L49 52L31 53Z M5 70L42 53L26 66Z M41 63L52 54L71 61L54 59Z ' +
      dot(13, 10, 8.6) +
      dot(61, 39, 9.3) +
      repeat(5, (i) => `M${29 + i * 6} ${-5 + i}q8 4 6 11l-3 -1Z`),
    cut:
      dot(13, 10, 5.8) +
      dot(61, 39, 6.6) +
      dot(11, 32, 0.9) +
      'M3 32L8 31L6 33Z M9 8L11 5L16 6L11 10Z M55 40Q61 30 67 40Q60 35 55 40Z M56 43Q60 40 65 42L61 44Z M24 16L65 13L57 16Z M9 46L16 47L12 48Z M45 65L53 60L60 67L55 65L52 69Z ' +
      repeat(6, (i) => `M${13 + 3 * i} ${54 - i * 2}l4 -6l-2 6Z`) +
      repeat(5, (i) => `M${18 + i * 3} ${68 - i}l2 -2l2 4Z`),
  };
}

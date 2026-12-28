import { geometry, newProject, type Geometry, type Project } from '../app/model';
import { rotate, type Matrix } from '../geometry/matrix';

// Each horizontal seam turns through 180° at its midpoint. The tail is
// the next nose, translated one period and traversed in reverse.
const outline = `M0 -16
 C15 -18 16 -27 27 -27 C38 -27 43 -20 50 -16
 C57 -12 62 -5 73 -5 C84 -5 85 -14 100 -16
 C97 -10 88 -8 86 -2 C84 -1 84 0 86 1 C87 7 96 9 100 16
 C85 14 84 5 73 5 C62 5 57 12 50 16
 C43 20 38 27 27 27 C16 27 15 18 0 16
 C-4 9 -13 7 -14 1 C-16 0 -16 -1 -14 -2 C-12 -8 -3 -10 0 -16Z`;
function disc(x: number, y: number, r: number) {
  return `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
}
const ink = '#102128',
  paper = '#ffe9b6';
function carp(light: boolean): Geometry[] {
  const transform: Matrix = light ? [-1, 0, 0, 1, 50, 16] : [1, 0, 0, 1, -50, -16];
  const line = light ? ink : paper,
    ground = light ? '#f6d498' : '#103844',
    mid = light ? '#d7552e' : '#288085';
  function plate(
    name: string,
    pathData: string,
    fill: string,
    stroke = 'none',
    strokeWidth = 0.2,
  ): Geometry {
    return {
      ...geometry('compound', [], true),
      name: (light ? 'Ámbar' : 'Índigo') + ' · ' + name,
      transform,
      pathData,
      fill,
      stroke,
      strokeWidth,
    };
  }
  const fins = `M6 -16 C18 -19 20 -27 30 -26 C42 -24 46 -15 61 -9 C38 -14 25 -17 6 -16Z
 M-11 4 C6 17 14 16 24 6 C21 17 12 20 6 17 C0 13 -6 9 -11 4Z
 M22 25 C36 20 43 10 57 11 C45 17 37 29 22 25Z
 M61 2 C79 -2 82 -10 97 -15 C93 -10 86 -8 85 0 C86 6 92 8 98 15 C82 10 80 4 61 2Z
 M-10 -6 C-4 -14 10 -17 16 -12 C7 -14 7 -4 0 -3 C-5 -2 -6 -6 -10 -6Z`;
  const wing = 'M21 4 C31 2 34 7 49 6 C42 10 30 18 22 12 C20 10 20 7 21 4Z';
  let scales = '',
    rays = '',
    glints = '';
  for (let i = 0; i < 9; i++) {
    const x = 22 + i * 5,
      shrink = 1 - i * 0.066;
    for (let j = -2; j <= 2; j++) {
      const y = -4 + i * 0.55 + (j + (i % 2) * 0.5) * 5.1 * shrink;
      if (x === 22 || (y > 1.3 && x < 47) || (x > 50 && j === 2) || (x >= 57 && j > 0)) continue;
      const h = 2.65 * shrink;
      scales += `M${x} ${y - h}q${6 * shrink} ${h} 0 ${2 * h}q${4 * shrink} ${-h} 0 ${-2 * h}Z`;
      if (j < 0) glints += disc(x + 0.7, y, 0.47 * shrink);
    }
  }
  for (let i = 1; i < 17; i++) {
    const t = i / 17;
    rays += `M${11 + 40 * t} ${-16 + 4 * t * t} Q${14 + 31 * t} ${-17 - 6 * Math.sin(t * Math.PI) + 4 * t} ${15 + 35 * t} ${-19 - 8 * Math.sin(t * Math.PI) + 5 * t}`;
  }
  for (let i = -6; i <= 6; i++) {
    const a = Math.abs(i),
      s = Math.sign(i);
    rays += `M${65 + a * 2} ${1.6 + i * 0.57} Q${79 + a} ${1 + i * 1.32} ${84 + a * a * 0.31} ${s * a * 2.11}`;
  }
  for (let i = 0; i < 6; i++)
    rays += `M22 ${5 + i * 1.1} Q${30 - i} ${4 + i * 2.5} ${44 - i * 2} ${7 + i * 1.1}`;
  for (let i = 0; i < 9; i++) {
    const t = i / 8;
    rays += `M${28 + 17 * t} ${23 - 9 * t} q1.8 ${1.5 - 2 * t} ${4 + 2 * t} ${0.3 - 1.7 * t}`;
  }
  const cheek = `M-14 -1 C-10 -3 -8 2 1 -1 C-5 3 -8 -1 -14 0Z
 M-12 2 C-7 0 -6 5 6 1 C-1 6 -8 2 -12 2Z
 M6 -14 C21 -16 24 -4 17 6 C14 10 7 13 1 11 C15 10 18 2 18 -4 C18 -10 14 -13 6 -14Z
 M20 -11 C27 -3 21 5 18 9 C23 -1 22 -4 20 -11Z
 M7 -10 C13 -10 16 -5 14 0 C13 -6 11 -8 7 -10Z
 M12 2 C11 6 7 8 2 8 C7 7 10 4 12 2Z
 M-6 -8 Q-4 -11 0 -12 Q-4 -10 -6 -8Z M24 17 Q33 16 41 12 Q31 18 24 17Z M47 5 Q56 5 64 3 Q57 6 47 5Z`;
  return [
    plate('Silueta', outline, ground, ink, 0.65),
    plate('Aletas y máscara', fins + ' ' + wing, mid),
    plate(
      'Escamas y opérculo',
      scales +
        cheek +
        disc(-6, -5.3, 0.65) +
        disc(7, 1, 0.48) +
        disc(8.5, -0.4, 0.37) +
        disc(9.4, -2.2, 0.26) +
        disc(2, -7.8, 4.9),
      line,
    ),
    plate(
      'Radios',
      rays + ' ' + wing + ' M-5 8 Q7 18 16 10 M0 13 Q8 18 15 13 M9 -15 Q24 -17 46 -12',
      'none',
      line,
      0.35,
    ),
    plate(
      'Pupila y reflejos',
      disc(2, -7.8, 3.9) + disc(1, -8.8, 1.1) + (light ? disc(2, -7.8, 3.1) : glints),
      light ? paper : ink,
      ink,
      0.3,
    ),
  ];
}
export function countercurrent(): Project {
  const p = newProject(),
    pattern = p.patterns[0];
  p.metadata.name = pattern.name = 'Contracorriente';
  p.metadata.example = {
    id: 'gallery-countercurrent',
    category: 'Estampas',
    description: 'Carpas de índigo y ámbar. El hocico de cada pez recorta la cola del siguiente.',
    construction: 'Dos carpas enfrentadas sobre una red de 100 × 64 mm.',
    validity: 'EXACT',
    artwork: 'original',
    author: 'Pattern Studio',
    references: [],
  };
  pattern.sourceGeometry = [...carp(false), ...carp(true)];
  pattern.symmetryMode = 'own';
  pattern.symmetry = {
    ...pattern.symmetry,
    family: 'wallpaper',
    group: 'p1',
    width: 100,
    height: 64,
    angle: 90,
    orientation: -23,
  };
  pattern.placementTransform = rotate(-23);
  p.preferences = {
    ...p.preferences,
    grid: false,
    guides: false,
    structureVisible: false,
    snap: false,
    split: false,
    background: ink,
  };
  return p;
}

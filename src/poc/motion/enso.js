// Geometria das partes soltas da ilustração enso-sakura (imagem de 800x787).
//
// A árvore é um raster único. Em vez de editar o asset, a POC recorta cópias
// dele nos retângulos dos pássaros e de quatro pétalas soltas e faz um furo
// do mesmo tamanho na imagem base. As caixas foram medidas pelos pixels e não
// encostam em galho, anel ou outra pétala (ver DIRECAO.md).

const W = 800;
const H = 787;

const box = (x0, y0, x1, y1) => ({
  left: (x0 / W) * 100,
  top: (y0 / H) * 100,
  width: ((x1 - x0) / W) * 100,
  height: ((y1 - y0) / H) * 100,
});

export const BIRDS = [box(166, 650, 226, 696), box(236, 636, 296, 681), box(256, 698, 312, 750)];

export const PETALS = [
  box(295, 426, 318, 451),
  box(193, 554, 220, 584),
  box(206, 605, 230, 630),
  box(320, 744, 347, 768),
];

// Centro do anel, de onde o pincel do ensō gira na entrada.
export const RING = { x: 63.71, y: 56.6 };

// Estilo da janela recortada e da imagem dentro dela, ambos em % da cena.
export function pieceStyle(b) {
  return {
    window: {
      left: `${b.left}%`,
      top: `${b.top}%`,
      width: `${b.width}%`,
      height: `${b.height}%`,
    },
    image: {
      width: `${(100 / b.width) * 100}%`,
      height: `${(100 / b.height) * 100}%`,
      left: `${(-b.left / b.width) * 100}%`,
      top: `${(-b.top / b.height) * 100}%`,
    },
  };
}

// Máscara da imagem base: a imagem inteira menos os retângulos das peças.
// mask-position em % segue a regra do background (offset / (100 - tamanho)).
export function holeMask(boxes) {
  const layers = ['linear-gradient(#000 0 0)', ...boxes.map(() => 'linear-gradient(#000 0 0)')];
  const sizes = ['100% 100%', ...boxes.map((b) => `${b.width}% ${b.height}%`)];
  const positions = [
    '0 0',
    ...boxes.map(
      (b) => `${(b.left / (100 - b.width)) * 100}% ${(b.top / (100 - b.height)) * 100}%`,
    ),
  ];
  const image = layers.join(', ');
  return {
    WebkitMaskImage: image,
    maskImage: image,
    WebkitMaskSize: sizes.join(', '),
    maskSize: sizes.join(', '),
    WebkitMaskPosition: positions.join(', '),
    maskPosition: positions.join(', '),
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskComposite: 'xor',
    maskComposite: 'exclude',
  };
}

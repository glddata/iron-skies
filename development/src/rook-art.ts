import * as T from 'three';
import { loft, plate, piece } from './geometry';

// Ivory fork, red flight surfaces, three black tally marks on each wing.
export function rookFighter() {
  const jet = new T.Group(),
    shell = new T.Group();
  const coat = (color: number) =>
    new T.MeshStandardMaterial({
      color,
      roughness: 0.38,
      metalness: 0.42,
      flatShading: true,
      side: T.DoubleSide,
    });
  const red = coat(0xc80d29),
    ivory = coat(0xffe5ba),
    black = coat(0x19172b);
  const lamps = new T.MeshBasicMaterial({ color: 0xff3821 });
  piece(
    jet,
    loft([
      { z: -4, w: 0.48, h: 0.5 },
      { z: -1, w: 1.55, h: 1.3 },
      { z: 1, w: 1.2, h: 0.97 },
      { z: 5, w: 0.05, h: 0.07 },
    ]),
    black,
  );
  piece(jet, new T.OctahedronGeometry(1), lamps, 0, 0.66, 1).scale.set(0.62, 0.62, 1.65);
  for (const s of [-1, 1]) {
    plate(
      jet,
      [
        [0, 1],
        [s * 3.8, -1],
        [s * 5.6, 2],
        [s * 4.1, -3.75],
        [s * 1, -2.7],
      ],
      red,
      0,
      0.42,
    );
    plate(
      jet,
      [
        [s * 3, -2],
        [s * 5.6, 2],
        [s * 4.1, -3.8],
      ],
      ivory,
      0.28,
    );
    plate(
      jet,
      [
        [s * 0.35, 1],
        [s * 1.7, -1],
        [s * 0.85, -3.9],
      ],
      ivory,
      0.76,
      0.24,
    ).rotation.z = s * 0.08;
    for (let i = 0; i < 3; i++) {
      piece(
        jet,
        new T.BoxGeometry(0.19, 0.48, 1.1),
        black,
        s * (2 + i * 0.44),
        0.07,
        -2.38,
      ).rotation.y = s * 0.37;
    }
    piece(jet, new T.CylinderGeometry(0.46, 0.27, 3, 8), black, s * 2.2, 0.04, 0).rotation.x =
      Math.PI / 2;
    piece(jet, new T.OctahedronGeometry(0.48), lamps, s * 2.2, 0.04, 1.6).scale.z = 2;
    plate(
      shell,
      [
        [s * 1, 1],
        [s * 2.5, 3],
        [s * 3, -2],
        [s * 1, -3.3],
      ],
      red,
      0.45,
      0.35,
    );
    plate(
      shell,
      [
        [s * 1, 1],
        [s * 2.5, 3],
        [s * 2.7, 1.4],
      ],
      ivory,
      0.86,
    );
    piece(shell, new T.BoxGeometry(0.27, 2, 1.55), ivory, s * 2.56, 1, -1.4).rotation.z = -s * 0.54;
  }
  jet.add(shell);
  return { jet, shell, lamps };
}

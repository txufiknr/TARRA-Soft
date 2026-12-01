import * as THREE from "three";

const SOURCE_CENTER_X = 516;
const SOURCE_CENTER_Y = 411;
const SOURCE_SCALE = 0.01;

function point(x: number, y: number): [number, number] {
  return [
    (x - SOURCE_CENTER_X) * SOURCE_SCALE,
    (SOURCE_CENTER_Y - y) * SOURCE_SCALE,
  ];
}

function move(shape: THREE.Shape, x: number, y: number): void {
  const [px, py] = point(x, y);
  shape.moveTo(px, py);
}

function line(shape: THREE.Shape, x: number, y: number): void {
  const [px, py] = point(x, y);
  shape.lineTo(px, py);
}

function curve(
  shape: THREE.Shape,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  x: number,
  y: number,
): void {
  const [p1x, p1y] = point(x1, y1);
  const [p2x, p2y] = point(x2, y2);
  const [px, py] = point(x, y);
  shape.bezierCurveTo(p1x, p1y, p2x, p2y, px, py);
}

function createTopBand(): THREE.Shape {
  const shape = new THREE.Shape();
  move(shape, 231, 335);
  line(shape, 278, 253);
  curve(shape, 292, 231, 314, 219, 342, 219);
  line(shape, 802, 219);
  line(shape, 755, 295);
  curve(shape, 741, 322, 722, 335, 692, 335);
  line(shape, 231, 335);
  shape.closePath();
  return shape;
}

function createBackFold(): THREE.Shape {
  const shape = new THREE.Shape();
  move(shape, 381, 603);
  line(shape, 381, 433);
  curve(shape, 381, 377, 418, 335, 477, 335);
  line(shape, 644, 335);
  curve(shape, 590, 355, 540, 379, 496, 410);
  curve(shape, 420, 463, 386, 527, 381, 603);
  shape.closePath();
  return shape;
}

function createFrontFold(): THREE.Shape {
  const shape = new THREE.Shape();
  move(shape, 381, 603);
  curve(shape, 384, 551, 403, 506, 430, 468);
  curve(shape, 470, 416, 532, 379, 644, 335);
  curve(shape, 610, 335, 589, 351, 581, 386);
  line(shape, 553, 516);
  curve(shape, 546, 543, 529, 559, 502, 568);
  line(shape, 381, 603);
  shape.closePath();
  return shape;
}

const extrudeSettings: THREE.ExtrudeGeometryOptions = {
  depth: 0.075,
  bevelEnabled: true,
  bevelSegments: 3,
  steps: 1,
  bevelSize: 0.018,
  bevelThickness: 0.018,
  curveSegments: 20,
};

export type TarraRibbonPart = "top" | "backFold" | "frontFold";

export function createTarraRibbonGeometries(): Record<TarraRibbonPart, THREE.ExtrudeGeometry> {
  return {
    top: new THREE.ExtrudeGeometry(createTopBand(), extrudeSettings),
    backFold: new THREE.ExtrudeGeometry(createBackFold(), extrudeSettings),
    frontFold: new THREE.ExtrudeGeometry(createFrontFold(), extrudeSettings),
  };
}

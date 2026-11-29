import React from "react";

export type Vec3 = [number, number, number];

const ORIGIN: Vec3 = [0, 0, 0];

/** Flat-shaded, lit, shadowless material used by every low-poly prop. */
export const Flat: React.FC<{color: string}> = ({color}) => (
  <meshLambertMaterial color={color} flatShading />
);

export const Block: React.FC<{
  size: Vec3;
  color: string;
  position?: Vec3;
  rotation?: Vec3;
}> = ({size, color, position = ORIGIN, rotation = ORIGIN}) => (
  <mesh position={position} rotation={rotation}>
    <boxGeometry args={size} />
    <Flat color={color} />
  </mesh>
);

/** Low-poly cylinder (axis along y). Pass radiusBottom for a cone-like taper. */
export const Cyl: React.FC<{
  radius: number;
  height: number;
  color: string;
  radiusBottom?: number;
  segments?: number;
  position?: Vec3;
  rotation?: Vec3;
}> = ({radius, height, color, radiusBottom, segments = 8, position = ORIGIN, rotation = ORIGIN}) => (
  <mesh position={position} rotation={rotation}>
    <cylinderGeometry args={[radius, radiusBottom ?? radius, height, segments]} />
    <Flat color={color} />
  </mesh>
);
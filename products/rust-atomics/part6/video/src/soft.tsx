// Rapier soft bodies and voxels, baked once per tab (S2-2 tearing sail, S2-3 voxel post, S3-1 frames that keep the bend, S5-4 cut listing).
import React, {useLayoutEffect, useMemo} from 'react';
import R from '@dimforge/rapier3d-compat';
import {THREE, once} from './lib3d';

export {R};
export const SUB = 4;
export type SoftF = {v: Float32Array; i: Uint32Array}[];
export const softFrame = (w: R.World): SoftF => { const o: SoftF = []; w.forEachSoftBody((s) => { o.push({v: s.particlePositions().slice(), i: s.boundary().slice()}); }); return o; };
export const world0 = async (g = 0) => { await R.init(); const w = new R.World({x: 0, y: g, z: 0}); w.timestep = 1 / 30 / SUB; return w; };

/** A soft body's surface. keep(x, y) drops triangles whose corners fall outside a shape (the kite's diamond). */
export const SoftMesh: React.FC<{v: Float32Array; i: Uint32Array; c: string; keep?: (x: number, y: number) => boolean; rough?: number; map?: THREE.Texture | null; uv?: Float32Array; emissive?: string}> =
  ({v, i, c, keep, rough = 0.75, map, uv, emissive}) => {
    const g = useMemo(() => new THREE.BufferGeometry(), []);
    useLayoutEffect(() => {
      let idx = i;
      if (keep) { const out: number[] = []; for (let t = 0; t < i.length; t += 3) { let ok = true; for (let k = 0; k < 3; k++) { const q = i[t + k] * 3; if (!keep(v[q], v[q + 1])) { ok = false; break; } } if (ok) out.push(i[t], i[t + 1], i[t + 2]); } idx = new Uint32Array(out); }
      g.setAttribute('position', new THREE.BufferAttribute(v, 3)); g.setIndex(new THREE.BufferAttribute(idx, 1));
      if (uv) g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
      g.computeVertexNormals();
    }, [v, i, uv]);
    return <mesh geometry={g} castShadow receiveShadow frustumCulled={false}><meshStandardMaterial color={c} side={THREE.DoubleSide} roughness={rough} map={map ?? null} emissive={emissive ?? '#000000'} emissiveIntensity={emissive ? 0.15 : 0} /></mesh>;
  };

// ------------------------------------------------------------------ S2-2 the sail under strain
export const SAIL = {n: 21, s: 4};
export type TearBake = {frames: SoftF[]; z: number[]; tearAt: number; zTear: number};
/** A diamond sail pinned along its edge, pushed harder every frame until it tears; force stops once it tears. */
export const bakeTear = () => once('tear', async (): Promise<TearBake> => {
  const {n, s} = SAIL, d = s / (n - 1);
  const w = await world0(); w.timestep = 1 / 120;
  const desc = R.SoftBodyDesc.cloth({x: -s / 2, y: -s / 2, z: 0}, {x: d, y: 0, z: 0}, {x: 0, y: d, z: 0}, n, n);
  const P = desc.particlePositions(), pin: number[] = [];
  for (let i = 0; i < P.length / 3; i++) { const x = P[i * 3], y = P[i * 3 + 1]; if (Math.abs(Math.abs(x) + Math.abs(y) - s / 2) < d * 0.6 || Math.abs(x) + Math.abs(y) > s / 2) pin.push(i); }
  desc.setPinnedParticles(pin);
  const sb = w.createSoftBody(desc); const m = sb.material(); m.tearStrain = 0.15; sb.setMaterial(m);
  const frames: SoftF[] = [], z: number[] = []; let tearAt = -1;
  for (let f = 0; f < 200; f++) {
    frames.push(softFrame(w));
    let np = 0, zc = 0; w.forEachSoftBody(q => { np += q.numParticles(); const v = q.particlePositions(); for (let i = 0; i < v.length; i += 3) if (Math.abs(v[i]) + Math.abs(v[i + 1]) < 0.4) zc = Math.max(zc, -v[i + 2]); });
    z.push(zc);
    if (np > n * n && tearAt < 0) tearAt = f;
    if (tearAt < 0) { const F = f * f * 0.02; w.forEachSoftBody(q => { for (let i = 0; i < q.numParticles(); i++) { const p = q.particlePosition(i); if (Math.abs(p.x) + Math.abs(p.y) < s * 0.35 && !q.isParticlePinned(i)) q.addParticleForce(i, {x: 0, y: 0, z: -F}, true); } }); }
    for (let k = 0; k < 4; k++) w.step();
    w.forEachSoftBody(q => q.resetForces(false));
  }
  const zTear = z[Math.max(0, tearAt - 1)];
  w.free();
  return {frames, z, tearAt, zTear};
});

// ------------------------------------------------------------------ S3-1 frames that keep the bend
export type DentBake = {plastic: Float32Array[]; elastic: Float32Array[]; ball: number[]; i: Uint32Array};
/** Two cross-spars, pinned at both ends, pressed by a thumb: one plastic (keeps the bend), one elastic (springs back). presses: frame windows. */
export const bakeDent = (key: string, presses: [number, number?][], total: number, plasticFrom: number[]) => once('dent' + key, async (): Promise<DentBake> => {
  const w = await world0();
  const mk = (x0: number) => {
    const desc = R.SoftBodyDesc.cuboid({x: x0, y: 1, z: 0}, {x: 2, y: 0.07, z: 0.07}, 31, 3, 3).setCellModel(1).setSolver(1).setLinearDamping(3);
    const P = desc.particlePositions(), pin: number[] = []; for (let i = 0; i < P.length / 3; i++) if (Math.abs(P[i * 3] - x0) > 1.9) pin.push(i);
    desc.setPinnedParticles(pin); return w.createSoftBody(desc);
  };
  const A = mk(-2.6), B = mk(2.6);
  const setM = (sb: R.SoftBody, plastic: boolean) => { const m = sb.material(); m.youngModulus = 3e6; m.poissonRatio = 0.3; m.elasticDampingRatio = 2.5; if (plastic) { m.plasticYield = 0.01; m.plasticCreep = 60; m.plasticMax = 3; } else m.plasticYield = 0; sb.setMaterial(m); };
  setM(A, true); setM(B, false);
  const balls = [-2.6, 2.6].map(x => w.createRigidBody(R.RigidBodyDesc.kinematicPositionBased().setTranslation(x, 1.5, 0)));
  balls.forEach(b => w.createCollider(R.ColliderDesc.ball(0.2), b));
  const plastic: Float32Array[] = [], elastic: Float32Array[] = [], ball: number[] = [];
  let bPlastic = false;
  for (let f = 0; f < total; f++) {
    if (!bPlastic && plasticFrom.some(p => f >= p)) { setM(B, true); bPlastic = true; }
    let t = 0; for (const [a] of presses) { const g = f - a; if (g >= 0 && g < 70) t = g < 30 ? g / 30 : g < 50 ? 1 : 1 - (g - 50) / 20; }
    const y = 1.5 - t * 0.6;
    balls.forEach(b => b.setNextKinematicTranslation({x: b.translation().x, y, z: 0}));
    for (let k = 0; k < SUB; k++) w.step();
    plastic.push(A.particlePositions().slice()); elastic.push(B.particlePositions().slice()); ball.push(y);
  }
  const i = A.boundary().slice();
  w.free();
  return {plastic, elastic, ball, i};
});

// ------------------------------------------------------------------ S5-4 the listing cut in two
export const CLOTH = {nx: 24, ny: 20, d: 0.15, y0: 4};
export type CutBake = {frames: {v: Float32Array; i: Uint32Array; uv: Float32Array; lower: boolean}[][]};
/** A cloth pinned along its top edge, cut across the middle at `cutAt`; the fallen piece is re-pinned beside the first. */
export const bakeCut = (key: string, cutAt: number, total: number) => once('cut' + key, async (): Promise<CutBake> => {
  const {nx, ny, d, y0} = CLOTH, x0 = -(nx - 1) * d / 2;
  const w = await world0(-9.81); w.timestep = 1 / 120;
  const desc = R.SoftBodyDesc.cloth({x: x0, y: y0, z: 0}, {x: d, y: 0, z: 0}, {x: 0, y: -d, z: 0}, nx, ny);
  const P = desc.particlePositions(), top: number[] = []; for (let i = 0; i < P.length / 3; i++) if (P[i * 3 + 1] > y0 - 0.01) top.push(i);
  desc.setPinnedParticles(top); w.createSoftBody(desc);
  let mnx = 9, mxx = -9, mny = 9, mxy = -9;
  w.forEachSoftBody(q => { for (let i = 0; i < q.numParticles(); i++) { const r = q.particleRestPosition(i); mnx = Math.min(mnx, r.x); mxx = Math.max(mxx, r.x); mny = Math.min(mny, r.y); mxy = Math.max(mxy, r.y); } });
  const lowerTop = new Map<any, {i: number; p: {x: number; y: number; z: number}}[]>(); const lowerF0 = new Map<any, number>();
  const uvs = new Map<number, Float32Array>();
  const frames: CutBake['frames'] = [];
  for (let f = 0; f < total; f++) {
    if (f === cutAt) { const all: R.SoftBody[] = []; w.forEachSoftBody(q => { all.push(q); }); const yc = y0 - (ny - 1) * d * 0.5; for (const q of all) (w.cutSoftBody(q, [{x: -9, y: yc, z: -5}, {x: 9, y: yc, z: -5}, {x: 0, y: yc, z: 9}]) as any)?.free?.(); }
    if (f >= cutAt + 12) w.forEachSoftBody(q => {
      let lower = lowerTop.has(q.handle);
      if (!lower) { lower = true; for (let i = 0; i < q.numParticles(); i++) if (q.isParticlePinned(i)) { lower = false; break; } }
      if (!lower) return;
      if (!lowerTop.has(q.handle)) { let ry = -99; for (let i = 0; i < q.numParticles(); i++) ry = Math.max(ry, q.particleRestPosition(i).y); const t: {i: number; p: any}[] = []; for (let i = 0; i < q.numParticles(); i++) if (q.particleRestPosition(i).y > ry - 0.02) { t.push({i, p: q.particlePosition(i)}); q.setParticlePinned(i, true); } lowerTop.set(q.handle, t); lowerF0.set(q.handle, f); }
      const t = Math.min(1, (f - lowerF0.get(q.handle)!) / 40), e = t * t * (3 - 2 * t);
      for (const {i, p} of lowerTop.get(q.handle)!) { const r = q.particleRestPosition(i); q.setParticlePosition(i, {x: p.x + (r.x + 4 - p.x) * e, y: p.y + (y0 - p.y) * e, z: p.z * (1 - e)}); }
    });
    const fr: CutBake['frames'][number] = [];
    w.forEachSoftBody(q => {
      const n = q.numParticles(); let uv = uvs.get(q.handle);
      if (!uv || uv.length !== n * 2) { uv = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const r = q.particleRestPosition(i); uv[i * 2] = (r.x - mnx) / (mxx - mnx); uv[i * 2 + 1] = (r.y - mny) / (mxy - mny); } uvs.set(q.handle, uv); }
      fr.push({v: q.particlePositions().slice(), i: q.boundary().slice(), uv, lower: lowerTop.has(q.handle)});
    });
    frames.push(fr);
    for (let k = 0; k < SUB; k++) w.step();
  }
  w.free();
  return {frames};
});

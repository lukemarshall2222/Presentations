#!/bin/sh
# Rewrites src/scenes/index.ts to import every scene file present (a.tsx, b.tsx, ...).
cd "$(dirname "$0")/../src/scenes"
F=$(ls [a-z].tsx | sed 's/\.tsx//' | tr '\n' ' ')
{
echo "import React from 'react';"
echo "import {C} from '../kit';"
for f in $F; do echo "import * as $f from './$f';"; done
echo "const mods: Record<string, any>[] = [$(echo $F | sed 's/ /, /g')];"
echo "const pick = (m: Record<string, any>) => Object.fromEntries(Object.entries(m).filter(([k]) => /^S\d{4}\$/.test(k)));"
echo "const wrap = (Comp: React.FC): React.FC => () => React.createElement('div', {style: {position: 'absolute', inset: 0, color: C.text}}, React.createElement(Comp));"
echo "const all = Object.assign({}, ...mods.map(pick)) as Record<string, React.FC>;"
echo "export const SCENE_MAP: Record<string, React.FC> = Object.fromEntries(Object.entries(all).map(([k, v]) => [k, wrap(v)]));"
} > index.ts

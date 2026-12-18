#!/bin/sh
# Type check without installing anything: the project's own tsc.
cd "$(dirname "$0")/.." && node_modules/.bin/tsc --noEmit --jsx react-jsx --module esnext --moduleResolution bundler --target es2022 --skipLibCheck --strict --allowJs false --resolveJsonModule --noImplicitAny false src/index.ts

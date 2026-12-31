import next from 'eslint-config-next/core-web-vitals'
import typescript from 'eslint-config-next/typescript'

const config = [
  { ignores: ['.next/**', 'out/**', 'next-env.d.ts'] },
  ...next,
  ...typescript,
  {
    // React Three Fiber animates by mutating objects inside useFrame, outside React's render.
    files: ['src/components/three/**'],
    rules: { 'react-hooks/immutability': 'off', 'react-hooks/refs': 'off' },
  },
]

export default config

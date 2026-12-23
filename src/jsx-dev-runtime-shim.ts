import { jsx, Fragment } from 'react/jsx-runtime'

// The supplied App.tsx was precompiled with react/jsx-dev-runtime.
// In production, route its jsxDEV calls through the stable production jsx runtime.
export function jsxDEV(type: any, props: any, key?: any) {
  return jsx(type, props, key)
}

export { Fragment }

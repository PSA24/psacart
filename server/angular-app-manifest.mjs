
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'https://PSA24.github.io/psacart/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/psacart"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 590, hash: 'c1963c6b07d5e07e943303383b125a161c77673646d902b49bbc2285d8644c50', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 1108, hash: 'ce6fd32858521b88f177bc6676ea5609aa436495ec3d9213f7c995c92b32d6f7', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 3779, hash: 'e04754b0c167b884514e4a79649764ccf118eef96fb504ed6e113cbedec69039', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};

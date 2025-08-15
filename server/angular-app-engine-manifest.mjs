
export default {
  basePath: 'https://PSA24.github.io/psacart',
  supportedLocales: {
  "en-US": ""
},
  entryPoints: {
    '': () => import('./main.server.mjs')
  },
};

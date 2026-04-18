const path = require('path');
const nodeExternals = require('webpack-node-externals');

module.exports = (options, webpack) => {
  return {
    ...options,
    externals: [
      nodeExternals({
        allowlist: ['@skillyx/shared']
      })
    ],
    resolve: {
      ...options.resolve,
      alias: {
        ...options.resolve?.alias,
        '@skillyx/shared': path.resolve(__dirname, 'libs/shared/src'),
      },
    },
  };
};
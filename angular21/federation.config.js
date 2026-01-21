const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'angular-host',
  
  remotes: {
    'elementApp': 'http://localhost:4201/remoteEntry.json'
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    'react': { singleton: true, strictVersion: true, requiredVersion: '^18.0.0' },
    'react-dom': { singleton: true, strictVersion: true, requiredVersion: '^18.0.0' }
  },

  skip: [
    'zone.js'
  ]
});
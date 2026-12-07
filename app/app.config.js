const googleMapsApiKey = process.env.GOOGLE_MAPS_API_KEY;

module.exports = ({ config }) => ({
  ...config,
  extra: {
    ...config.extra,
    googleMapsEnabled: Boolean(googleMapsApiKey),
  },
  android: {
    ...config.android,
    ...(googleMapsApiKey
      ? {
          config: {
            ...(config.android?.config || {}),
            googleMaps: { apiKey: googleMapsApiKey },
          },
        }
      : {}),
  },
});

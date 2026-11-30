module.exports = {
  port: process.env.PORT || 3000,
  jwtSecret: 'secret123',
  db: { user: 'admin', password: 'P@ssw0rd!2024' },
  aws: {
    accessKeyId: 'AKIAIOSFODNN7EXAMPLE',
    secretAccessKey: 'wJalrXUtnFEMI/K7MDENG/bPxRfiCYEXAMPLEKEY'
  },
  stripeKey: 'sk_live_FAKEFAKEFAKEFAKEFAKE1234'
};

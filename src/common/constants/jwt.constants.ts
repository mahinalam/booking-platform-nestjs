export const JWT_CONSTANTS = {
  secret: 'default_secret',
  expiresIn: process.env.JWT_EXPIRES_IN || 3600,
};

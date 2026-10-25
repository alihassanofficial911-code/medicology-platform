export async function register() {
  if (process.env.NODE_ENV === 'production') {
    const disallowed = [
      'admin123',
      'admin',
      'password',
      '123456',
      'MedAdmin@2026Secure',
      'MedAdmin2026',
      'admin@123',
      '12345678',
    ];
    const adminPass = process.env.INITIAL_ADMIN_PASSWORD;
    if (adminPass && disallowed.includes(adminPass)) {
      console.error('CRITICAL: Server boot aborted due to default/insecure INITIAL_ADMIN_PASSWORD.');
      throw new Error(`[FATAL SECURITY ERROR] Refusing to start in production with default/known password: ${adminPass}`);
    }
  }
}

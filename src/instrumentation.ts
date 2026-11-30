import crypto from 'crypto';

export async function register() {
  if (process.env.NODE_ENV === 'production') {
    // Cryptographic hashes of common / default passwords
    const disallowedHashes = new Set([
      '240be518fabd2724ddb6f04eeb1da5967448d7e831c08c8fa822809f74c720a9', // weak #1
      '8c6976e5b5410415bde908bd4dee15dfb167a9c873fc4bb8a81f6f2ab448a918', // weak #2
      '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8', // weak #3
      '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', // weak #4
      'bb6187e4c07d91f9b8c5d8b97d1ed7bc78a5bcea668fabf9e3f634dc12246c58', // weak #5
      '3a679b8131d9c832276f0704bf6fb600cd52cf0a90e65e31c1e732d5316d0bb4', // weak #6
    ]);

    const adminPass = process.env.INITIAL_ADMIN_PASSWORD;
    if (adminPass) {
      const passHash = crypto.createHash('sha256').update(adminPass).digest('hex');
      if (disallowedHashes.has(passHash)) {
        console.error('CRITICAL: Server boot aborted due to default/insecure INITIAL_ADMIN_PASSWORD.');
        throw new Error('[FATAL SECURITY ERROR] Refusing to start in production with default/known password.');
      }
    }
  }
}

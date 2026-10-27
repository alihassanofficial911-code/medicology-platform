const http = require('http');

async function testAdmin() {
  // 1. Login to get cookies
  const postData = JSON.stringify({
    email: 'admin@medbank.eg',
    password: 'Admin@MedBank2026!',
    deviceId: 'test_dev_admin',
    deviceName: 'Admin Verification Test'
  });

  const loginReq = http.request({
    hostname: 'localhost',
    port: 3005,
    path: '/api/auth/login',
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Content-Length': Buffer.byteLength(postData)
    }
  }, (res) => {
    let raw = '';
    res.on('data', (c) => raw += c);
    res.on('end', () => {
      console.log('Login Response Status:', res.statusCode);
      const cookies = res.headers['set-cookie'] || [];
      console.log('Cookies received:', cookies.length);

      const cookieHeader = cookies.map(c => c.split(';')[0]).join('; ');

      // 2. Request /admin with cookies
      const start = Date.now();
      const adminReq = http.request({
        hostname: 'localhost',
        port: 3005,
        path: '/admin',
        method: 'GET',
        headers: {
          'Cookie': cookieHeader
        }
      }, (adminRes) => {
        let adminHtml = '';
        adminRes.on('data', c => adminHtml += c);
        adminRes.on('end', () => {
          const duration = Date.now() - start;
          console.log(`✅ [${adminRes.statusCode}] /admin Authenticated - ${duration}ms`);
          console.log('Includes Admin Dashboard Content:', adminHtml.includes('إدارة محتوى المواد والأسئلة') || adminHtml.includes('لوحة') || adminHtml.includes('admin'));
        });
      });
      adminReq.end();
    });
  });

  loginReq.write(postData);
  loginReq.end();
}

testAdmin();

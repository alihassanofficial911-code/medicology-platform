const http = require('http');

const endpoints = [
  { name: 'Homepage (/)', path: '/' },
  { name: 'Subjects (/subjects)', path: '/subjects' },
  { name: 'Quiz Setup (/quiz?subject=anatomy&mode=exam)', path: '/quiz?subject=anatomy&mode=exam' },
  { name: 'Video Page (/videos/vid_anat_02)', path: '/videos/vid_anat_02' },
  { name: 'Quiz Questions API (/api/quiz/questions?subjectId=anatomy&count=20)', path: '/api/quiz/questions?subjectId=anatomy&count=20' },
  { name: 'Admin Route (/admin) [Public check: expect 200 or 403, not 500/502]', path: '/admin' }
];

async function checkEndpoint(ep) {
  const start = Date.now();
  return new Promise((resolve) => {
    const req = http.get(`http://localhost:3005${ep.path}`, (res) => {
      let data = '';
      res.on('data', (chunk) => { data += chunk; });
      res.on('end', () => {
        const duration = Date.now() - start;
        resolve({
          name: ep.name,
          status: res.statusCode,
          duration,
          success: res.statusCode >= 200 && res.statusCode < 500,
          preview: data.slice(0, 100).replace(/\s+/g, ' ')
        });
      });
    });

    req.on('error', (err) => {
      resolve({
        name: ep.name,
        status: 'ERROR',
        error: err.message,
        duration: Date.now() - start,
        success: false
      });
    });

    req.setTimeout(8000, () => {
      req.destroy();
      resolve({
        name: ep.name,
        status: 'TIMEOUT',
        duration: 8000,
        success: false
      });
    });
  });
}

async function run() {
  console.log('Testing live endpoints on http://localhost:3005...');
  for (const ep of endpoints) {
    const res = await checkEndpoint(ep);
    const statusIcon = res.status === 200 ? '✅' : res.status === 403 ? '🔒' : res.success ? '✓' : '❌';
    console.log(`${statusIcon} [${res.status}] ${res.name} - ${res.duration}ms`);
  }
}

run();

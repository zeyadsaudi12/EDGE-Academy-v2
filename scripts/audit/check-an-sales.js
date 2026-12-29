const fs = require('fs');
const h = fs.readFileSync('public/pages/teachers/teacher-dashboard.html', 'utf8');
const lines = h.split('\n');

const anStart = lines.findIndex(l => l.includes('function renderComprehensiveAnalytics'));
if (anStart !== -1) {
  lines.slice(anStart + 60, anStart + 130).forEach((l, i) => {
    console.log(`Line ${anStart + 60 + i + 1}: ${l}`);
  });
}


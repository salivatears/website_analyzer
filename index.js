// File: index.js

import { exec } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const url = process.argv[2];

if (!url) {
  console.error('❌ Please provide a website URL.\nUsage: node index.js https://example.com');
  process.exit(1);
}

const outputPath = path.join(__dirname, 'report.json');

console.log(`🚀 Running Lighthouse audit for: ${url}\n`);

const lighthouseCmd = `npx lighthouse ${url} \
  --output=json \
  --output-path=${outputPath} \
  --quiet \
  --chrome-flags="--headless"`;

exec(lighthouseCmd, (error, stdout, stderr) => {
  if (error) {
    console.error(`❌ Error running Lighthouse: ${stderr}`);
    process.exit(1);
  }

  const rawData = fs.readFileSync(outputPath, 'utf-8');
  const report = JSON.parse(rawData);

  const summary = {
    url: report.finalUrl,
    performance: report.categories.performance.score * 100,
    accessibility: report.categories.accessibility.score * 100,
    seo: report.categories.seo.score * 100,
    bestPractices: report.categories['best-practices'].score * 100,
  };

  console.log('✅ Audit Complete! Summary:\n');
  console.table(summary);

  const summaryPath = path.join(__dirname, 'summary.json');
  fs.writeFileSync(summaryPath, JSON.stringify(summary, null, 2));

  console.log(`📄 Summary saved to: ${summaryPath}`);
});

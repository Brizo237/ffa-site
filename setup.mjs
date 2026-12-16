// Builds the app from a flat set of files. Folder structure is recreated here, so uploads cannot break it.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const app = path.join(root, 'app');
const SKIP = new Set(['node_modules', 'app', 'dist', '.git']);
const found = new Map();
(function walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.isDirectory()) { if (!SKIP.has(e.name)) walk(path.join(d, e.name)); }
    else if (!found.has(e.name)) found.set(e.name, path.join(d, e.name));
  }
})(root);

const plan = {
  'app/server/src': ['auth.ts', 'bootstrap-admin.ts', 'db.ts', 'engage.ts', 'index.ts', 'migrate.ts'],
  'app/client/src': ['App.tsx', 'api.ts', 'i18n.ts', 'main.tsx', 'index.css', 'LevelBadge.tsx', 'Widgets.tsx', 'GoogleButton.tsx', 'Home.tsx', 'Auth.tsx', 'Dashboard.tsx', 'Practice.tsx', 'Tournaments.tsx', 'Leaderboard.tsx', 'Notifications.tsx', 'Learning.tsx', 'Admin.tsx', 'Exams.tsx', 'CourseBuilder.tsx', 'Teacher.tsx', 'Subjects.tsx', 'PastPapers.tsx', 'People.tsx', 'Protected.tsx', 'theme.ts', 'ErrorBoundary.tsx', 'HelpAssistant.tsx'],
  'app/client/public': ['logo.png', 'boot.js', 'check.html', 'check.js', 'check-module.js'],
  'app/client': ['index.html', 'tailwind.config.js', 'postcss.config.js', 'vite.config.ts'],
  'app/database': ['schema.sql', 'seed.sql', '002_engagement.sql', '003_seed_questions.sql', '004_google_gce.sql', '005_source_people.sql'],
};
const missing = Object.values(plan).flat().filter((n) => !found.has(n));
if (missing.length) { console.error('\nMISSING FILES on GitHub: ' + missing.join(', ') + '\nUpload them to the repository and deploy again.\n'); process.exit(1); }

fs.rmSync(app, { recursive: true, force: true });
for (const [dir, names] of Object.entries(plan)) {
  fs.mkdirSync(path.join(root, dir), { recursive: true });
  for (const n of names) fs.copyFileSync(found.get(n), path.join(root, dir, n));
}
fs.writeFileSync(path.join(app, 'server/tsconfig.json'), JSON.stringify({ compilerOptions: { target: 'ES2022', module: 'NodeNext', moduleResolution: 'NodeNext', outDir: 'dist', rootDir: 'src', strict: true, esModuleInterop: true, skipLibCheck: true }, include: ['src'] }, null, 2));
fs.writeFileSync(path.join(app, 'client/tsconfig.json'), JSON.stringify({ compilerOptions: { target: 'ES2020', lib: ['ES2020', 'DOM', 'DOM.Iterable'], module: 'ESNext', moduleResolution: 'bundler', skipLibCheck: true, jsx: 'react-jsx', strict: true, noEmit: true }, include: ['src'] }, null, 2));

const run = (cwd, script, args) => execFileSync(process.execPath, [path.join(root, 'node_modules', script), ...args], { cwd, stdio: 'inherit' });
console.log('Building server...');
run(path.join(app, 'server'), 'typescript/bin/tsc', ['-p', '.']);
console.log('Building website...');
run(path.join(app, 'client'), 'vite/bin/vite.js', ['build']);
console.log('Build complete.');

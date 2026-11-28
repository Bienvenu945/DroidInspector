import fs from 'fs';
import path from 'path';
import JSZip from 'jszip';

const zip = new JSZip();

const ANDROID_GITIGNORE = `# Android / Gradle
*.iml
.gradle
/local.properties
/.idea/
.DS_Store
/build
/app/build
/captures
.externalNativeBuild
.cxx
*.apk
*.aab
*.keystore
*.jks
`;

function addPathToZip(fsPath, zipPath) {
  const stat = fs.statSync(fsPath);
  if (stat.isDirectory()) {
    const items = fs.readdirSync(fsPath);
    for (const item of items) {
      if (item === 'build' || item === '.gradle') continue;
      addPathToZip(path.join(fsPath, item), zipPath ? `${zipPath}/${item}` : item);
    }
  } else {
    const fileData = fs.readFileSync(fsPath);
    const isExecutable = path.basename(fsPath) === 'gradlew';
    zip.file(zipPath, fileData, isExecutable ? { unixPermissions: '755' } : {});
  }
}

async function run() {
  const rootDir = process.cwd();
  console.log('Packaging complete Android project (Phases 1-9) from:', rootDir);

  const includeEntries = [
    'app',
    'gradle',
    '.github',
    'build.gradle.kts',
    'settings.gradle.kts',
    'gradle.properties',
    'gradlew',
    'gradlew.bat',
    'README.md',
  ];

  for (const entry of includeEntries) {
    const fullPath = path.join(rootDir, entry);
    if (fs.existsSync(fullPath)) {
      addPathToZip(fullPath, entry);
    }
  }

  // Add clean Android .gitignore inside the exported ZIP
  zip.file('.gitignore', ANDROID_GITIGNORE);

  const publicDir = path.join(rootDir, 'public');
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  const buffer = await zip.generateAsync({ type: 'nodebuffer', compression: 'DEFLATE' });
  const publicOut = path.join(publicDir, 'DroidInspectorX-Complete.zip');
  const rootOut = path.join(rootDir, 'DroidInspectorX-Complete.zip');

  fs.writeFileSync(publicOut, buffer);
  fs.writeFileSync(rootOut, buffer);

  console.log('Successfully generated:', publicOut, 'Size:', buffer.length, 'bytes');
}

run().catch(console.error);

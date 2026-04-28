// Setup verification script
// Run: node check-setup.js

import { readFileSync } from 'fs';
import { existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🔍 Checking project setup...\n');

let allGood = true;

// Check .env file
console.log('1. Checking .env file...');
if (existsSync(join(__dirname, '.env'))) {
  const envContent = readFileSync(join(__dirname, '.env'), 'utf-8');
  if (envContent.includes('your_neon_database_url_here')) {
    console.log('   ⚠️  .env file exists but DATABASE_URL needs to be configured');
    console.log('   📝 Please add your Neon database URL to .env file');
    allGood = false;
  } else if (envContent.includes('DATABASE_URL=')) {
    console.log('   ✅ .env file exists with DATABASE_URL configured');
  } else {
    console.log('   ⚠️  .env file exists but DATABASE_URL is missing');
    allGood = false;
  }
} else {
  console.log('   ❌ .env file not found');
  console.log('   📝 Please create .env file with your DATABASE_URL');
  allGood = false;
}

// Check node_modules
console.log('\n2. Checking dependencies...');
if (existsSync(join(__dirname, 'node_modules'))) {
  console.log('   ✅ node_modules directory exists');
} else {
  console.log('   ❌ node_modules not found');
  console.log('   📝 Run: npm install');
  allGood = false;
}

// Check package.json
console.log('\n3. Checking package.json...');
if (existsSync(join(__dirname, 'package.json'))) {
  console.log('   ✅ package.json exists');
} else {
  console.log('   ❌ package.json not found');
  allGood = false;
}

// Check Prisma schema
console.log('\n4. Checking Prisma configuration...');
if (existsSync(join(__dirname, 'prisma', 'schema.prisma'))) {
  console.log('   ✅ Prisma schema exists');
} else {
  console.log('   ❌ Prisma schema not found');
  allGood = false;
}

// Check source files
console.log('\n5. Checking source files...');
if (existsSync(join(__dirname, 'src'))) {
  console.log('   ✅ src directory exists');
} else {
  console.log('   ❌ src directory not found');
  allGood = false;
}

// Summary
console.log('\n' + '='.repeat(50));
if (allGood) {
  console.log('✅ All basic checks passed!');
  console.log('\n📋 Next steps:');
  console.log('   1. Make sure DATABASE_URL is set in .env');
  console.log('   2. Run: npm run db:setup');
  console.log('   3. Run: npm run dev:full');
} else {
  console.log('⚠️  Some checks failed. Please fix the issues above.');
  console.log('\n📋 Quick setup:');
  console.log('   1. Get Neon database URL from https://neon.tech');
  console.log('   2. Add DATABASE_URL to .env file');
  console.log('   3. Run: npm install (if needed)');
  console.log('   4. Run: npm run db:setup');
  console.log('   5. Run: npm run dev:full');
}
console.log('='.repeat(50));



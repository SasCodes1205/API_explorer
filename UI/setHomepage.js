const fs = require('fs');
const path = require('path');
const dotenv = require('dotenv');

console.log(`process.env.NODE_ENV : ${process.env.NODE_ENV}`);
// Determine the correct .env file to load based on NODE_ENV
let envFile;
switch(process.env.NODE_ENV) {
  case 'production':
    envFile = '.env.production';
    break;
  case '9Server':
    envFile = '.env.9Server';
    break;
  case 'malaciyanTest':
    envFile = '.env.malaciyanTest';
    break;
  default:
    envFile = '.env';
    break;
}
const envPath = path.resolve(__dirname, envFile);
// Load environment variables from the appropriate .env file
const result = dotenv.config({ path: envPath });
console.log(`result : ${result}`);
if (result.error) {
  console.error(`Failed to load ${envFile}:`, result.error);
  process.exit(1);
}

// Additional logic follows...

// Get the REACT_APP_HOMEPAGE value from the loaded environment variables
const homepage = process.env.REACT_APP_HOMEPAGE;

console.log(`result : ${homepage }`);
if (!homepage) {
  console.error('REACT_APP_HOMEPAGE is not defined in the environment file.');
  process.exit(1);
}

// Read package.json file
const packageJsonPath = path.resolve(__dirname, 'package.json');
let packageJson;
try {
  packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf-8'));
} catch (error) {
  console.error(`Failed to read package.json:`, error);
  process.exit(1);
}

// Update the homepage field in package.json
packageJson.homepage = homepage;

// Write the updated package.json back to the file system
try {
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2));
} catch (error) {
  process.exit(1);
}

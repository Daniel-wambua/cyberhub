import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resourcesFile = path.join(__dirname, '../data/resources.json');

function addLikesField() {
  const data = JSON.parse(fs.readFileSync(resourcesFile, 'utf-8'));
  
  let updated = 0;
  data.forEach(resource => {
    if (resource.likes === undefined) {
      resource.likes = 0;
      updated++;
    }
  });
  
  fs.writeFileSync(resourcesFile, JSON.stringify(data, null, 2));
  
  console.log(`✅ Added likes field to ${updated} resources`);
  console.log(`📊 Total resources: ${data.length}`);
}

addLikesField();

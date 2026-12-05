import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resourcesFile = path.join(__dirname, '../data/resources.json');

function fixAllFavicons() {
  const data = JSON.parse(fs.readFileSync(resourcesFile, 'utf-8'));
  let fixed = 0;
  
  data.forEach(resource => {
    try {
      const urlObj = new URL(resource.url);
      const domain = `${urlObj.protocol}//${urlObj.host}`;
      
      // Try multiple favicon sources
      const faviconOptions = [
        `${domain}/favicon.ico`,
        `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=64`,
        `https://icon.horse/icon/${urlObj.hostname}`,
      ];
      
      // Use Google's favicon service as primary (most reliable)
      resource.favicon = faviconOptions[1];
      fixed++;
    } catch (error) {
      resource.favicon = '';
    }
  });
  
  fs.writeFileSync(resourcesFile, JSON.stringify(data, null, 2));
  
  console.log(`✅ Fixed ${fixed} favicons`);
  console.log(`📊 Total resources: ${data.length}`);
}

fixAllFavicons();

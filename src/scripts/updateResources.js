import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';
import ogs from 'open-graph-scraper';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Fetch metadata using OpenGraph scraper
async function fetchMetadata(url) {
  try {
    const options = { url, timeout: 5000 };
    const { result } = await ogs(options);
    
    return {
      description: result.ogDescription || result.twitterDescription || '',
      favicon: result.favicon || result.ogImage?.url || '',
      title: result.ogTitle || result.twitterTitle || ''
    };
  } catch (error) {
    console.log(`⚠️  Could not fetch metadata for ${url}`);
    return { description: '', favicon: '', title: '' };
  }
}

// Update single resource with fetched metadata
async function updateResource(resource) {
  try {
    const metadata = await fetchMetadata(resource.url);
    
    return {
      ...resource,
      description: metadata.description || resource.description || 'No description available',
      favicon: metadata.favicon || resource.favicon,
      title: metadata.title || resource.title,
      lastUpdated: new Date().toISOString(),
      verified: true
    };
  } catch (error) {
    console.error(`Error updating resource ${resource.url}:`, error.message);
    return resource;
  }
}

// Batch update with rate limiting
async function batchUpdateResources(resources, batchSize = 5) {
  const updated = [];
  
  for (let i = 0; i < resources.length; i += batchSize) {
    const batch = resources.slice(i, i + batchSize);
    console.log(`🔄 Updating batch ${Math.floor(i / batchSize) + 1}/${Math.ceil(resources.length / batchSize)}...`);
    
    const results = await Promise.all(
      batch.map(resource => updateResource(resource))
    );
    
    updated.push(...results);
    
    // Rate limiting: wait 2 seconds between batches
    if (i + batchSize < resources.length) {
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  return updated;
}

// Main update function
async function updateResources() {
  try {
    const resourcesPath = path.join(__dirname, '../data/resources.json');
    
    // Check if resources.json exists
    let resources;
    try {
      const data = await fs.readFile(resourcesPath, 'utf-8');
      resources = JSON.parse(data);
    } catch {
      console.log('❌ resources.json not found. Please run parseBookmarks.js first.');
      return;
    }
    
    console.log(`📊 Found ${resources.length} resources to update`);
    
    // Filter resources that need updating (older than 7 days or not verified)
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const toUpdate = resources.filter(r => 
      !r.verified || !r.lastUpdated || new Date(r.lastUpdated) < weekAgo
    );
    
    if (toUpdate.length === 0) {
      console.log('✅ All resources are up to date!');
      return;
    }
    
    console.log(`🔄 Updating ${toUpdate.length} resources...`);
    
    // Update resources in batches
    const updated = await batchUpdateResources(toUpdate);
    
    // Merge updated resources back
    const updatedMap = new Map(updated.map(r => [r.url, r]));
    const finalResources = resources.map(r => updatedMap.get(r.url) || r);
    
    // Save updated resources
    await fs.writeFile(resourcesPath, JSON.stringify(finalResources, null, 2));
    
    console.log(`✅ Successfully updated ${updated.length} resources!`);
    console.log(`📅 Last sync: ${new Date().toLocaleString()}`);
    
  } catch (error) {
    console.error('❌ Error updating resources:', error);
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  updateResources();
}

export { updateResources, fetchMetadata };

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import https from 'https';
import http from 'http';
import { parse } from 'yaml';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resourcesFile = path.join(__dirname, '../data/resources.json');
const yamlFile = path.join(__dirname, '../../resources.yaml');

// Fetch page metadata with proper timeout handling
async function fetchMetadata(url) {
  return new Promise((resolve) => {
    const urlObj = new URL(url);
    const client = urlObj.protocol === 'https:' ? https : http;
    
    let resolved = false;
    
    const safeResolve = (data) => {
      if (!resolved) {
        resolved = true;
        resolve(data);
      }
    };
    
    const timeout = setTimeout(() => {
      safeResolve({ title: '', description: '' });
      if (req) req.destroy();
    }, 3000); // Reduced to 3 seconds
    
    const req = client.get(url, { 
      headers: { 
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Accept': 'text/html,application/xhtml+xml'
      },
      timeout: 3000
    }, (res) => {
      clearTimeout(timeout);
      
      if (res.statusCode !== 200) {
        safeResolve({ title: '', description: '' });
        return;
      }
      
      let html = '';
      let dataTimeout = setTimeout(() => {
        res.destroy();
        safeResolve({ title: '', description: '' });
      }, 3000);
      
      res.on('data', (chunk) => {
        html += chunk.toString();
        // Stop after getting enough data (reduced size)
        if (html.length > 30000) {
          clearTimeout(dataTimeout);
          res.destroy();
        }
      });
      
      res.on('end', () => {
        clearTimeout(dataTimeout);
        
        // Extract title
        const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i);
        let title = titleMatch ? titleMatch[1].trim() : '';
        
        // Extract description from meta tags
        const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']+)["']/i) ||
                         html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i);
        let description = descMatch ? descMatch[1].trim() : '';
        
        // Clean up title (remove common suffixes)
        title = title
          .replace(/\s*[-|·]\s*(GitHub|YouTube|Official Site).*$/i, '')
          .replace(/\s+/g, ' ')
          .trim();
        
        safeResolve({ title, description });
      });
      
      res.on('error', () => {
        clearTimeout(dataTimeout);
        safeResolve({ title: '', description: '' });
      });
    });
    
    req.on('error', () => {
      clearTimeout(timeout);
      safeResolve({ title: '', description: '' });
    });
    
    req.on('timeout', () => {
      req.destroy();
      safeResolve({ title: '', description: '' });
    });
  });
}

// Generate description based on category and URL patterns
function generateDescription(url, category, title) {
  const lowerUrl = url.toLowerCase();
  const lowerTitle = title.toLowerCase();
  
  // Specific patterns
  if (lowerUrl.includes('github.com')) {
    return `Open source ${category.toLowerCase()} tool and resource repository`;
  }
  if (lowerUrl.includes('youtube.com')) {
    return `Cybersecurity educational videos and tutorials`;
  }
  
  // Category-based descriptions
  const descriptions = {
    'Blogs': 'Cybersecurity articles, research, and technical write-ups',
    'Pentesting': 'Penetration testing tools and security assessment resources',
    'OSINT': 'Open source intelligence gathering and reconnaissance tool',
    'CTFs': 'Capture The Flag challenges and cybersecurity competitions',
    'Tools': 'Security testing and penetration testing toolkit',
    'Labs': 'Hands-on cybersecurity training and practice environment',
    'Malware Analysis': 'Malware analysis and threat intelligence platform',
    'Learning': 'Educational resources and training materials for cybersecurity',
    'Bug Bounty': 'Bug bounty program and vulnerability disclosure platform',
    'YouTube': 'Cybersecurity educational videos and tutorials',
    'Hardware': 'Hardware hacking and security tools',
    'Cryptography': 'Cryptographic tools and encryption resources',
    'Operating Systems': 'Security-focused operating system or distribution',
    'AI Tools': 'AI-powered security and productivity tool',
  };
  
  return descriptions[category] || 'Cybersecurity tool and resource';
}

async function syncFromYaml() {
  console.log('🔄 Starting YAML sync...\n');
  
  // Read YAML file
  const yamlContent = fs.readFileSync(yamlFile, 'utf-8');
  const yamlData = parse(yamlContent);
  
  // Read existing resources
  const existingData = JSON.parse(fs.readFileSync(resourcesFile, 'utf-8'));
  const existingUrls = new Set(existingData.map(r => r.url.toLowerCase()));
  
  let added = 0;
  let skipped = 0;
  let processed = 0;
  const newResources = [];
  
  // Process each category
  for (const [category, urls] of Object.entries(yamlData)) {
    if (!Array.isArray(urls)) continue;
    
    console.log(`📁 Processing category: ${category}`);
    
    for (const url of urls) {
      processed++;
      const normalizedUrl = url.toLowerCase();
      
      // Skip duplicates
      if (existingUrls.has(normalizedUrl)) {
        console.log(`   ⏭️  Skipped (duplicate): ${url}`);
        skipped++;
        continue;
      }
      
      // Fetch metadata with error handling
      console.log(`   🔍 Fetching: ${url}`);
      let metadata = { title: '', description: '' };
      
      try {
        metadata = await fetchMetadata(url);
      } catch (error) {
        console.log(`   ⚠️  Fetch failed: ${error.message}`);
      }
      
      // Generate title if not found
      let title = metadata.title;
      if (!title) {
        try {
          const urlObj = new URL(url);
          title = urlObj.hostname.replace('www.', '');
        } catch {
          title = url;
        }
      }
      
      // Generate description
      let description = metadata.description || generateDescription(url, category, title);
      
      // Create resource object
      try {
        const urlObj = new URL(url);
        const newResource = {
          id: existingData.length + newResources.length + 1,
          title: title,
          url: url,
          description: description,
          category: category,
          favicon: `https://www.google.com/s2/favicons?domain=${urlObj.hostname}&sz=64`,
          tags: [category],
          lastUpdated: new Date().toISOString(),
          verified: true,
          likes: 0
        };
        
        newResources.push(newResource);
        existingUrls.add(normalizedUrl);
        console.log(`   ✅ Added: ${title}`);
        added++;
      } catch (error) {
        console.log(`   ❌ Failed to add: ${url} - ${error.message}`);
        skipped++;
      }
      
      // Small delay to avoid overwhelming servers
      await new Promise(resolve => setTimeout(resolve, 200));
    }
    
    console.log('');
  }
  
  // Merge with existing data
  existingData.push(...newResources);
  
  // Sort by category and title
  existingData.sort((a, b) => {
    if (a.category !== b.category) {
      return a.category.localeCompare(b.category);
    }
    return a.title.localeCompare(b.title);
  });
  
  // Fix IDs
  existingData.forEach((resource, index) => {
    resource.id = index + 1;
    // Ensure likes field exists
    if (resource.likes === undefined) {
      resource.likes = 0;
    }
  });
  
  // Save
  fs.writeFileSync(resourcesFile, JSON.stringify(existingData, null, 2));
  
  console.log('\n' + '='.repeat(50));
  console.log(`✅ Sync complete!`);
  console.log(`📊 Processed: ${processed} URLs`);
  console.log(`➕ Added: ${added} new resources`);
  console.log(`⏭️  Skipped: ${skipped} duplicates`);
  console.log(`📦 Total resources: ${existingData.length}`);
  console.log('='.repeat(50));
}

// Run sync
syncFromYaml().catch(console.error);

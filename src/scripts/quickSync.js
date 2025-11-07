import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { parse } from 'yaml';
import fetch from 'node-fetch';
import { JSDOM, VirtualConsole } from 'jsdom';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resourcesFile = path.join(__dirname, '../data/resources.json');
const yamlFile = path.join(__dirname, '../../resources.yaml');

// Fetch real description from URL
async function fetchRealDescription(url) {
  try {
    console.log(`      🔍 Fetching description from: ${url}`);
    
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 10000);
    
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    });
    
    clearTimeout(timeout);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    
    const html = await response.text();
    
    // Create virtual console to suppress CSS errors
    const virtualConsole = new VirtualConsole();
    virtualConsole.on("error", () => {}); // Suppress all errors
    virtualConsole.on("warn", () => {}); // Suppress all warnings
    
    const dom = new JSDOM(html, {
      virtualConsole,
      // Don't load external resources - this causes hanging!
      resources: undefined,
      runScripts: undefined,
      pretendToBeVisual: false
    });
    const { document } = dom.window;
    
    // Try multiple description sources
    const metaDescription = document.querySelector('meta[name="description"]')?.content;
    const ogDescription = document.querySelector('meta[property="og:description"]')?.content;
    const twitterDescription = document.querySelector('meta[name="twitter:description"]')?.content;
    
    if (metaDescription && metaDescription.length > 20) {
      console.log(`      ✅ Found meta description`);
      return metaDescription;
    }
    if (ogDescription && ogDescription.length > 20) {
      console.log(`      ✅ Found OG description`);
      return ogDescription;
    }
    if (twitterDescription && twitterDescription.length > 20) {
      console.log(`      ✅ Found Twitter description`);
      return twitterDescription;
    }
    
    // Try first paragraph
    const paragraph = document.querySelector('p');
    if (paragraph && paragraph.textContent.trim().length > 20) {
      const text = paragraph.textContent.trim().slice(0, 200);
      console.log(`      ✅ Found paragraph description`);
      return text;
    }
    
    console.log(`      ⚠️  No description found, using fallback`);
    return null;
    
  } catch (error) {
    console.log(`      ⚠️  Fetch failed: ${error.message}`);
    return null;
  }
}

// Simple description generator (fallback)
function generateDescription(url, category) {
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
  
  if (url.toLowerCase().includes('github.com')) {
    return `Open source ${category.toLowerCase()} tool and resource repository`;
  }
  
  return descriptions[category] || 'Cybersecurity tool and resource';
}

// Check for similar URLs (handle www., http/https variations)
function normalizeDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname.replace('www.', '').toLowerCase() + urlObj.pathname.toLowerCase();
  } catch {
    return url.toLowerCase();
  }
}

// Get title from URL
function getTitleFromUrl(url) {
  try {
    const urlObj = new URL(url);
    let hostname = urlObj.hostname.replace('www.', '');
    
    // Capitalize first letter of each word
    return hostname.split('.')[0]
      .split(/[-_]/)
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  } catch {
    return url;
  }
}

async function quickSync() {
  console.log('🔄 Starting Quick YAML Sync...\n');
  
  // Read YAML file
  const yamlContent = fs.readFileSync(yamlFile, 'utf-8');
  const yamlData = parse(yamlContent);
  
  // Read existing resources
  const existingData = JSON.parse(fs.readFileSync(resourcesFile, 'utf-8'));
  const existingUrls = new Set(existingData.map(r => normalizeDomain(r.url)));
  
  let added = 0;
  let skipped = 0;
  const newResources = [];
  
  // Process each category
  for (const [category, urls] of Object.entries(yamlData)) {
    if (!Array.isArray(urls)) continue;
    
    console.log(`📁 Processing category: ${category}`);
    
    for (const url of urls) {
      const normalizedDomain = normalizeDomain(url);
      
      // Skip duplicates and similar URLs
      if (existingUrls.has(normalizedDomain)) {
        console.log(`   ⏭️  Skipped (duplicate): ${url}`);
        skipped++;
        continue;
      }
      
      // Generate resource
      const title = getTitleFromUrl(url);
      let description = generateDescription(url, category);
      
      // Try to fetch real description
      const realDescription = await fetchRealDescription(url);
      if (realDescription) {
        description = realDescription;
      }
      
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
        existingUrls.add(normalizedDomain);
        console.log(`   ✅ Added: ${title}`);
        added++;
        
        // Small delay to avoid overwhelming servers
        await new Promise(resolve => setTimeout(resolve, 1500));
      } catch (error) {
        console.log(`   ❌ Failed: ${url} - ${error.message}`);
        skipped++;
      }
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
  
  // Save immediately
  fs.writeFileSync(resourcesFile, JSON.stringify(existingData, null, 2));
  
  console.log('='.repeat(50));
  console.log(`✅ Quick Sync complete!`);
  console.log(`➕ Added: ${added} new resources`);
  console.log(`⏭️  Skipped: ${skipped} duplicates`);
  console.log(`📦 Total resources: ${existingData.length}`);
  console.log('='.repeat(50));
}

quickSync().catch(console.error);

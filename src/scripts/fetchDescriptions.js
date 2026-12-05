import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import fetch from 'node-fetch';
import { JSDOM, VirtualConsole } from 'jsdom';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const dataDir = path.join(__dirname, '../data');
const resourcesPath = path.join(dataDir, 'resources.json');

// Timeout for requests (10 seconds)
const TIMEOUT_MS = 10000;

// Delay between requests to be polite
const DELAY_MS = 1500;

// Fetch with timeout
async function fetchWithTimeout(url, timeout = TIMEOUT_MS) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      },
      redirect: 'follow'
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    throw error;
  }
}

// Extract description from HTML
function extractDescription(html, url) {
  try {
    // Disable CSS parsing and suppress errors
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
    const doc = dom.window.document;
    
    // Priority order for meta tags
    const metaSelectors = [
      'meta[property="og:description"]',
      'meta[name="description"]',
      'meta[name="twitter:description"]',
      'meta[property="description"]',
      'meta[itemprop="description"]'
    ];
    
    // Try each meta tag
    for (const selector of metaSelectors) {
      const meta = doc.querySelector(selector);
      if (meta) {
        const content = meta.getAttribute('content');
        if (content && content.trim().length > 20) {
          return content.trim();
        }
      }
    }
    
    // Fallback: try to get first paragraph from main content
    const article = doc.querySelector('article p');
    if (article && article.textContent.trim().length > 20) {
      return article.textContent.trim().slice(0, 300);
    }
    
    const mainP = doc.querySelector('main p');
    if (mainP && mainP.textContent.trim().length > 20) {
      return mainP.textContent.trim().slice(0, 300);
    }
    
    return null;
  } catch (error) {
    console.error(`Error parsing HTML for ${url}:`, error.message);
    return null;
  }
}

// Fetch description for a single URL
async function fetchDescription(url) {
  try {
    // Ensure URL has protocol
    const fullUrl = url.startsWith('http') ? url : `https://${url}`;
    
    console.log(`Fetching: ${fullUrl}`);
    const response = await fetchWithTimeout(fullUrl);
    
    if (!response.ok) {
      console.log(`  ❌ HTTP ${response.status}`);
      return null;
    }
    
    const html = await response.text();
    const description = extractDescription(html, fullUrl);
    
    if (description) {
      console.log(`  ✅ Found: ${description.slice(0, 60)}...`);
      return description;
    } else {
      console.log(`  ⚠️  No description found`);
      return null;
    }
  } catch (error) {
    if (error.name === 'AbortError') {
      console.log(`  ⏱️  Timeout`);
    } else {
      console.log(`  ❌ Error: ${error.message}`);
    }
    return null;
  }
}

// Sleep function
function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Main function
async function updateDescriptions() {
  console.log('📚 Fetching genuine descriptions from websites...\n');
  
  // Read existing resources
  const resources = JSON.parse(fs.readFileSync(resourcesPath, 'utf-8'));
  let updated = 0;
  let failed = 0;
  let skipped = 0;
  
  console.log(`Total resources: ${resources.length}\n`);
  
  // Track generic descriptions to identify which need updating
  const genericPhrases = [
    'Cybersecurity articles, research, and technical write-ups',
    'Comprehensive security testing framework and vulnerability assessment tools',
    'Open-source intelligence gathering and reconnaissance tools',
    'Capture The Flag challenges and cybersecurity competitions',
    'Security analysis and penetration testing utilities',
    'Hands-on security training and virtualized lab environments',
    'Malware analysis tools and reverse engineering resources',
    'Educational resources and security learning platforms',
    'Bug bounty programs and vulnerability disclosure platforms',
    'Security-focused video tutorials and educational content',
    'Hardware security and embedded systems resources',
    'Cryptographic tools and encryption resources',
    'Specialized security operating systems and distributions',
    'AI-powered security tools and automation platforms'
  ];
  
  // Process each resource
  for (let i = 0; i < resources.length; i++) {
    const resource = resources[i];
    
    console.log(`\n[${i + 1}/${resources.length}] ${resource.title}`);
    console.log(`URL: ${resource.url}`);
    
    // Check if description is generic
    const isGeneric = genericPhrases.some(phrase => 
      resource.description.includes(phrase)
    );
    
    if (!isGeneric && resource.description.length > 50) {
      console.log(`  ⏭️  Already has custom description, skipping`);
      skipped++;
      continue;
    }
    
    // Fetch new description
    const newDescription = await fetchDescription(resource.url);
    
    if (newDescription) {
      resource.description = newDescription;
      updated++;
    } else {
      failed++;
    }
    
    // Be polite with requests
    if (i < resources.length - 1) {
      await sleep(DELAY_MS);
    }
  }
  
  // Save updated resources
  fs.writeFileSync(resourcesPath, JSON.stringify(resources, null, 2));
  
  console.log('\n\n✨ Description Update Complete!\n');
  console.log(`✅ Updated: ${updated}`);
  console.log(`⏭️  Skipped: ${skipped}`);
  console.log(`❌ Failed: ${failed}`);
  console.log(`📁 Resources saved to: ${resourcesPath}`);
}

// Run the script
updateDescriptions().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});

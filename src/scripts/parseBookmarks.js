import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import * as cheerio from 'cheerio';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const bookmarksFile = path.join(__dirname, '../../bookmarks_10_11_25.html');
const outputFile = path.join(__dirname, '../data/resources.json');

// Category mapping based on bookmark folder structure
const categoryMap = {
  '🥼': 'CTFs',
  '🤖': 'AI Tools',
  '📚': 'Learning',
  '🌍': 'OSINT',
  'git': 'Tools'
};

// Extract category from title/description with improved accuracy
function inferCategory(title, url, parentCategory) {
  const lowerTitle = title.toLowerCase();
  const lowerUrl = url.toLowerCase();
  const parent = (parentCategory || '').toLowerCase();
  
  // CTFs & Challenges
  if (lowerTitle.includes('ctf') || lowerUrl.includes('ctf') || 
      lowerTitle.includes('challenge') || lowerTitle.includes('capture the flag') ||
      lowerTitle.includes('hackthebox') || lowerTitle.includes('tryhackme') ||
      lowerTitle.includes('pwn') || lowerUrl.includes('hackthebox') ||
      lowerUrl.includes('tryhackme') || parent.includes('ctf')) {
    return 'CTFs';
  }
  
  // OSINT Tools
  if (lowerTitle.includes('osint') || lowerTitle.includes('intelligence') ||
      lowerTitle.includes('whois') || lowerTitle.includes('shodan') ||
      lowerTitle.includes('censys') || lowerTitle.includes('search engine') ||
      lowerTitle.includes('reconnaissance') || lowerTitle.includes('lookup') ||
      lowerTitle.includes('reverse image') || lowerTitle.includes('geolocation') ||
      lowerUrl.includes('osint') || lowerUrl.includes('shodan') ||
      lowerUrl.includes('censys') || parent.includes('osint')) {
    return 'OSINT';
  }
  
  // AI & Automation Tools
  if (lowerTitle.includes('ai') || lowerTitle.includes('deepseek') || 
      lowerTitle.includes('chatgpt') || lowerTitle.includes('gpt') ||
      lowerTitle.includes('copilot') || lowerTitle.includes('claude') ||
      lowerTitle.includes('artificial intelligence') || lowerTitle.includes('fabric') ||
      parent.includes('ai') || parent.includes('🤖')) {
    return 'AI Tools';
  }
  
  // Learning & Training
  if (lowerTitle.includes('learn') || lowerTitle.includes('course') || 
      lowerTitle.includes('training') || lowerTitle.includes('academy') ||
      lowerTitle.includes('tutorial') || lowerTitle.includes('education') ||
      lowerTitle.includes('university') || lowerTitle.includes('certification') ||
      lowerUrl.includes('learn') || lowerUrl.includes('course') ||
      parent.includes('learn') || parent.includes('📚')) {
    return 'Learning';
  }
  
  // Penetration Testing Labs
  if (lowerTitle.includes('lab') || lowerTitle.includes('proving grounds') ||
      lowerTitle.includes('pentesterlab') || lowerTitle.includes('test environment') ||
      lowerTitle.includes('practice') || parent.includes('lab')) {
    return 'Labs';
  }
  
  // Blogs & Write-ups
  if (lowerTitle.includes('blog') || lowerTitle.includes('writeup') || 
      lowerTitle.includes('write-up') || lowerTitle.includes('article') ||
      lowerTitle.includes('post') || lowerUrl.includes('blog') ||
      lowerUrl.includes('writeup') || parent.includes('blog')) {
    return 'Blogs';
  }
  
  // Malware Analysis & Forensics
  if (lowerTitle.includes('malware') || lowerTitle.includes('sandbox') ||
      lowerTitle.includes('analysis') || lowerTitle.includes('forensic') ||
      lowerTitle.includes('virustotal') || lowerTitle.includes('hybrid-analysis') ||
      lowerUrl.includes('virustotal') || parent.includes('sandbox')) {
    return 'Malware Analysis';
  }
  
  // GitHub & Development
  if (lowerUrl.includes('github.com') || lowerTitle.includes('repository') ||
      lowerTitle.includes('github') || parent.includes('git')) {
    return 'GitHub Repos';
  }
  
  // Cryptography
  if (lowerTitle.includes('crypto') || lowerTitle.includes('encryption') ||
      lowerTitle.includes('cipher') || lowerTitle.includes('hash')) {
    return 'Cryptography';
  }
  
  // Vulnerability Databases
  if (lowerTitle.includes('vulnerability') || lowerTitle.includes('exploit') ||
      lowerTitle.includes('cve') || lowerTitle.includes('nvd')) {
    return 'Vulnerabilities';
  }
  
  // Default to Tools
  return 'Tools';
}

// Parse bookmarks HTML file
function parseBookmarks() {
    const html = fs.readFileSync(bookmarksFile, 'utf-8');
    const $ = cheerio.load(html);
    
    const resources = [];
    const categoryCount = {};
    
    // Parse nested bookmark structure
    function processDL($dl, parentCategory = null) {
        $dl.children('DT').each((_, dt) => {
            const $dt = $(dt);
            
            // Check if this DT contains a category (H3)
            const $h3 = $dt.children('H3').first();
            if ($h3.length > 0) {
                const categoryTitle = $h3.text().trim();
                const $nestedDL = $dt.children('DL').first();
                
                if ($nestedDL.length > 0) {
                    // Recursively process nested bookmarks
                    processDL($nestedDL, categoryTitle);
                }
            } else {
                // This is a bookmark link
                const $link = $dt.children('A').first();
                
                if ($link.length > 0) {
                    const title = $link.text().trim();
                    const url = $link.attr('href') || $link.attr('HREF');
                    
                    if (title && url) {
                        const category = inferCategory(title, url, parentCategory || 'Other');
                        
                        const resource = {
                            id: resources.length + 1,
                            title,
                            url,
                            description: '',
                            category,
                            favicon: getFaviconUrl(url),
                            tags: [],
                            lastUpdated: new Date().toISOString(),
                            verified: false
                        };
                        
                        resources.push(resource);
                        categoryCount[category] = (categoryCount[category] || 0) + 1;
                    }
                }
            }
        });
    }
    
    // Start parsing from the root DL elements
    $('body > DL').each((_, dl) => {
        processDL($(dl));
    });
    
    return { resources, categoryCount };
}

// Get favicon URL
function getFaviconUrl(url) {
    try {
        const urlObj = new URL(url);
        return `${urlObj.protocol}//${urlObj.host}/favicon.ico`;
    } catch {
        return '';
    }
}

// Save resources to JSON
function saveResources(resources) {
  try {
    const dataDir = path.join(__dirname, '../data');
    if (!fs.existsSync(dataDir)) {
        fs.mkdirSync(dataDir, { recursive: true });
    }
    
    fs.writeFileSync(outputFile, JSON.stringify(resources, null, 2));
    
    console.log(`✅ Successfully saved ${resources.length} resources to resources.json`);
  } catch (error) {
    console.error('Error saving resources:', error);
  }
}

// Main execution
console.log('🚀 Parsing bookmarks...');
const { resources, categoryCount } = parseBookmarks();

console.log(`📊 Found ${resources.length} total resources`);
console.log('📁 Categories:', categoryCount);

saveResources(resources);

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resourcesFile = path.join(__dirname, '../data/resources.json');

// Category normalization mapping
const categoryMap = {
  'labs': 'Labs',
  'bugbounty': 'Bug Bounty',
  'Javascript': 'JavaScript',
  'webshells': 'Web Shells',
  'wordlists': 'Wordlists',
  'Youtube': 'YouTube',
  'O.S': 'Operating Systems',
  'Events': 'CTFs'
};

// Description templates based on URL patterns and titles
const descriptionGenerators = {
  // CTF Platforms
  'hackthebox': 'Interactive penetration testing labs and cybersecurity training platform',
  'tryhackme': 'Learn cybersecurity through hands-on exercises and guided paths',
  'ctftime': 'CTF event tracker and team statistics',
  'picoctf': 'Free computer security education program with beginner-friendly challenges',
  
  // OSINT
  'shodan': 'Search engine for Internet-connected devices and servers',
  'censys': 'Internet-wide scanning and analysis platform for security research',
  'virustotal': 'Analyze suspicious files, URLs, domains, and IP addresses for malware',
  'intelx': 'Search engine and data archive for OSINT investigations',
  'whois': 'Domain registration and DNS information lookup service',
  
  // Learning
  'portswigger': 'Web security testing tools and learning resources',
  'pentesterlab': 'Learn penetration testing with hands-on exercises',
  'coursera': 'Online learning platform with cybersecurity courses',
  'udemy': 'Online courses covering various cybersecurity topics',
  
  // Tools
  'github.com': 'Open source code repository and collaboration platform',
  'kali': 'Debian-based Linux distribution for penetration testing and security auditing',
  'metasploit': 'Penetration testing framework for finding and exploiting vulnerabilities',
  'burpsuite': 'Web application security testing toolkit',
  
  // Blogs
  'medium.com': 'Articles and write-ups from security researchers',
  'blog': 'Security research, tutorials, and technical articles',
  'writeup': 'Detailed solutions and explanations for security challenges',
  
  // Malware Analysis
  'sandbox': 'Automated malware analysis and threat intelligence',
  'hybrid-analysis': 'Free malware analysis service with detailed threat intelligence',
  'any.run': 'Interactive online malware analysis sandbox',
  
  // Bug Bounty
  'hackerone': 'Bug bounty and vulnerability coordination platform',
  'bugcrowd': 'Crowdsourced cybersecurity platform for bug bounties',
  'intigriti': 'European bug bounty and responsible disclosure platform',
  'yeswehack': 'Bug bounty platform connecting security researchers with organizations'
};

function generateDescription(title, url, category) {
  const lowerTitle = title.toLowerCase();
  const lowerUrl = url.toLowerCase();
  
  // Check for specific URL patterns
  for (const [pattern, description] of Object.entries(descriptionGenerators)) {
    if (lowerUrl.includes(pattern) || lowerTitle.includes(pattern)) {
      return description;
    }
  }
  
  // Generic descriptions based on category
  switch (category) {
    case 'CTFs':
      return 'Capture The Flag challenges and cybersecurity competitions';
    case 'OSINT':
      return 'Open source intelligence gathering and reconnaissance tool';
    case 'Labs':
      return 'Hands-on cybersecurity training and practice environment';
    case 'Learning':
      return 'Educational resources and training materials for cybersecurity';
    case 'Tools':
      return 'Security testing and penetration testing toolkit';
    case 'GitHub Repos':
      return 'Open source cybersecurity tools and resources repository';
    case 'Blogs':
      return 'Cybersecurity articles, research, and technical write-ups';
    case 'Malware Analysis':
      return 'Malware analysis and threat intelligence platform';
    case 'Bug Bounty':
      return 'Bug bounty program and vulnerability disclosure platform';
    case 'Cryptography':
      return 'Cryptographic tools and encryption resources';
    case 'Vulnerabilities':
      return 'Vulnerability database and security advisories';
    case 'AI Tools':
      return 'AI-powered security and productivity tool';
    case 'Networking':
      return 'Network security and analysis tool';
    case 'Web Shells':
      return 'Web shell collection for penetration testing';
    case 'Wordlists':
      return 'Password and word lists for security testing';
    case 'YouTube':
      return 'Cybersecurity educational videos and tutorials';
    case 'Operating Systems':
      return 'Security-focused operating system or distribution';
    case 'JavaScript':
      return 'JavaScript security tools and resources';
    case 'Hardware':
      return 'Hardware hacking and security tools';
    default:
      return 'Cybersecurity tool and resource';
  }
}

function normalizeAndEnhance() {
  const data = JSON.parse(fs.readFileSync(resourcesFile, 'utf-8'));
  
  let enhanced = 0;
  let normalized = 0;
  
  data.forEach(resource => {
    // Normalize category
    if (categoryMap[resource.category]) {
      resource.category = categoryMap[resource.category];
      normalized++;
    }
    
    // Add description if missing or empty
    if (!resource.description || resource.description.trim() === '') {
      resource.description = generateDescription(resource.title, resource.url, resource.category);
      enhanced++;
    }
    
    // Ensure all required fields exist
    resource.tags = resource.tags || [];
    resource.lastUpdated = resource.lastUpdated || new Date().toISOString();
    resource.verified = resource.verified !== undefined ? resource.verified : false;
    
    // Fix favicon
    if (!resource.favicon || resource.favicon === '') {
      try {
        const urlObj = new URL(resource.url);
        resource.favicon = `${urlObj.protocol}//${urlObj.host}/favicon.ico`;
      } catch {
        resource.favicon = '';
      }
    }
  });
  
  // Fix IDs to be sequential
  data.sort((a, b) => {
    if (a.category !== b.category) {
      return a.category.localeCompare(b.category);
    }
    return a.title.localeCompare(b.title);
  });
  
  data.forEach((resource, index) => {
    resource.id = index + 1;
  });
  
  // Save
  fs.writeFileSync(resourcesFile, JSON.stringify(data, null, 2));
  
  console.log(`✅ Normalized ${normalized} categories`);
  console.log(`📝 Enhanced ${enhanced} descriptions`);
  console.log(`📊 Total resources: ${data.length}`);
  
  // Show category breakdown
  const categoryCount = data.reduce((acc, r) => {
    acc[r.category] = (acc[r.category] || 0) + 1;
    return acc;
  }, {});
  
  console.log('📁 Final Categories:', categoryCount);
}

normalizeAndEnhance();

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resourcesFile = path.join(__dirname, '../data/resources.json');

// Manually curated descriptions for key resources
const manualDescriptions = {
  'havocsec.dev': 'Cybersecurity blog featuring penetration testing guides, vulnerability research, CTF writeups, and offensive security tutorials',
  'krebsonsecurity.com': 'In-depth security news and investigation, covering data breaches, cybercrime, and online fraud',
  'portswigger.net/research': 'Cutting-edge web security research from the creators of Burp Suite, featuring novel attack techniques',
  'hackingarticles.in': 'Comprehensive penetration testing tutorials, CTF walkthroughs, and practical hacking guides',
  'blog.talosintelligence.com': 'Threat intelligence and vulnerability research from Cisco Talos, covering malware analysis and security trends',
  'unit42.paloaltonetworks.com': 'Cybersecurity threat intelligence and research from Palo Alto Networks Unit 42 team',
  'thehackernews.com': 'Latest cybersecurity news, data breaches, vulnerabilities, and hacking incidents',
  'hackthebox.com': 'Online platform for practicing penetration testing skills through realistic vulnerable machines',
  'tryhackme.com': 'Gamified cybersecurity training platform with guided learning paths and hands-on labs',
  'overthewire.org': 'War games for learning security concepts through command-line challenges and puzzles',
  'picoctf.org': 'Free computer security competition with challenges for all skill levels',
  'cryptohack.org': 'Interactive cryptography challenges and courses to learn modern cryptography',
  'academy.hackthebox.com': 'Structured cybersecurity learning platform with guided courses and certifications',
  'pwn.college': 'Education platform for learning cybersecurity exploitation through hands-on practice',
  'nmap.org': 'Network scanning utility for security auditing and network discovery',
  'wireshark.org': 'Network protocol analyzer for troubleshooting, analysis, and security investigations',
  'metasploit.com': 'Penetration testing framework for discovering, exploiting, and validating vulnerabilities',
  'burpsuite.net': 'Web application security testing toolkit with scanner, proxy, and exploitation tools',
  'github.com/danielmiessler/SecLists': 'Collection of multiple types of lists used during security assessments, including usernames, passwords, and fuzzing payloads',
  'github.com/OWASP/wstg': 'Comprehensive guide to testing web application security - OWASP Web Security Testing Guide',
  'github.com/owasp-amass/amass': 'In-depth attack surface mapping and asset discovery tool',
  'github.com/sqlmapproject/sqlmap': 'Automatic SQL injection and database takeover tool',
  'github.com/projectdiscovery/nuclei': 'Fast and customizable vulnerability scanner based on templates',
  'github.com/projectdiscovery/subfinder': 'Subdomain discovery tool that returns valid subdomains for websites',
  'osintframework.com': 'Collection of OSINT tools and resources organized by category',
  'maltego.com': 'Interactive data mining tool for link analysis and intelligence gathering',
  'any.run': 'Interactive malware analysis sandbox for threat intelligence and incident response',
  'virustotal.com': 'Analyze suspicious files and URLs to detect malware and threats',
  'kali.org': 'Penetration testing and security auditing Linux distribution with pre-installed tools',
  'parrotsec.org': 'Security-focused operating system for penetration testing, forensics, and privacy',
  'gchq.github.io/CyberChef': 'Web app for encryption, encoding, compression and data analysis - the Cyber Swiss Army Knife',
  'flipperzero.one': 'Portable multi-tool for pentesters and hardware hackers',
  'hackerone.com': 'Bug bounty platform connecting companies with security researchers',
  'bugcrowd.com': 'Crowdsourced cybersecurity platform for vulnerability disclosure and bug bounties',
  'intigriti.com': 'European bug bounty and agile security platform',
  'offensive-security.com/courses-and-certifications': 'Offensive Security training courses including OSCP, OSWE, and advanced penetration testing certifications',
  'cybrary.it': 'Free and paid cybersecurity training courses covering various security domains',
  'portswigger.net/web-security': 'Free online web security training from PortSwigger with interactive labs',
  'pentesterlab.com': 'Hands-on penetration testing labs and exercises',
  'youtube.com/@NetworkChuck': 'IT and cybersecurity training videos covering networking, hacking, and certifications',
  'youtube.com/@TCMSecurityAcademy': 'Practical ethical hacking and penetration testing courses',
  'youtube.com/@_JohnHammond': 'Cybersecurity content including CTF solutions, malware analysis, and programming tutorials'
};

function updateManualDescriptions() {
  console.log('📝 Updating manual descriptions for key resources...\n');
  
  const resources = JSON.parse(fs.readFileSync(resourcesFile, 'utf-8'));
  let updated = 0;
  
  resources.forEach(resource => {
    const domain = new URL(resource.url).hostname.replace('www.', '');
    const path = new URL(resource.url).pathname;
    const key = domain + path.replace(/\/$/, '');
    
    // Check various URL patterns
    const possibleKeys = [
      key,
      domain,
      resource.url.replace('https://', '').replace('http://', '').replace(/\/$/, '')
    ];
    
    for (const checkKey of possibleKeys) {
      if (manualDescriptions[checkKey]) {
        resource.description = manualDescriptions[checkKey];
        console.log(`✅ Updated: ${resource.title}`);
        console.log(`   ${manualDescriptions[checkKey].substring(0, 80)}...`);
        updated++;
        break;
      }
    }
  });
  
  fs.writeFileSync(resourcesFile, JSON.stringify(resources, null, 2));
  
  console.log(`\n✅ Updated ${updated} resources with genuine descriptions`);
}

updateManualDescriptions();

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resourcesFile = path.join(__dirname, '../data/resources.json');

// Parse the CyberSources content from the fetched webpage
const cyberSourcesData = {
  // OSINT Resources
  'OSINT': [
    { title: 'OsintLabs', url: 'https://osintlabs.net/', description: 'Tools and sites useful for OSINT investigations', tags: ['OSINT'] },
    { title: 'OSINT Framework', url: 'https://osintframework.com/', description: 'HUGE collection of OSINT tools and resources', tags: ['OSINT'] },
    { title: 'Mitaka', url: 'https://github.com/ninoseki/mitaka', description: 'Browser extension that makes OSINT search & scan easier', tags: ['OSINT', 'Tools'] },
    { title: 'osint.rocks', url: 'https://osint.rocks/', description: 'Resource for locating and investigating individuals', tags: ['OSINT'] },
    { title: 'Pim Eyes', url: 'https://pimeyes.com/', description: 'Facial recognition tool for reverse image searches', tags: ['OSINT', 'Facial Recognition'] },
    { title: 'IntelTechniques', url: 'https://inteltechniques.com/', description: 'Search engine tailored for OSINT investigations across multiple data types', tags: ['OSINT'] },
    { title: 'Cybdetective', url: 'https://cybdetective.com/', description: 'Visual global directory of OSINT tools', tags: ['OSINT'] },
    { title: 'Face Comparison', url: 'https://facecomparison.toolpie.com/', description: 'Compare facial images to find matches', tags: ['OSINT', 'Facial Recognition'] },
    { title: 'FaceCheckID', url: 'https://facecheck.id/', description: 'Reverse image lookup specialized in facial recognition', tags: ['OSINT', 'Facial Recognition'] },
    { title: 'Social Catfish', url: 'https://socialcatfish.com/', description: 'Find people using names, images, or other details', tags: ['OSINT'] },
    { title: 'Google Lens', url: 'https://lens.google.com/', description: 'AI-powered tool to analyze and extract information from images', tags: ['OSINT', 'AI Tools'] },
    { title: 'LensoAI', url: 'https://lenso.ai/', description: 'AI-driven platform for reverse image searching', tags: ['OSINT', 'AI Tools'] },
    { title: 'DataSurgeon', url: 'https://github.com/Drew-Alleman/DataSurgeon', description: 'Extract various sensitive information including emails, phone numbers, hashes, credit cards, URLs', tags: ['OSINT', 'Forensics'] },
    { title: 'The OSINT Rack', url: 'https://www.theosintrack.com/', description: 'Curated list of open-source intelligence tools across various categories', tags: ['OSINT'] },
  ],
  
  // Username Search Tools
  'Username Search': [
    { title: 'UserSearch', url: 'https://usersearch.org/', description: 'Free tool to search usernames on 2000+ websites', tags: ['OSINT'] },
    { title: 'CheckUser', url: 'https://checkuser.org/', description: 'Search for usernames across social networks', tags: ['OSINT'] },
    { title: 'Sherlock', url: 'https://github.com/sherlock-project/sherlock', description: 'Search for usernames across social media and other websites', tags: ['OSINT', 'GitHub Repos'] },
    { title: 'Maigret', url: 'https://github.com/soxoj/maigret', description: 'Collect detailed information on individuals using their username', tags: ['OSINT', 'GitHub Repos'] },
    { title: 'WhatsMyName', url: 'https://whatsmyname.app/', description: 'Check username availability across multiple platforms', tags: ['OSINT'] },
  ],
  
  // Email Search Tools
  'Email Search': [
    { title: 'Epieos', url: 'https://epieos.com/', description: 'Analyze and investigate email addresses', tags: ['OSINT'] },
    { title: 'Have I Been Pwned', url: 'https://haveibeenpwned.com/', description: 'Check if email address has been exposed in data breaches', tags: ['OSINT', 'Vulnerabilities'] },
    { title: 'Holehe', url: 'https://github.com/megadose/holehe', description: 'Discover accounts linked to email addresses across various platforms', tags: ['OSINT', 'GitHub Repos'] },
    { title: 'LeakCheck', url: 'https://leakcheck.io/', description: 'Search over 7.5B breached entries for emails, usernames, and other data', tags: ['OSINT', 'Vulnerabilities'] },
    { title: 'Hunter.io', url: 'https://hunter.io/', description: 'Find professional email addresses from company domains', tags: ['OSINT'] },
    { title: 'theHarvester', url: 'https://github.com/laramies/theHarvester', description: 'E-mails, subdomains and names Harvester - OSINT tool', tags: ['OSINT', 'GitHub Repos'] },
  ],
  
  // Pentesting - Web
  'Pentesting - Web': [
    { title: 'Burp Suite', url: 'https://portswigger.net/burp', description: 'Powerful integrated platform for web application security testing', tags: ['Pentesting', 'Tools'] },
    { title: 'SQLMap', url: 'https://github.com/sqlmapproject/sqlmap', description: 'Automatic SQL injection tool for database takeover', tags: ['Pentesting', 'Tools', 'GitHub Repos'] },
    { title: 'OWASP ZAP', url: 'https://www.zaproxy.org/', description: 'Integrated penetration testing tool for identifying vulnerabilities in web applications', tags: ['Pentesting', 'Tools'] },
    { title: 'Gobuster', url: 'https://github.com/OJ/gobuster', description: 'Fast web fuzzing tool for discovering hidden directories and files', tags: ['Pentesting', 'Tools', 'GitHub Repos'] },
    { title: 'Ffuf', url: 'https://github.com/ffuf/ffuf', description: 'Fast web fuzzer for discovering hidden files, directories, and resources', tags: ['Pentesting', 'Tools', 'GitHub Repos'] },
    { title: 'Nikto', url: 'https://github.com/sullo/nikto', description: 'Web server scanner for vulnerabilities and misconfigurations', tags: ['Pentesting', 'Tools', 'GitHub Repos'] },
    { title: 'WPScan', url: 'https://github.com/wpscanteam/wpscan', description: 'WordPress security scanner', tags: ['Pentesting', 'Tools', 'GitHub Repos'] },
    { title: 'Subfinder', url: 'https://github.com/projectdiscovery/subfinder', description: 'Subdomain discovery tool through passive online sources', tags: ['Pentesting', 'Tools', 'GitHub Repos'] },
    { title: 'Amass', url: 'https://github.com/owasp-amass/amass', description: 'Subdomain enumeration with scraping, brute forcing, and crawling', tags: ['Pentesting', 'Tools', 'GitHub Repos'] },
    { title: 'Nuclei', url: 'https://github.com/projectdiscovery/nuclei', description: 'Fast vulnerability scanner based on templates', tags: ['Pentesting', 'Tools', 'GitHub Repos'] },
  ],
  
  // Pentesting - Network
  'Pentesting - Network': [
    { title: 'Nmap', url: 'https://nmap.org/', description: 'Security scanner for network exploration and vulnerability scanning', tags: ['Pentesting', 'Networking'] },
    { title: 'Wireshark', url: 'https://www.wireshark.org/', description: 'Network protocol analyzer for capturing and analyzing network packets', tags: ['Pentesting', 'Networking', 'Forensics'] },
    { title: 'Netcat', url: 'http://netcat.sourceforge.net/', description: 'Networking utility for reading and writing data across networks', tags: ['Pentesting', 'Networking'] },
    { title: 'Masscan', url: 'https://github.com/robertdavidgraham/masscan', description: 'Fast port scanner for scanning large IP ranges', tags: ['Pentesting', 'Networking', 'GitHub Repos'] },
    { title: 'RustScan', url: 'https://github.com/RustScan/RustScan', description: 'Fast port scanner using Rust with Nmap integration', tags: ['Pentesting', 'Networking', 'GitHub Repos'] },
    { title: 'Ettercap', url: 'https://www.ettercap-project.org/', description: 'Comprehensive suite for man-in-the-middle attacks on LANs', tags: ['Pentesting', 'Networking'] },
    { title: 'Responder', url: 'https://github.com/lgandx/Responder', description: 'Tool for poisoning network traffic and conducting MITM attacks', tags: ['Pentesting', 'Networking', 'GitHub Repos'] },
  ],
  
  // Malware Analysis
  'Malware Analysis': [
    { title: 'Any.Run', url: 'https://any.run/', description: 'Interactive online malware analysis sandbox', tags: ['Malware Analysis'] },
    { title: 'Hybrid Analysis', url: 'https://www.hybrid-analysis.com/', description: 'Free malware analysis service with detailed threat intelligence', tags: ['Malware Analysis'] },
    { title: 'Cuckoo Sandbox', url: 'https://cuckoosandbox.org/', description: 'Automated malware analysis and detection in isolated environment', tags: ['Malware Analysis', 'Tools'] },
    { title: 'VirusTotal', url: 'https://www.virustotal.com/', description: 'Analyze suspicious files, URLs, domains, and IP addresses for malware', tags: ['Malware Analysis', 'Vulnerabilities'] },
    { title: 'Sandboxie-Plus', url: 'https://github.com/sandboxie-plus/Sandboxie', description: 'Sandbox isolation software for running untrusted applications', tags: ['Malware Analysis', 'Tools', 'GitHub Repos'] },
    { title: 'CAPE Sandbox', url: 'https://github.com/kevoreilly/CAPEv2', description: 'Malware sandbox for executing and analyzing malicious files', tags: ['Malware Analysis', 'GitHub Repos'] },
    { title: 'Ghidra', url: 'https://ghidra-sre.org/', description: 'Comprehensive reverse engineering suite developed by NSA', tags: ['Malware Analysis', 'Tools'] },
    { title: 'IDA Pro', url: 'https://hex-rays.com/ida-pro/', description: 'Multi-platform disassembler and debugger for Windows, Linux, and macOS', tags: ['Malware Analysis', 'Tools'] },
    { title: 'Radare2', url: 'https://rada.re/', description: 'Portable and versatile reverse engineering framework', tags: ['Malware Analysis', 'Tools', 'GitHub Repos'] },
    { title: 'YARA', url: 'https://virustotal.github.io/yara/', description: 'Pattern matching tool for malware researchers', tags: ['Malware Analysis', 'Tools'] },
  ],
  
  // CTF Platforms & Training
  'CTF Platforms': [
    { title: 'HackTheBox', url: 'https://www.hackthebox.com/', description: 'Interactive penetration testing labs and cybersecurity training platform', tags: ['CTFs', 'Labs', 'Learning'] },
    { title: 'TryHackMe', url: 'https://tryhackme.com/', description: 'Learn cybersecurity through hands-on exercises and guided paths', tags: ['CTFs', 'Labs', 'Learning'] },
    { title: 'PicoCTF', url: 'https://picoctf.org/', description: 'Free computer security education program with beginner-friendly challenges', tags: ['CTFs', 'Learning'] },
    { title: 'CTFtime', url: 'https://ctftime.org/', description: 'CTF event tracker and team statistics', tags: ['CTFs'] },
    { title: 'OverTheWire', url: 'https://overthewire.org/', description: 'Wargames to learn and practice security concepts', tags: ['CTFs', 'Learning'] },
    { title: 'Root Me', url: 'https://www.root-me.org/', description: 'Platform to practice CTF challenges across various security topics', tags: ['CTFs', 'Learning'] },
    { title: 'CryptoHack', url: 'https://cryptohack.org/', description: 'Platform focused on cryptography-based CTF challenges', tags: ['CTFs', 'Cryptography', 'Learning'] },
    { title: 'PentesterLab', url: 'https://pentesterlab.com/', description: 'Learn penetration testing with hands-on exercises', tags: ['CTFs', 'Labs', 'Learning'] },
  ],
  
  // Blogs & Writeups
  'Blogs': [
    { title: 'PortSwigger Research', url: 'https://portswigger.net/research', description: 'Web security research and vulnerability discoveries', tags: ['Blogs', 'Learning'] },
    { title: 'HackerOne Hacktivity', url: 'https://hackerone.com/hacktivity', description: 'Public vulnerability disclosures and bug bounty reports', tags: ['Blogs', 'Bug Bounty'] },
    { title: 'The DFIR Report', url: 'https://thedfirreport.com/', description: 'In-depth threat intelligence reports and incident response analysis', tags: ['Blogs', 'Forensics'] },
    { title: 'Krebs on Security', url: 'https://krebsonsecurity.com/', description: 'In-depth security news and investigation', tags: ['Blogs'] },
    { title: 'Schneier on Security', url: 'https://www.schneier.com/', description: 'Security insights and cryptography analysis', tags: ['Blogs', 'Cryptography'] },
    { title: 'Troy Hunt Blog', url: 'https://www.troyhunt.com/', description: 'Web security, data breaches, and password security', tags: ['Blogs'] },
  ],
  
  // Hardware Security
  'Hardware': [
    { title: 'Flipper Zero', url: 'https://flipperzero.one/', description: 'Portable multi-tool for pentesters and geeks in a toy-like body', tags: ['Hardware'] },
    { title: 'USB Rubber Ducky', url: 'https://shop.hak5.org/products/usb-rubber-ducky', description: 'Keystroke injection tool from Hak5', tags: ['Hardware'] },
    { title: 'WiFi Pineapple', url: 'https://shop.hak5.org/products/wifi-pineapple', description: 'Wireless auditing platform from Hak5', tags: ['Hardware', 'Networking'] },
    { title: 'Proxmark3', url: 'https://proxmark.com/', description: 'Powerful tool for reading, writing, and analyzing RFID and NFC cards', tags: ['Hardware'] },
    { title: 'HackRF One', url: 'https://greatscottgadgets.com/hackrf/', description: 'Software-defined radio for RF analysis', tags: ['Hardware'] },
  ],
  
  // Cryptography
  'Cryptography': [
    { title: 'CyberChef', url: 'https://gchq.github.io/CyberChef/', description: 'Powerful web tool for encoding, decoding, encryption, and data analysis', tags: ['Cryptography', 'Tools'] },
    { title: 'Ciphey', url: 'https://github.com/Ciphey/Ciphey', description: 'Automated decryption tool using AI and natural language processing', tags: ['Cryptography', 'AI Tools', 'GitHub Repos'] },
    { title: 'John the Ripper', url: 'https://www.openwall.com/john/', description: 'Fast password cracker supporting many hash types', tags: ['Cryptography', 'Tools'] },
    { title: 'Hashcat', url: 'https://hashcat.net/hashcat/', description: 'Advanced password recovery utility', tags: ['Cryptography', 'Tools'] },
    { title: 'CrackStation', url: 'https://crackstation.net/', description: 'Free hash cracking service using massive precomputed tables', tags: ['Cryptography', 'Tools'] },
  ],
  
  // Operating Systems
  'Operating Systems': [
    { title: 'Kali Linux', url: 'https://www.kali.org/', description: 'Debian-based Linux distribution for penetration testing and security auditing', tags: ['Operating Systems', 'Labs'] },
    { title: 'Parrot OS', url: 'https://www.parrotsec.org/', description: 'Security-focused operating system for penetration testing and digital forensics', tags: ['Operating Systems', 'Labs'] },
    { title: 'BlackArch Linux', url: 'https://blackarch.org/', description: 'Arch Linux-based penetration testing distribution', tags: ['Operating Systems', 'Labs'] },
    { title: 'Tails', url: 'https://tails.boum.org/', description: 'Privacy-focused live operating system for anonymity', tags: ['Operating Systems'] },
    { title: 'Qubes OS', url: 'https://www.qubes-os.org/', description: 'Security-oriented operating system using compartmentalization', tags: ['Operating Systems'] },
  ],
  
  // Bug Bounty Platforms
  'Bug Bounty': [
    { title: 'HackerOne', url: 'https://www.hackerone.com/', description: 'Leading bug bounty and vulnerability coordination platform', tags: ['Bug Bounty'] },
    { title: 'Bugcrowd', url: 'https://www.bugcrowd.com/', description: 'Crowdsourced cybersecurity platform for bug bounties', tags: ['Bug Bounty'] },
    { title: 'Intigriti', url: 'https://www.intigriti.com/', description: 'European bug bounty and responsible disclosure platform', tags: ['Bug Bounty'] },
    { title: 'YesWeHack', url: 'https://www.yeswehack.com/', description: 'Bug bounty platform connecting security researchers with organizations', tags: ['Bug Bounty'] },
    { title: 'Synack', url: 'https://www.synack.com/', description: 'Crowdsourced security testing platform with vetted researchers', tags: ['Bug Bounty'] },
  ],
  
  // YouTube Channels
  'YouTube': [
    { title: 'NetworkChuck', url: 'https://www.youtube.com/@NetworkChuck', description: 'Engaging tutorials on networking, cybersecurity, and IT certifications', tags: ['YouTube', 'Learning'] },
    { title: 'The Cyber Mentor', url: 'https://www.youtube.com/@TCMSecurityAcademy', description: 'Penetration testing, ethical hacking, and cybersecurity training', tags: ['YouTube', 'Learning'] },
    { title: 'John Hammond', url: 'https://www.youtube.com/@_JohnHammond', description: 'Practical tutorials on ethical hacking and cybersecurity challenges', tags: ['YouTube', 'Learning'] },
    { title: 'LiveOverflow', url: 'https://www.youtube.com/@LiveOverflow', description: 'Hacking challenges and ethical hacking tutorials', tags: ['YouTube', 'Learning'] },
    { title: 'IppSec', url: 'https://www.youtube.com/@ippsec', description: 'Walkthroughs of Capture The Flag challenges and pentesting', tags: ['YouTube', 'Learning'] },
    { title: 'S4vitar', url: 'https://www.youtube.com/@S4vitar', description: 'Cybersecurity and ethical hacking channel (Spanish)', tags: ['YouTube', 'Learning'] },
    { title: 'HackerSploit', url: 'https://www.youtube.com/@HackerSploit', description: 'In-depth tutorials on ethical hacking and pentesting', tags: ['YouTube', 'Learning'] },
  ],
};

function addCyberSourcesResources() {
  const data = JSON.parse(fs.readFileSync(resourcesFile, 'utf-8'));
  const existingUrls = new Set(data.map(r => r.url.toLowerCase()));
  
  let added = 0;
  let skipped = 0;
  const newResources = [];
  
  // Process all categories
  for (const [category, resources] of Object.entries(cyberSourcesData)) {
    for (const resource of resources) {
      const normalizedUrl = resource.url.toLowerCase();
      
      // Check for duplicates
      if (existingUrls.has(normalizedUrl)) {
        skipped++;
        continue;
      }
      
      // Determine primary category (use first tag or default to category)
      const primaryCategory = resource.tags[0] || category;
      
      // Create new resource
      const newResource = {
        id: data.length + newResources.length + 1,
        title: resource.title,
        url: resource.url,
        description: resource.description,
        category: primaryCategory,
        favicon: '',
        tags: resource.tags,
        lastUpdated: new Date().toISOString(),
        verified: true
      };
      
      // Generate favicon
      try {
        const urlObj = new URL(resource.url);
        newResource.favicon = `${urlObj.protocol}//${urlObj.host}/favicon.ico`;
      } catch {
        newResource.favicon = '';
      }
      
      newResources.push(newResource);
      existingUrls.add(normalizedUrl);
      added++;
    }
  }
  
  // Add new resources to existing data
  data.push(...newResources);
  
  // Sort by category and title
  data.sort((a, b) => {
    if (a.category !== b.category) {
      return a.category.localeCompare(b.category);
    }
    return a.title.localeCompare(b.title);
  });
  
  // Fix IDs
  data.forEach((resource, index) => {
    resource.id = index + 1;
  });
  
  // Save
  fs.writeFileSync(resourcesFile, JSON.stringify(data, null, 2));
  
  console.log(`✅ Added ${added} new resources from CyberSources`);
  console.log(`⏭️  Skipped ${skipped} duplicates`);
  console.log(`📊 Total resources: ${data.length}`);
  
  // Show category breakdown
  const categoryCount = data.reduce((acc, r) => {
    acc[r.category] = (acc[r.category] || 0) + 1;
    return acc;
  }, {});
  
  console.log('📁 Categories:', categoryCount);
}

addCyberSourcesResources();

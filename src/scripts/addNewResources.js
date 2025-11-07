import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const resourcesFile = path.join(__dirname, '../data/resources.json');

// New resources to add
const newResources = {
  labs: [
    {
      title: "Avatao",
      url: "https://avatao.com/",
      description: "Interactive challenges to practice cybersecurity skills with hands-on exercises"
    },
    {
      title: "Crackmes.One",
      url: "https://crackmes.one/",
      description: "Reverse engineering challenges and crackmes to practice binary analysis skills"
    },
    {
      title: "Exploit Exercises",
      url: "https://exploit-exercises.com/",
      description: "Virtual machines and challenges designed to practice security exploits and vulnerabilities"
    },
    {
      title: "Hack Me",
      url: "https://hack.me/",
      description: "Community platform for building, hosting and sharing vulnerable web application code"
    },
    {
      title: "Hack This Site",
      url: "https://www.hackthissite.org/",
      description: "Free training ground for hackers with challenges and an active community forum"
    },
    {
      title: "Hack This!!",
      url: "https://www.hackthis.co.uk/",
      description: "Practice challenges covering cryptography, forensics, JavaScript, SQL, and more"
    },
    {
      title: "Hacker Test",
      url: "http://www.hackertest.net/",
      description: "Challenges focusing on JavaScript, PHP, HTML and creative problem solving"
    },
    {
      title: "LabEx Cybersecurity Labs",
      url: "https://labex.io/learn/cybersecurity",
      description: "Interactive hands-on labs covering penetration testing, ethical hacking, network security, and digital forensics"
    },
    {
      title: "Secure Code Warrior",
      url: "https://portal.securecodewarrior.com/#/intro-splash",
      description: "Security learning resources and challenges for secure coding practices"
    },
    {
      title: "OverTheWire Wargames",
      url: "http://overthewire.org/wargames/",
      description: "War games and challenges for practicing various hacking and security skills"
    }
  ],
  
  blogs: [
    {
      title: "DFIR.blog",
      url: "https://dfir.blog/",
      description: "Digital forensics and incident response blog with technical articles and research"
    },
    {
      title: "The DFIR Report",
      url: "https://thedfirreport.com/",
      description: "Real-world intrusion reports and malware analysis from incident response cases"
    },
    {
      title: "LetsDefend Blog",
      url: "https://letsdefend.io/blog/",
      description: "Blue team security operations and defensive security blog with practical guides"
    },
    {
      title: "Google Project Zero",
      url: "https://googleprojectzero.blogspot.com/",
      description: "Google's team researching zero-day vulnerabilities and publishing detailed security research"
    }
  ],
  
  github: [
    {
      title: "Awesome Cyber Security",
      url: "https://github.com/fabionoth/awesome-cyber-security",
      description: "Curated list of awesome cybersecurity resources, tools, and frameworks"
    },
    {
      title: "Awesome Pentest",
      url: "https://github.com/enaqx/awesome-pentest",
      description: "Collection of penetration testing resources, tools, and learning materials"
    },
    {
      title: "Penetration Testing",
      url: "https://github.com/wtsxDev/Penetration-Testing",
      description: "Comprehensive penetration testing resources and methodologies"
    },
    {
      title: "Penetration Testing Tools",
      url: "https://github.com/mgeeky/Penetration-Testing-Tools",
      description: "Custom penetration testing tools and scripts collection"
    },
    {
      title: "Public Pentesting Reports",
      url: "https://github.com/juliocesarfort/public-pentesting-reports",
      description: "Collection of public penetration testing reports for learning and reference"
    },
    {
      title: "Beginner Network Pentesting",
      url: "https://github.com/hmaverickadams/Beginner-Network-Pentesting",
      description: "Complete guide and resources for beginners in network penetration testing"
    },
    {
      title: "Hacker Roadmap",
      url: "https://github.com/sundowndev/hacker-roadmap",
      description: "Roadmap for aspiring penetration testers and security researchers"
    },
    {
      title: "Learn Website Hacking",
      url: "https://github.com/PacktPublishing/Learn-Website-Hacking-Penetration-Testing-From-Scratch",
      description: "Learn web application penetration testing from scratch with practical examples"
    },
    {
      title: "Awesome Pentest Cheatsheets",
      url: "https://github.com/coreb1t/awesome-pentest-cheat-sheets",
      description: "Collection of penetration testing cheat sheets and quick references"
    },
    {
      title: "Awesome Security",
      url: "https://github.com/sbilly/awesome-security",
      description: "Collection of awesome software, libraries, and resources about security"
    },
    {
      title: "Personal Security Checklist",
      url: "https://github.com/Lissy93/personal-security-checklist",
      description: "Comprehensive personal security and privacy checklist"
    },
    {
      title: "Awesome Cyber Skills",
      url: "https://github.com/joe-shenouda/awesome-cyber-skills",
      description: "Curated list of resources for developing cybersecurity skills"
    },
    {
      title: "Awesome Hacking",
      url: "https://github.com/carpedm20/awesome-hacking",
      description: "Collection of hacking tools, tutorials, and resources"
    },
    {
      title: "Awesome Cyber Security (okhosting)",
      url: "https://github.com/okhosting/awesome-cyber-security",
      description: "Another curated awesome list of cybersecurity resources"
    },
    {
      title: "Awesome Cybersec",
      url: "https://github.com/theredditbandit/awesome-cybersec",
      description: "Comprehensive cybersecurity resources and learning materials"
    },
    {
      title: "Awesome Security (mbcrump)",
      url: "https://github.com/mbcrump/awesome-security",
      description: "Curated list of security resources and tools"
    },
    {
      title: "Awesome Blue Team",
      url: "https://github.com/fabacab/awesome-cybersecurity-blueteam",
      description: "Resources for defensive security and blue team operations"
    },
    {
      title: "Awesome InfoSec",
      url: "https://github.com/onlurking/awesome-infosec",
      description: "Information security resources and learning materials"
    },
    {
      title: "Cybersecurity Resources",
      url: "https://github.com/harisqazi1/Cybersecurity",
      description: "Personal collection of cybersecurity resources and tools"
    },
    {
      title: "NIST Cybersecurity Resources",
      url: "https://www.nist.gov/itl/applied-cybersecurity/nice/resources/online-learning-content",
      description: "National Institute of Standards and Technology official cybersecurity learning resources"
    }
  ]
};

function addResources() {
  // Read existing resources
  const data = JSON.parse(fs.readFileSync(resourcesFile, 'utf-8'));
  
  let addedCount = 0;
  let currentMaxId = Math.max(...data.map(r => r.id || 0), 0);
  
  // Helper to get favicon
  const getFavicon = (url) => {
    try {
      const urlObj = new URL(url);
      return `${urlObj.protocol}//${urlObj.host}/favicon.ico`;
    } catch {
      return '';
    }
  };
  
  // Helper to check if resource exists
  const resourceExists = (url) => {
    return data.some(r => r.url === url);
  };
  
  // Add labs
  newResources.labs.forEach(resource => {
    if (!resourceExists(resource.url)) {
      data.push({
        id: ++currentMaxId,
        title: resource.title,
        url: resource.url,
        description: resource.description,
        category: 'Labs',
        favicon: getFavicon(resource.url),
        tags: [],
        lastUpdated: new Date().toISOString(),
        verified: true
      });
      addedCount++;
    }
  });
  
  // Add blogs
  newResources.blogs.forEach(resource => {
    if (!resourceExists(resource.url)) {
      data.push({
        id: ++currentMaxId,
        title: resource.title,
        url: resource.url,
        description: resource.description,
        category: 'Blogs',
        favicon: getFavicon(resource.url),
        tags: [],
        lastUpdated: new Date().toISOString(),
        verified: true
      });
      addedCount++;
    }
  });
  
  // Add GitHub repos
  newResources.github.forEach(resource => {
    if (!resourceExists(resource.url)) {
      data.push({
        id: ++currentMaxId,
        title: resource.title,
        url: resource.url,
        description: resource.description,
        category: 'GitHub Repos',
        favicon: getFavicon(resource.url),
        tags: [],
        lastUpdated: new Date().toISOString(),
        verified: true
      });
      addedCount++;
    }
  });
  
  // Fix IDs to be sequential
  data.forEach((resource, index) => {
    resource.id = index + 1;
  });
  
  // Sort by category then by title
  data.sort((a, b) => {
    if (a.category !== b.category) {
      return a.category.localeCompare(b.category);
    }
    return a.title.localeCompare(b.title);
  });
  
  // Save
  fs.writeFileSync(resourcesFile, JSON.stringify(data, null, 2));
  
  console.log(`✅ Added ${addedCount} new resources`);
  console.log(`📊 Total resources: ${data.length}`);
  
  // Show category breakdown
  const categoryCount = data.reduce((acc, r) => {
    acc[r.category] = (acc[r.category] || 0) + 1;
    return acc;
  }, {});
  
  console.log('📁 Categories:', categoryCount);
}

addResources();

const fs = require('fs');
const pdfParse = require('pdf-parse');
const mammoth = require('mammoth');

class ResumeParser {
  async parseResume(filePath, mimeType) {
    try {
      let text = '';
      
      if (mimeType === 'application/pdf') {
        const dataBuffer = fs.readFileSync(filePath);
        const pdfData = await pdfParse(dataBuffer);
        text = pdfData.text;
      } else if (mimeType === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
        const result = await mammoth.extractRawText({ path: filePath });
        text = result.value;
      }
      
      // Parse text to extract structured data
      const parsedData = this.extractInformation(text);
      return parsedData;
    } catch (error) {
      console.error('Resume parsing error:', error);
      throw new Error('Failed to parse resume');
    }
  }

  extractInformation(text) {
    const data = {
      name: '',
      email: '',
      phone: '',
      location: '',
      summary: '',
      skills: [],
      experience: [],
      education: [],
      languages: [],
      certifications: [],
    };

    // Extract email
    const emailRegex = /[\w.-]+@[\w.-]+\.[\w.-]+/g;
    const emails = text.match(emailRegex);
    if (emails && emails.length > 0) {
      data.email = emails[0];
    }

    // Extract phone (basic pattern)
    const phoneRegex = /(\+\d{1,3}[-.]?)?\(?\d{3}\)?[-.]?\d{3}[-.]?\d{4}/g;
    const phones = text.match(phoneRegex);
    if (phones && phones.length > 0) {
      data.phone = phones[0];
    }

    // Extract name (usually first few lines)
    const lines = text.split('\n');
    for (let i = 0; i < Math.min(5, lines.length); i++) {
      const line = lines[i].trim();
      if (line.length > 0 && line.length < 50 && !line.includes('@') && !line.match(phoneRegex)) {
        data.name = line;
        break;
      }
    }

    // Extract skills (common tech skills)
    const commonSkills = [
      'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'Angular', 'Vue.js',
      'MongoDB', 'MySQL', 'PostgreSQL', 'AWS', 'Docker', 'Kubernetes', 'Git',
      'HTML', 'CSS', 'TypeScript', 'PHP', 'Ruby', 'Swift', 'Kotlin', 'Flutter',
      'Machine Learning', 'AI', 'Data Science', 'DevOps', 'Agile', 'Scrum'
    ];
    
    const skillsFound = [];
    commonSkills.forEach(skill => {
      if (text.toLowerCase().includes(skill.toLowerCase())) {
        skillsFound.push(skill);
      }
    });
    data.skills = skillsFound;

    // Extract experience section
    const experienceRegex = /(?:experience|work history|employment)[\s\S]*?(?=education|skills|projects|certifications|$)/i;
    const experienceMatch = text.match(experienceRegex);
    if (experienceMatch) {
      const expText = experienceMatch[0];
      const lines = expText.split('\n');
      let currentExp = null;
      
      for (const line of lines) {
        if (line.match(/\d{4}\s*[-–]\s*\d{4}|present|current/i)) {
          if (currentExp) data.experience.push(currentExp);
          currentExp = { title: '', company: '', description: '' };
        } else if (currentExp && line.trim().length > 0) {
          if (!currentExp.title && line.length < 50) {
            currentExp.title = line.trim();
          } else if (currentExp.title && !currentExp.company && line.length < 50) {
            currentExp.company = line.trim();
          } else {
            currentExp.description += line.trim() + ' ';
          }
        }
      }
      if (currentExp) data.experience.push(currentExp);
    }

    // Extract education
    const educationRegex = /(?:education|academic)[\s\S]*?(?=experience|skills|certifications|$)/i;
    const educationMatch = text.match(educationRegex);
    if (educationMatch) {
      const eduText = educationMatch[0];
      const lines = eduText.split('\n');
      let currentEdu = null;
      
      for (const line of lines) {
        if (line.match(/bachelor|master|phd|degree|diploma/i)) {
          if (currentEdu) data.education.push(currentEdu);
          currentEdu = { degree: line.trim(), institution: '', year: '' };
        } else if (currentEdu && line.trim().length > 0) {
          if (!currentEdu.institution && line.length < 60) {
            currentEdu.institution = line.trim();
          } else if (line.match(/\d{4}/)) {
            currentEdu.year = line.match(/\d{4}/)[0];
          }
        }
      }
      if (currentEdu) data.education.push(currentEdu);
    }

    // Extract summary
    const summaryRegex = /(?:summary|profile|about me)[\s\S]*?(?=experience|education|skills|$)/i;
    const summaryMatch = text.match(summaryRegex);
    if (summaryMatch) {
      data.summary = summaryMatch[0].replace(/^(?:summary|profile|about me)/i, '').trim().substring(0, 500);
    }

    return data;
  }
}

module.exports = new ResumeParser();
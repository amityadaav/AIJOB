class JobMatcher {
  async calculateFitScore(resume, job) {
    try {
      let scores = {
        skills: 0,
        experience: 0,
        education: 0,
        location: 0,
      };
      
      // Skills match (40% weight)
      if (resume.skills && job.skills) {
        const resumeSkillsLower = resume.skills.map(s => s.toLowerCase());
        const jobSkillsLower = job.skills.map(s => s.toLowerCase());
        
        const matchingSkills = resumeSkillsLower.filter(skill => 
          jobSkillsLower.includes(skill)
        );
        
        scores.skills = jobSkillsLower.length > 0 
          ? (matchingSkills.length / jobSkillsLower.length) * 100 
          : 0;
      }
      
      // Experience match (30% weight)
      if (resume.experience && job.experience) {
        const yearsOfExperience = this.calculateYearsOfExperience(resume.experience);
        const requiredYears = this.parseYearsRequirement(job.experience);
        
        if (requiredYears > 0) {
          scores.experience = Math.min((yearsOfExperience / requiredYears) * 100, 100);
        } else {
          scores.experience = 70; // Default if no specific requirement
        }
      } else {
        scores.experience = 50;
      }
      
      // Education match (20% weight)
      if (resume.education && resume.education.length > 0) {
        const highestDegree = this.getHighestDegree(resume.education);
        const requiredDegree = this.extractDegreeRequirement(job);
        
        scores.education = this.matchEducationLevel(highestDegree, requiredDegree);
      } else {
        scores.education = 40;
      }
      
      // Location match (10% weight)
      if (resume.location && job.location) {
        scores.location = resume.location.toLowerCase().includes(job.location.toLowerCase()) ? 100 : 50;
      } else {
        scores.location = 50;
      }
      
      // Calculate weighted score
      const overall = (
        scores.skills * 0.4 +
        scores.experience * 0.3 +
        scores.education * 0.2 +
        scores.location * 0.1
      );
      
      return {
        overall: Math.round(overall),
        breakdown: scores,
        recommendations: this.generateRecommendations(scores, resume, job),
      };
    } catch (error) {
      console.error('Job matching error:', error);
      return { overall: 50, breakdown: {}, recommendations: [] };
    }
  }
  
  async findMatchingJobs(resume, jobs) {
    const matches = [];
    
    for (const job of jobs) {
      const fitScore = await this.calculateFitScore(resume, job);
      matches.push({
        job,
        matchScore: fitScore.overall,
        breakdown: fitScore.breakdown,
        recommendations: fitScore.recommendations,
      });
    }
    
    // Sort by match score descending
    matches.sort((a, b) => b.matchScore - a.matchScore);
    
    return matches;
  }
  
  calculateYearsOfExperience(experience) {
    let totalYears = 0;
    
    for (const exp of experience) {
      if (exp.startDate && exp.endDate && !exp.current) {
        const start = new Date(exp.startDate);
        const end = new Date(exp.endDate);
        const years = (end - start) / (1000 * 60 * 60 * 24 * 365);
        totalYears += years;
      } else if (exp.startDate && exp.current) {
        const start = new Date(exp.startDate);
        const now = new Date();
        const years = (now - start) / (1000 * 60 * 60 * 24 * 365);
        totalYears += years;
      }
    }
    
    return Math.round(totalYears);
  }
  
  parseYearsRequirement(experienceText) {
    const match = experienceText.match(/(\d+)\+?\s*(?:-|to)?\s*(\d+)?\s*years?/i);
    if (match) {
      if (match[2]) {
        return (parseInt(match[1]) + parseInt(match[2])) / 2;
      }
      return parseInt(match[1]);
    }
    return 0;
  }
  
  getHighestDegree(education) {
    const degreeLevels = {
      'phd': 5,
      'doctorate': 5,
      'master': 4,
      'mba': 4,
      'bachelor': 3,
      'associate': 2,
      'diploma': 1,
      'certificate': 0,
    };
    
    let highestLevel = 0;
    let highestDegree = '';
    
    for (const edu of education) {
      const degreeLower = edu.degree.toLowerCase();
      for (const [degree, level] of Object.entries(degreeLevels)) {
        if (degreeLower.includes(degree) && level > highestLevel) {
          highestLevel = level;
          highestDegree = degree;
        }
      }
    }
    
    return highestDegree;
  }
  
  extractDegreeRequirement(job) {
    const description = `${job.description} ${job.requirements?.join(' ')}`.toLowerCase();
    
    if (description.includes('phd') || description.includes('doctorate')) return 'phd';
    if (description.includes('master')) return 'master';
    if (description.includes('bachelor')) return 'bachelor';
    if (description.includes('associate')) return 'associate';
    
    return 'none';
  }
  
  matchEducationLevel(candidateDegree, requiredDegree) {
    const levels = {
      'phd': 100,
      'master': 90,
      'bachelor': 80,
      'associate': 70,
      'diploma': 60,
      'certificate': 50,
      'none': 40,
    };
    
    if (requiredDegree === 'none') return 100;
    
    const candidateLevel = levels[candidateDegree] || 40;
    const requiredLevel = levels[requiredDegree] || 80;
    
    return Math.min((candidateLevel / requiredLevel) * 100, 100);
  }
  
  generateRecommendations(scores, resume, job) {
    const recommendations = [];
    
    if (scores.skills < 60) {
      const missingSkills = job.skills?.filter(skill => 
        !resume.skills?.some(rs => rs.toLowerCase() === skill.toLowerCase())
      ) || [];
      
      if (missingSkills.length > 0) {
        recommendations.push(`Consider developing these skills: ${missingSkills.slice(0, 3).join(', ')}`);
      }
    }
    
    if (scores.experience < 50) {
      recommendations.push('Gain more experience through internships, freelance work, or personal projects');
    }
    
    if (scores.education < 60) {
      recommendations.push('Consider online courses or certifications to strengthen your education section');
    }
    
    return recommendations;
  }
}

module.exports = new JobMatcher();
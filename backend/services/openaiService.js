const openai = require('../config/openai');

class OpenAIService {
  async analyzeResume(resumeData) {
    try {
      const prompt = `Analyze this resume and provide:
1. Overall assessment
2. Strengths (3-5 points)
3. Areas for improvement (3-5 points)
4. Suggested job roles based on experience
5. Missing key skills for software development roles

Resume data:
${JSON.stringify(resumeData, null, 2)}`;

      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are an expert resume analyzer and career coach." },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 800,
      });

      return {
        analysis: response.choices[0].message.content,
        timestamp: new Date(),
      };
    } catch (error) {
      console.error('OpenAI analysis error:', error);
      throw new Error('Failed to analyze resume with AI');
    }
  }

  async improveResumeContent(content, section) {
    try {
      const prompt = `Improve this ${section} section of a resume. Make it more professional, impactful, and ATS-friendly. Use strong action verbs and quantify achievements where possible.

Original ${section}:
${content}

Provide improved version:`;

      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are an expert resume writer and career coach." },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 600,
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI improvement error:', error);
      throw new Error('Failed to improve resume content');
    }
  }

  async generateJobDescription(title, company, requirements) {
    try {
      const prompt = `Generate a professional job description for a ${title} position at ${company}.

Requirements provided:
${requirements}

Include:
- Job summary
- Key responsibilities (5-7 points)
- Required qualifications (5-7 points)
- Preferred qualifications (3-5 points)
- Benefits (3-5 points)

Make it engaging and realistic.`;

      const response = await openai.chat.completions.create({
        model: "gpt-3.5-turbo",
        messages: [
          { role: "system", content: "You are an expert HR professional and job description writer." },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        max_tokens: 1000,
      });

      return response.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI job description error:', error);
      throw new Error('Failed to generate job description');
    }
  }
}

module.exports = new OpenAIService();
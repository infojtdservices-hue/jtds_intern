
import { GoogleGenAI } from "@google/genai";

export class GeminiService {
  private ai: GoogleGenAI;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  }

  /**
   * Generates a professional cover letter suggestion.
   * Uses Flash for speed.
   */
  async generateCoverLetterHelp(internshipTitle: string, internshipDescription: string, candidateProfile: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `I am applying for the following internship:
        Title: ${internshipTitle}
        Description: ${internshipDescription}
        
        My Profile: ${candidateProfile}
        
        Please provide a professional and compelling cover letter draft. Be concise but impactful.`,
        config: {
          temperature: 0.7,
        },
      });
      return response.text || "Sorry, I couldn't generate a suggestion at this time.";
    } catch (error) {
      console.error("Gemini Error:", error);
      return "AI Assistant is currently unavailable.";
    }
  }

  /**
   * Summarizes internship requirements.
   * Uses Flash for fast extraction.
   */
  async summarizeInternship(description: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Summarize the following internship description into 3 key bullet points of responsibilities and 2 key requirements:
        
        ${description}`,
      });
      return response.text || description;
    } catch (error) {
      return description;
    }
  }

  /**
   * Generates mentor feedback for a submission.
   * Uses Pro for nuanced reasoning.
   */
  async generateMentorFeedback(submissionTitle: string, submissionUrl: string, internshipTitle: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `As a mentor for the "${internshipTitle}" internship, provide constructive, encouraging, and detailed feedback for an intern's submission.
        Submission Title: ${submissionTitle}
        Submission Reference: ${submissionUrl}
        
        Give 2 specific strengths and 1 area for improvement. Keep the tone professional and inspiring.`,
        config: {
          thinkingConfig: { thinkingBudget: 2000 }
        }
      });
      return response.text || "The submission looks good. Keep up the hard work!";
    } catch (error) {
      return "Excellent effort on this assignment.";
    }
  }

  /**
   * Provides interview coaching tips.
   * Uses Pro for complex career advice.
   */
  async getInterviewCoaching(role: string, domain: string): Promise<string> {
    try {
      const response = await this.ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `The user is preparing for an interview for the role of "${role}" in the "${domain}" domain. 
        Suggest 3 common interview questions and the 'ideal' focus points for answers.`,
        config: {
          thinkingConfig: { thinkingBudget: 2000 }
        }
      });
      return response.text || "Be prepared to discuss your technical projects and teamwork experience.";
    } catch (error) {
      return "Focus on your strengths and project contributions.";
    }
  }
}

export const geminiService = new GeminiService();

import httpService from "../../utilities/api";
import type { EvaluationResponse, InterviewResponse } from "./interview-simulator.model";

const INTERVIEW_SOURCE_URL = "http://localhost:8080/api/interview";

export class InterviewSimulatorService {
    
    public async startInterview(role: string, difficulty: string, skills: string[]): Promise<InterviewResponse> {
        const sessionId = crypto.randomUUID();
        const body = {
            role,
            difficulty,
            keywords: skills
        };
        const response = await httpService.post<InterviewResponse>(`${INTERVIEW_SOURCE_URL}/${sessionId}/start`, body);
        return response.data;
    }   

    public async sendAnswer(role: string, difficulty: string, skills: string[], question: string, answer: string, sessionId: string): Promise<EvaluationResponse> {
        const response = await httpService.post<EvaluationResponse>(`${INTERVIEW_SOURCE_URL}/${sessionId}/answer`, { role, difficulty, keywords: skills, question, answer });
        return response.data;
    }  
    
    public async endInterview(sessionId: string): Promise<{overallScore: number, strengths: string[], weaknesses: string[], improvementTips: string[], finalVerdict: string }> {
        const response = await httpService.post(`${INTERVIEW_SOURCE_URL}/${sessionId}/report`);
        return response.data;
    }
}
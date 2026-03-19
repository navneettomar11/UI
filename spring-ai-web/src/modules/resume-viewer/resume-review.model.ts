export interface ResumeReview {
    overallScore: number,
    strengths: string[],
    weaknesses: string[],
    missingKeywords: string[],
    suggestions: string[],
    summary: string
}
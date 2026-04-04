export interface InterviewResponse {
    question: string;
    sessionId: string;
    questionNumber: number;
}

export interface EvaluationResponse {
    nextQuestion: string;
    userAnswer: string;
    feedback: string;
    score: number;
    correctAnswer: string;
}
import FormData from 'form-data';
import type { ResumeReview } from "./resume-review.model";
import httpService from '../../utilities/api';

export default class ResumeReviewerService {

    private readonly MAX_SIZE_MB = 5;

    private readonly ALLOWED_FILE_EXTENSIONS = [
        ".pdf",
        ".doc",
        ".docx"
    ];

    private readonly RESUMER_REVIEW_API_URL = "http://localhost:7090/resume/review";


    public validateFile(file: File): string | null {
        if (file.size > this.MAX_SIZE_MB * 1024 * 1024) {
            return `File "${file.name}" exceeds the maximum size of ${this.MAX_SIZE_MB} MB.`;
        }
        const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
        if (!this.ALLOWED_FILE_EXTENSIONS.includes(fileExtension)) {
            return `File "${file.name}" has an unsupported extension. Please upload a PDF, DOC, or DOCX file.`;
        }
        return null; // No error
    }

    public async reviewResume(file: File, targetRole: string): Promise<ResumeReview> {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('targetRole ', targetRole);  
        try {
            const response = await httpService.post<ResumeReview>(this.RESUMER_REVIEW_API_URL, formData, {
                headers: { ...formData.getHeaders}            
            });
            return response.data; // Assuming the backend returns a JSON object with the review results
        } catch (error) {
            console.error('Error reviewing resume:', error);
            throw error; // Rethrow the error to be handled by the caller
        }
    }

}
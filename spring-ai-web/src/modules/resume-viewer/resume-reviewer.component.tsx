import { useState } from "react";
import { Card, Container, Alert, Form, Button, Col, Row, Tabs, Tab, Badge } from "react-bootstrap";
import ResumeReviewerService from "./resume-reviewer.service";
import type { ResumeReview } from "./resume-review.model";
import ScoreChart from "../../components/score-card.component";

const resumeReviewerService = new ResumeReviewerService();

export const ResumeReviewerComponent: React.FC = () => {
    const [error, setError] = useState<string>("");
    const [file, setFile] = useState<File | null>(null);
    const [targetRole, setTargetRole] = useState<string>("");
    const [reviewResult, setReviewResult] = useState<ResumeReview | null>(null);

    const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setError("");
        const file = event.target.files?.[0] || null;   
        const validationError = resumeReviewerService.validateFile(file as File);
        if (validationError) {
            setError(validationError);
            setFile(null);
        } else {
            setFile(file);
        }
    };

    const handleTargetRoleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setTargetRole(event.target.value);
    };

    const handleUpload = async () => {
        // Implement the upload logic here (e.g., send files to backend)
        try {
            const result = await resumeReviewerService.reviewResume(file as File, targetRole);
            setReviewResult(result);
        } catch (error) {
            setError('Error reviewing resume:' + (error as Error)?.message || 'Unknown error'  );
        }
    };

    return (
        <Container fluid className="p-3">
            <Card className="p-4 shadow">
                <Card.Header>
                    <h2 className="mb-0">📄 Resume Reviewer</h2>
                    
                </Card.Header>
                <Card.Body>
                    <p>This is the Resume Reviewer page. Here you can upload your resume and get feedback on how to improve it.</p>
                    {error && <Alert variant="danger">{error}</Alert>}
                    <Container>
                        <Row  className="mt-4">
                            <Col>
                                <Form>
                                    <Form.Group controlId="formFile" className="mb-3">
                                        <Form.Label>Upload Resume</Form.Label>
                                        <Form.Control
                                        type="file"
                                        onChange={handleFileChange}
                                        />
                                    </Form.Group>
                                    <Form.Group controlId="formTargetRole" className="mb-3">
                                        <Form.Label>Target Role</Form.Label>
                                        <Form.Control
                                        type="text"
                                        placeholder="Enter the role you're applying for"
                                        onChange={handleTargetRoleChange}
                                        />
                                    </Form.Group>
                                    <Button variant="primary" onClick={handleUpload}>
                                        Submit
                                    </Button>
                                </Form>
                            </Col>
                        </Row>
                        <Row className="mt-4">    
                            <Col>
                                <h4>Review Your Resume</h4>
                                <p>Here you can review the feedback on your resume.</p>
                                <Tabs>
                                    <Tab eventKey="summary" title="Summary">
                                        <Container className="mt-3">    
                                            <Row>
                                                <Col>
                                                    <h5 className="mt-2">Overall ATS Score</h5>
                                                    <p className="text-center"><ScoreChart score={reviewResult?.overallScore ?? 0} /></p>
                                                    
                                                </Col>
                                                <Col>
                                                    <h5 className="mt-2">Summary</h5>
                                                    <p>{reviewResult?.summary ?? 'N/A'}</p>
                                                </Col>
                                            </Row>
                                        </Container>
                                    </Tab>
                                    <Tab eventKey="strengths" title="Strengths">
                                        <h5 className="mt-2">Strengths</h5>
                                        <p>These are the strengths of your resume based on the target role:</p>
                                        <ul>
                                            {reviewResult?.strengths.map((strength, index) => (
                                                <li key={index}>{strength}</li> 
                                            )) ?? <li>N/A</li>}
                                        </ul>
                                    </Tab>
                                    <Tab eventKey="weaknesses" title="Weaknesses">
                                        <h5 className="mt-2">Weaknesses</h5>
                                        <p>These are the weaknesses of your resume based on the target role:</p>
                                        <ul>
                                            {reviewResult?.weaknesses.map((weakness, index) => (
                                                <li key={index}>{weakness}</li>
                                            )) ?? <li>N/A</li>}
                                        </ul>
                                    </Tab>
                                    <Tab eventKey="missingKeywords" title="Missing Keywords">
                                        <h5 className="mt-2">Missing Keywords</h5>
                                        <p>There are some keywords that are important for the target role but are missing from your resume:</p>
                                        <p>        
                                            {reviewResult?.missingKeywords.map((keyword, index) => (
                                                <Badge key={index} bg="info" className="me-2">
                                                    {keyword}
                                                </Badge>
                                            ))}
                                        </p>
                                    </Tab>
                                    <Tab eventKey="suggestions" title="Suggestions">
                                        <h5 className="mt-2">Suggestions</h5>
                                        <p>Here are some suggestions to improve your resume:</p>
                                        <ul>
                                            {reviewResult?.suggestions.map((suggestion, index) => (
                                                <li key={index}>{suggestion}</li>
                                            )) ?? <li>N/A</li>}
                                        </ul>
                                    </Tab>
                                
                                </Tabs>
                            </Col>
                        </Row>
                    </Container>
                 </Card.Body>
            </Card>
        </Container>
    );
}   
import { useRef, useState } from "react";
import { Alert, Badge, Button, Card, Col, Container, Form, Row } from "react-bootstrap";
import { InterviewSimulatorService } from "./interview-simulator.service";
import { TagInput } from "../../components/tag-input.component";

type ScreenType = 'INTERVIEW' | 'EVALUATION' | 'REPORT';

const interviewSimulatorService = new InterviewSimulatorService();


export const InterviewSimulatorComponent = () => {
    const [screen, setScreen] = useState<ScreenType>('INTERVIEW');
    const [role, setRole] = useState<string>("");
    const [noOfQuestions, setNoOfQuestions] = useState<number>(1);
    const [difficulty, setDifficulty] = useState<string>("");
    const [answer, setAnswer] = useState("");
    const [chat, setChat] = useState<string[]>([]);
    const [streamText, setStreamText] = useState("");
    const [skills, setSkills] = useState<string[]>([]);
    const [score, setScore] = useState<number | null>(null);
    const [error, setError] = useState<string>("");
    const [quesCounter, setQuesCounter] = useState<number>(0);
    const [strengths, setStrengths] = useState<string[]>([]);
    const [weaknesses, setWeaknesses] = useState<string[]>([]);
    const [improvementTips, setImprovementTips] = useState<string[]>([]);
    const [finalVerdict, setFinalVerdict] = useState<string>("");

    const sessionId = useRef<string>(crypto.randomUUID());

    const validateInputs = (): boolean => {
        setError("");
        if (!role) {
            setError("Please select a role.");
            return false;
        }
        if (!difficulty) {
            setError("Please select a difficulty level.");
            return false;
        }
        if (skills.length === 0) {
            setError("Please add at least one skill.");
            return false;
        }

        if(noOfQuestions <= 0) {
            setError("Please enter a valid number of questions.");
            return false;
        }  

        return true;
    };
    
    const startInterview = async() => {
        if (!validateInputs()) {
            return;
        }

        try {
            const response = await interviewSimulatorService.startInterview(role, difficulty, skills);
            sessionId.current = response.sessionId;
            setChat([`🤖 AI: ${response.question}`]);
            setScreen('EVALUATION');
            setQuesCounter(1);
        } catch (error) {
            setError("Error starting interview." + (error instanceof Error ? error.message : "Unknown error"));
        }
    };

    const sendAnswer = async () => {
        if (!validateInputs()) {
            return;
        }

        if (!answer) {
            setError("Please enter an answer before sending.");
            return;
        };

        try {
            const response = await interviewSimulatorService.sendAnswer(role, difficulty, skills, chat[chat.length - 1], answer, sessionId.current);
            setChat(prev => [...prev, `🧑 You: ${answer}`]);
            setStreamText(response.nextQuestion);
            setScore(response.score);
            setAnswer("");
            setQuesCounter(prev => prev + 1);
            if (quesCounter > noOfQuestions) {
                const interviewReport = await interviewSimulatorService.endInterview(sessionId.current);
                setScreen('REPORT');
                setScore(interviewReport.overallScore);
                setStrengths(interviewReport.strengths);
                setWeaknesses(interviewReport.weaknesses);
                setImprovementTips(interviewReport.improvementTips);
                setFinalVerdict(interviewReport.finalVerdict);
                return;
            }
        } catch (error) {
            setError("Error sending answer." + (error instanceof Error ? error.message : "Unknown error"));
        }

    };

    return (
        <Container fluid className="p-3">
            {error && <Alert variant="danger">{error}</Alert>}
            {screen === 'INTERVIEW' && (
                <Card className="p-4 shadow">
                    <Card.Header>
                        <h2 className="mb-0">🤖 Interview Simulator</h2>
                    </Card.Header>
                    <Card.Body>
                        <Form>
                            <Row className="mb-3 align-items-end">
                                <Form.Group as={Col} md={6} controlId="formRole" className="mb-3">
                                    <Form.Label>Choose Role</Form.Label>
                                    <Form.Select
                                        value={role}
                                        onChange={(e) => setRole(e.target.value)}>
                                        <option value="">Select a role</option>
                                        <option value="Software Engineer">Software Engineer</option>
                                        <option value="Senior Software Engineer">Senior Software Engineer</option>
                                        <option value="Data Scientist">Data Scientist</option>
                                        <option value="Machine Learning Engineer">Machine Learning Engineer</option>
                                        <option value="DevOps Engineer">DevOps Engineer</option>
                                        <option value="QA Engineer">QA Engineer</option>
                                        <option value="Solution Architect">Solution Architect</option>
                                        <option value="Enterprise Architect">Enterprise Architect</option>
                                        <option value="Product Owner">Product Owner</option>
                                        <option value="Product Manager">Product Manager</option>
                                        <option value="Designer">Designer</option>
                                    </Form.Select>
                                </Form.Group>
                                <Form.Group as={Col} md={6} controlId="difficultyLevel" className="mb-3">
                                    <Form.Label>Difficulty Level</Form.Label>
                                    <Form.Select
                                        value={difficulty}
                                        onChange={(e) => setDifficulty(e.target.value)}
                                    >
                                        <option value="">Select a level</option>
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                    </Form.Select>
                                </Form.Group>
                                <Form.Group as={Col} md={6} controlId="numOfQuestions" className="mb-3">
                                    <Form.Label>Number of Questions</Form.Label>
                                    <Form.Control 
                                        value={noOfQuestions}
                                        onChange={(e) => setNoOfQuestions(Number(e.target.value))}
                                        placeholder="Enter number of questions"
                                        type="number"
                                    />
                                </Form.Group>
                                <Form.Group as={Col} md={6} controlId="skills" className="mb-3">
                                    <TagInput  label="Skills"
                                        placeholder="Add a skill..."
                                        value={skills}
                                        onChange={setSkills}
                                        maxTags={10}
                                    />
                                </Form.Group>
                            </Row>
                            <Row>
                                <Col md={2}>
                                    <Button onClick={() => startInterview()} className="w-100">
                                        Start Interview 
                                    </Button>
                                </Col>
                            </Row>
                        </Form>
                    </Card.Body>
                </Card>
            )}
            { screen === 'EVALUATION' && (
                <Card className="p-4 shadow">
                    <Card.Body>
                        <Container className="p-4 shadow">
                            <Row className="mb-3">
                            <Col>
                                <Card className="p-4 shadow">
                                    <Card.Header>
                                        <h3 className="mb-0">🤖 AI Interviewer</h3>
                                    </Card.Header>
                                    <Card.Body style={{ height: "60vh", overflowY: "auto" }}>
                                        {chat.map((msg, idx) => (
                                            <div key={idx} className="mb-2">{msg}</div>
                                        ))}
                                        {streamText && (
                                            <div>
                                            🤖 AI: {streamText}
                                            </div>
                                        )}
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                        <Row className="mt-3">
                            <Col md={10}>
                                <Form.Control
                                    value={answer}
                                    onChange={(e) => setAnswer(e.target.value)}
                                    placeholder="Type your answer..."
                                />
                            </Col>
                            <Col md={2}>
                                <Button onClick={sendAnswer}  className="w-100">
                                    Send
                                </Button>
                            </Col>
                        </Row>
                    </Container>
                </Card.Body>
            </Card>
        )}
        {screen === 'REPORT' && (
            <Card className="p-4 shadow">
                <Card.Header>
                    <h3 className="mb-0">📊 Interview Report</h3>
                </Card.Header>
                <Card.Body>
                    <h5>Overall Score</h5>
                    <Badge bg={score !== null && score > 7 ? "success" : "warning"}>
                        {score}/10
                    </Badge>
                    <h5 className="mt-3">Strengths</h5>
                    <ul>
                        {strengths.map((strength, idx) => (
                            <li key={idx}>{strength}</li>
                        ))}
                    </ul>
                    <h5 className="mt-3">Weaknesses</h5>
                    <ul>
                        {weaknesses.map((weakness, idx) => (
                            <li key={idx}>{weakness}</li>
                        ))}
                    </ul>
                    <h5 className="mt-3">Improvement Tips</h5>
                    <ul>
                        {improvementTips.map((tip, idx) => (
                            <li key={idx}>{tip}</li>
                        ))}
                    </ul>
                    <h5 className="mt-3">Final Verdict</h5>
                    <p>{finalVerdict}</p>
                </Card.Body>
            </Card>
        )}
        </Container>
    );
}
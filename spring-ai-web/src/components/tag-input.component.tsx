import { useState } from "react";
import { Badge, Form, InputGroup } from "react-bootstrap";

type TagInputProps = {
    label?: string;
    placeholder?: string;
    onChange: (tags: string[]) => void;
    value?: string[];
    maxTags?: number;
}


export const TagInput: React.FC<TagInputProps> = ({ label, placeholder, onChange, value = [], maxTags }) => {
    const [input, setInput] = useState("");
    const [tags, setTags] = useState<string[]>(value);

    const addTag = () => {
        const trimmedValue = input.trim();
        if (trimmedValue && !tags.includes(trimmedValue) && (!maxTags || tags.length < maxTags)) {
            const newTags = [...tags, trimmedValue];
            setTags(newTags);
            onChange(newTags);
        }
        setInput("");
    };

    const removeTag = (index: number) => {
        const newTags = tags.filter((_, i) => i !== index);
        setTags(newTags);
        onChange(newTags);
    };

    const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Enter") {
            e.preventDefault();
            addTag();
        } else if (e.key === "Backspace" && !input) {
            removeTag(tags.length - 1);
        }
    };

    return ( 
        <Form.Group>
            {label && <Form.Label>{label}</Form.Label>}
            <InputGroup className="flex-wrap border rounded p-2">
            {tags.map((tag, index) => (
                <Badge
                    bg="primary"
                    key={index}
                    className="me-2 mb-2 d-flex align-items-center"
                >
                    {tag}
                    <span
                    onClick={() => removeTag(index)}
                    style={{ cursor: "pointer", marginLeft: "8px" }}
                    >
                    ×
                    </span>
                </Badge>
            ))}
                <Form.Control
                type="text"
                value={input}
                placeholder={placeholder}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                className="border-0 shadow-none flex-grow-1"
                />
            </InputGroup>
        </Form.Group>
    );
}   
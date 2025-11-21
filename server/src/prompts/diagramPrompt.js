const createDiagramPrompt = (conversationHistory) => {
  return `Based on our conversation about the workflow automation, generate a Mermaid.js flowchart diagram.

Requirements:
- Use "graph TD" for top-down flow
- Include all major steps discussed
- Show decision points with diamond shapes (e.g., "{Decision?}")
- Use descriptive labels for each node
- Include data flow between systems
- Add swim lanes if multiple systems are involved
- Use appropriate shapes: rectangles for processes, diamonds for decisions, parallelograms for data

Output ONLY the Mermaid code, starting with \`\`\`mermaid and ending with \`\`\`.

Example format:
\`\`\`mermaid
graph TD
    A[Start: Lead Capture] --> B{Has Email?}
    B -->|Yes| C[Add to CRM]
    B -->|No| D[Request Email]
    C --> E[Send Welcome Email]
    E --> F[Tag as New Lead]
    F --> G[End]
\`\`\`

Now generate the diagram for the workflow we discussed.`;
};

module.exports = { createDiagramPrompt };

class ScratchAI {
    constructor() {
        // This stores the API key temporarily in memory while the project runs
        this.apiKey = '';
    }

    getInfo() {
        return {
            id: 'scratchai',
            name: 'AI & Machine Learning',
            color1: '#5C2D91', // Tech Purple
            color2: '#4B2375',
            blocks: [
                {
                    opcode: 'setKey',
                    blockType: Scratch.BlockType.COMMAND,
                    text: 'set AI API Key to [KEY]',
                    arguments: {
                        KEY: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'paste-key-here'
                        }
                    }
                },
                {
                    opcode: 'askAI',
                    blockType: Scratch.BlockType.REPORTER,
                    text: 'ask AI [PROMPT]',
                    arguments: {
                        PROMPT: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'Tell me a funny joke about a cat.'
                        }
                    }
                }
            ]
        };
    }

    // Stores the user's API Key
    setKey(args) {
        this.apiKey = args.KEY;
    }

    // Sends the prompt to the AI and waits for the reply
    async askAI(args) {
        if (!this.apiKey || this.apiKey === 'paste-key-here') {
            return 'Error: Please set a valid API key first!';
        }

        try {
            // Standard fetch call to an AI endpoint
            const response = await fetch('https://api.openai.com/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    model: 'gpt-4o-mini', // Lightweight, fast model
                    messages: [{ role: 'user', content: args.PROMPT }],
                    temperature: 0.7
                })
            });

            const data = await response.json();
            
            // Extract the text reply from the AI's data structure
            if (data.choices && data.choices[0]) {
                return data.choices[0].message.content;
            } else {
                return 'Error: AI returned an empty response.';
            }
        } catch (error) {
            return `Error connecting to AI: ${error.message}`;
        }
    }
}

// Register the custom AI extension
Scratch.extensions.register(new ScratchAI());

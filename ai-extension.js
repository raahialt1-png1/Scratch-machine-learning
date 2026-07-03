class ScratchGroqAI {
    constructor() {
        // This stores the Groq API key temporarily in memory
        this.apiKey = '';
    }

    getInfo() {
        return {
            id: 'scratchgroq',
            name: 'Groq AI Speed',
            color1: '#f5511d', // Groq Orange-Red Theme
            color2: '#d44113',
            blocks: [
                {
                    opcode: 'setKey',
                    blockType: Scratch.BlockType.COMMAND,
                    text: 'set Groq API Key to [KEY]',
                    arguments: {
                        KEY: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'paste-gsk-key-here'
                        }
                    }
                },
                {
                    opcode: 'askGroq',
                    blockType: Scratch.BlockType.REPORTER,
                    text: 'ask Groq AI [PROMPT]',
                    arguments: {
                        PROMPT: {
                            type: Scratch.ArgumentType.STRING,
                            defaultValue: 'Give me a fast, 1-sentence space fact.'
                        }
                    }
                }
            ]
        };
    }

    // Stores the user's Groq API Key
    setKey(args) {
        this.apiKey = args.KEY;
    }

    // Sends the prompt to Groq and fetches the reply
    async askGroq(args) {
        if (!this.apiKey || this.apiKey === 'paste-gsk-key-here') {
            return 'Error: Please set a valid Groq API key first!';
        }

        try {
            // Groq's OpenAI-compatible cloud endpoint
            const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${this.apiKey}`
                },
                body: JSON.stringify({
                    model: 'llama-3.1-8b-instant', // Blazing fast model
                    messages: [{ role: 'user', content: args.PROMPT }],
                    temperature: 0.7
                })
            });

            const data = await response.json();
            
            // Extract the text reply from Groq's data structure
            if (data.choices && data.choices[0]) {
                return data.choices[0].message.content;
            } else {
                return 'Error: Groq returned an empty response.';
            }
        } catch (error) {
            return `Error connecting to Groq: ${error.message}`;
        }
    }
}

// Register the custom Groq AI extension
Scratch.extensions.register(new ScratchGroqAI());

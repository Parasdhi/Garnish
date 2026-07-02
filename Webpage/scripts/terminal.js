document.addEventListener('DOMContentLoaded', () => {
    
    // --- Terminal Conversational Form Logic ---
    const terminalInput = document.getElementById('terminal-input');
    const terminalSubmit = document.getElementById('terminal-submit');
    const chatHistory = document.getElementById('chat-history');

    if (!terminalInput || !terminalSubmit || !chatHistory) return;

    // Conversation flow
    const questions = [
        "What is the name of your empire? (Your brand/company name)",
        "What is your primary objective? (e.g., E-commerce rebuild, lead generation)",
        "What is the best email to send the uplink to?",
        "Acknowledged. Compiling data and initiating uplink to Garnish Ops..."
    ];
    
    let currentStep = 0;
    const answers = {
        name: "",
        objective: "",
        email: ""
    };

    // Initially prompt the first question
    setTimeout(() => {
        addMessage(questions[currentStep], 'system-msg');
    }, 1000);

    function addMessage(text, className) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${className} mono-text`;
        msgDiv.innerHTML = `> ${text}`;
        chatHistory.appendChild(msgDiv);
        
        // Scroll to bottom
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    function handleSubmission() {
        const val = terminalInput.value.trim();
        if (!val) return;

        // Add user message
        addMessage(val, 'user-msg');
        terminalInput.value = '';

        // Store answer
        if (currentStep === 0) answers.name = val;
        else if (currentStep === 1) answers.objective = val;
        else if (currentStep === 2) answers.email = val;

        currentStep++;

        // Ask next question or finish
        if (currentStep < questions.length - 1) {
            setTimeout(() => {
                addMessage(questions[currentStep], 'system-msg');
            }, 500);
        } else {
            // Finish state
            setTimeout(() => {
                addMessage(questions[currentStep], 'system-msg');
                terminalInput.disabled = true;
                terminalSubmit.disabled = true;
                
                // Trigger n8n Webhook
                sendToWebhook(answers);
            }, 500);
        }
    }

    terminalSubmit.addEventListener('click', handleSubmission);
    
    terminalInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            handleSubmission();
        }
    });

    // --- Webhook Integration ---
    function sendToWebhook(data) {
        // Replace this URL with your actual n8n webhook URL
        const WEBHOOK_URL = 'https://your-n8n-instance.com/webhook/garnish-lead';
        
        /* 
        // Uncomment this block when ready to connect to n8n
        fetch(WEBHOOK_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data)
        })
        .then(response => {
            setTimeout(() => {
                addMessage("Uplink successful. Awaiting contact.", 'system-msg');
            }, 1500);
        })
        .catch((error) => {
            setTimeout(() => {
                addMessage("Warning: Uplink failed. Please contact ops@garnish.agency directly.", 'system-msg');
            }, 1500);
            console.error('Error:', error);
        });
        */

        // MOCK SUCCESS
        setTimeout(() => {
            addMessage("Uplink successful. Ping sent to Garnish Ops.", 'system-msg');
            
            // Add a stylized success blink
            const allSysMsgs = document.querySelectorAll('.system-msg');
            if(allSysMsgs.length > 0) {
                allSysMsgs[allSysMsgs.length - 1].style.color = '#27c93f'; // Green
            }
        }, 2000);
    }
});

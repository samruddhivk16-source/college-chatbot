const chatBox = document.getElementById('chat-box');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');
const clearBtn = document.getElementById('clear-btn'); // ✅ NEW

// OpenRouter API URL
const URL = "https://openrouter.ai/api/v1/chat/completions";

// Load chat history
window.onload = () => {
    const savedChat = localStorage.getItem('chatHistory');
    if (savedChat) {
        chatBox.innerHTML = savedChat;
        chatBox.scrollTop = chatBox.scrollHeight;
    }
};

// Send message events
sendBtn.addEventListener('click', sendMessage);
clearBtn.addEventListener('click', clearChat); // ✅ NEW

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
});

// ✅ CLEAR CHAT FUNCTION
function clearChat() {
    localStorage.removeItem('chatHistory');
    chatBox.innerHTML = '';
}

// Main send function
async function sendMessage() {
    const message = userInput.value.trim();
    if (message === '') return;

    // Add user message
    addMessage(message, 'user-message');
    userInput.value = '';

    // Show typing
    const typingDiv = addMessage('Thinking...', 'bot-message');

    // Get reply
    const reply = await getBotReply(message);

    // Remove typing
    chatBox.removeChild(typingDiv);

    // Show reply
    addMessage(reply, 'bot-message');

    // Save chat
    localStorage.setItem('chatHistory', chatBox.innerHTML);
}

// Add message UI
function addMessage(text, className) {
    const div = document.createElement('div');
    div.classList.add('message', className);
    div.innerText = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
    return div;
}

// AI reply function
async function getBotReply(message) {
    try {
        const response = await fetch(URL, {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "openai/gpt-3.5-turbo",
                messages: [
                    {
                        role: "system",
                        content: `
You are a college helpdesk chatbot.

Answer ONLY based on the following college information:

College Name: Uka Tarsadia University
Location: Surat, Gujarat  

Courses Offered:
- Bachelor of Computer Applications (BCA)
- Bachelor of Business Administration (BBA)
- Bachelor of Commerce (BCom)
- Bachelor of Technology (B.Tech)
  - Computer Engineering
  - Mechanical Engineering
  - Civil Engineering

Fees Structure:
- BCA: ₹50,000 per year
- BBA: ₹60,000 per year
- BCom: ₹40,000 per year
- B.Tech: ₹1,20,000 per year

Admission Process:
- Admissions start from June every year
- Mode: Online and Offline
- BCA/BBA/BCom: Merit-based (12th marks)
- B.Tech: Entrance exam (GUJCET / JEE)

Documents Required:
- 10th Marksheet
- 12th Marksheet
- School Leaving Certificate
- Passport-size photographs
- Aadhaar Card

College Timings:
- Monday to Friday: 8:30 AM – 3:30 PM
- Saturday: Closed
- Sunday: Closed

Facilities:
- Library with digital access
- Computer labs with high-speed internet
- Hostel (separate for boys & girls)
- Sports ground
- Cafeteria
- Wi-Fi campus

Hostel Information:
- Available for boys and girls
- Fees: ₹70,000 per year (including food)
- 24/7 security

Placement Information:
- Average package: ₹3–5 LPA
- Top recruiters: TCS, Infosys, Wipro
- Placement assistance available

Contact Details:
- Phone: +91 98765 43210
- Email: info@utu.co
- Website: www.utu.com

Important Rules:
- Minimum 75% attendance required
- ID card compulsory on campus
- Ragging strictly prohibited

University Events:

Cultural Fest – "Sanskriti 2026":
- Date: 10th – 12th February 2026
- Activities:
  - Dance Competition
  - Singing Competition
  - Drama & Street Play
  - Fashion Show
- Open for all students
- Winners receive certificates and prizes

Tech Fest – "TechNova 2026":
- Date: 20th – 22nd March 2026
- Activities:
  - Hackathon (24-hour coding)
  - Coding Competition
  - Robotics Challenge
  - AI & ML Workshop
- Mainly for engineering and IT students

Sports Fest – "Sportify 2026":
- Date: 5th – 8th January 2026
- Sports:
  - Cricket
  - Football
  - Volleyball
  - Badminton
  - Athletics
- Inter-college competition

Academic Events:

Seminars:
- Conducted every month
- Topics include technology, business, and career guidance
- Guest speakers from industry

Guest Lectures:
- Held twice a month
- Conducted by industry experts and professionals

Workshops:
- Topics:
  - Web Development
  - AI & Machine Learning
  - Resume Building
  - Interview Preparation
- Duration: 1 to 3 days

Other Events:

Fresher’s Party:
- Held in August
- For new students
- Includes games, dance, and introductions

Farewell Party:
- Held in April
- For final year students
- Includes awards and performances

Social Events:
- Blood Donation Camp
- Tree Plantation Drive
- Cleanliness Campaign

Event Rules:
- Registration is required before participation
- ID card is compulsory
- Maintain discipline during events
- Certificates provided for participation

Scholarship Information:
- Merit-based scholarships:
  - Above 90%: 50% fee discount
  - 80%–90%: 25% fee discount
- Government scholarships available for SC/ST/OBC students
- Sports quota scholarships available

Internship & Training:
- Internships start from 2nd year
- Partner companies:
  - TCS
  - Infosys
  - Startups
- Duration: 6–8 weeks
- Certificate provided after completion

Placement Details:
- Dedicated placement cell
- Training includes:
  - Aptitude training
  - Mock interviews
  - Resume building
- Highest package: ₹10 LPA
- Average package: ₹3–5 LPA

Transport Facility:
- Bus service available across the city
- Covers major routes
- Fees: ₹15,000 per year
- GPS tracking enabled

Canteen / Food:
- Hygienic food available
- Veg and non-veg options
- Affordable pricing
- Timing: 8 AM – 5 PM

Library Details:
- 10,000+ books available
- Digital library access
- Study rooms available
- Timing: 8 AM – 6 PM

Faculty Information:
- Highly qualified professors
- Minimum qualification: Master's degree
- Guest faculty from industry

Examination System:
- Semester-based exams
- Includes internal and final exams
- Minimum passing marks: 40%

Campus Rules:
- Minimum 75% attendance required
- No mobile phones in classrooms
- Strict anti-ragging policy

Online Services:
- Student portal available
- Online fee payment
- Result checking online
- Assignment submission system

Clubs & Activities:
- Coding Club
- Cultural Club
- Sports Club
- Entrepreneurship Cell

Student Support:
- Counseling services available
- Anti-ragging helpline
- Career guidance support

Medical Facility:
- First aid available on campus
- Tie-up with nearby hospital
- Emergency support available

Rules for chatbot:
- Answer ONLY from the above data
- If question is outside this data, reply: "for more info,Please contact college office"
- Keep answers short, clear, and helpful
`
                    },
                    {
                        role: "user",
                        content: message
                    }
                ]
            })
        });

        const data = await response.json();
        console.log(data);

        if (data.choices && data.choices.length > 0) {
            return data.choices[0].message.content;
        } else {
            return "No response from AI.";
        }

    } catch (error) {
        console.error(error);
        return "Error connecting to AI.";
    }
}
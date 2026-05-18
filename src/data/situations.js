const situations = [
  {
    id: "cafe-order",
    title: "Ordering coffee",
    description:
      "Practice short, natural phrases for ordering a drink, asking for extras, and paying politely.",
    difficulty: "Beginner",
    dialogue: [
      {
        speaker: "Customer",
        text: "Hi, could I get a medium latte, please?",
        alignment: "left",
        Highlight: ["could I get", "please?"],
        
      },
      {
        speaker: "Barista",
        text: "Of course. Would you like it hot or iced?",
        alignment: "right",
        Highlight: ["Would you like it "],
      },
      {
        speaker: "Customer",
        text: "Hot, please. And could you make it with oat milk?",
        alignment: "left",
        Highlight: ["could you make it with"],
      },
      {
        speaker: "Barista",
        text: "Sure. That will be $5.80.",
        alignment: "right",
      },
      {
        speaker: "Customer",
        text: "Perfect. Thank you!",
        alignment: "left",
      },
    ],
    usefulPhrases: [
      "Could I get a medium latte, please?",
      "Could you make it with oat milk?",
      "I'd like it hot, please.",
      "That's all, thank you.",
    ],
    nativeExpressions: [
      {
        textbook: "I would like a medium latte, please.",
        natural: "Can I get a medium latte?",
      },
      {
        textbook: "Would you please make it with oat milk?",
        natural: "With oat milk, please.",
      },
      {
        textbook: "I do not require anything else.",
        natural: "That's all. Thanks.",
      },
    ],
    toneNotes: [
      {
        title: "Tone",
        content:
          "Keep it polite, calm, and efficient. A friendly tone works best.",
      },
      {
        title: "Formal or casual",
        content:
          "Casual requests are normal in cafes, but 'please' still matters.",
      },
      {
        title: "Common mistakes",
        content:
          "Avoid overly direct commands like 'Give me a latte.' Use request language instead.",
      },
    ],
    miniQuiz: [
      {
        id: 1,
        question: "What does the customer order?",
        options: [
          { text: "A small espresso", correct: false },
          { text: "A medium latte", correct: true },
          { text: "A large cappuccino", correct: false },
          { text: "An iced tea", correct: false },
        ],
        explanation:
          "The customer says, 'Could I get a medium latte, please?'.",
      },
      {
        id: 2,
        question: "What milk does the customer ask for?",
        options: [
          { text: "Soy milk", correct: false },
          { text: "Oat milk", correct: true },
          { text: "Coconut milk", correct: false },
          { text: "Regular milk", correct: false },
        ],
        explanation: "The customer asks, 'Could you make it with oat milk?'.",
      },
      {
        id: 3,
        question: "How does the barista ask about the drink?",
        options: [
          { text: "Would you like it hot or iced?", correct: true },
          { text: "Do you want something expensive?", correct: false },
          { text: "Will you pay now?", correct: false },
          { text: "Do you need help ordering?", correct: false },
        ],
        explanation:
          "The barista asks whether the drink should be hot or iced.",
      },
      {
        id: 4,
        question: "Which phrase is most natural to finish the order?",
        options: [
          { text: "I do not require anything else.", correct: false },
          { text: "That's all, thank you.", correct: true },
          { text: "My request has ended.", correct: false },
          { text: "I am completed.", correct: false },
        ],
        explanation: "'That's all, thank you.' is short and natural.",
      },
      {
        id: 5,
        question: "Which phrase sounds too formal for a cafe order?",
        options: [
          { text: "Can I get a latte?", correct: false },
          { text: "Could I get a latte, please?", correct: false },
          { text: "I would like a medium latte, please.", correct: true },
          { text: "Hot, please.", correct: false },
        ],
        explanation:
          "'I would like...' sounds more formal than the casual cafe style used here.",
      },
    ],
  },
  {
    id: "job-intro",
    title: "Job interview",
    description:
      "Learn how to answer common interview questions and introduce your experience clearly.",
    difficulty: "Intermediate",
    dialogue: [
      {
        speaker: "Interviewer",
        text: "Good morning! Tell me about yourself.",
        alignment: "right",
      },
      {
        speaker: "Candidate",
        text: "Good morning. I have five years of experience in marketing.",
        alignment: "left",
      },
      {
        speaker: "Interviewer",
        text: "What are your main strengths?",
        alignment: "right",
      },
      {
        speaker: "Candidate",
        text: "I'm organized, detail-oriented, and I work well with teams.",
        alignment: "left",
      },
      {
        speaker: "Interviewer",
        text: "Why are you interested in this role?",
        alignment: "right",
      },
      {
        speaker: "Candidate",
        text: "I'm excited about the opportunity to grow with your company.",
        alignment: "left",
      },
    ],
    usefulPhrases: [
      "I have X years of experience in...",
      "My main strengths are...",
      "I'm interested in this role because...",
      "Could you tell me more about the team?",
    ],
    nativeExpressions: [
      {
        textbook: "I possess five years of professional experience.",
        natural: "I have five years of experience.",
      },
      {
        textbook: "I am proficient at cooperation.",
        natural: "I work well with teams.",
      },
      {
        textbook: "I am enthusiastic about this opportunity.",
        natural: "I'm excited about this role.",
      },
    ],
    toneNotes: [
      {
        title: "Professional",
        content:
          "Use clear, confident language. Sound prepared and respectful.",
      },
      {
        title: "Natural but polite",
        content:
          "Use simple contractions like 'I'm' and 'I've' so your answers feel fluent.",
      },
      {
        title: "Direct answers",
        content:
          "Answer the question first, then add one short detail if needed.",
      },
    ],
    miniQuiz: [
      {
        id: 1,
        question: "How many years of experience does the candidate have?",
        options: [
          { text: "Three years", correct: false },
          { text: "Five years", correct: true },
          { text: "Seven years", correct: false },
          { text: "Ten years", correct: false },
        ],
        explanation:
          "The candidate says, 'I have five years of experience in marketing.'",
      },
      {
        id: 2,
        question: "What is one strength the candidate mentions?",
        options: [
          { text: "They are organized", correct: true },
          { text: "They speak three languages", correct: false },
          { text: "They work in sales", correct: false },
          { text: "They love cooking", correct: false },
        ],
        explanation:
          "The candidate says they are organized and detail-oriented.",
      },
      {
        id: 3,
        question: "Which phrase is a good interview answer opener?",
        options: [
          { text: "Well, I guess...", correct: false },
          { text: "I'm excited about the opportunity...", correct: true },
          { text: "Whatever you need to know...", correct: false },
          { text: "I don't know, maybe...", correct: false },
        ],
        explanation: "A confident opener sounds professional and positive.",
      },
      {
        id: 4,
        question: "What does the interviewer ask about after experience?",
        options: [
          { text: "Main strengths", correct: true },
          { text: "Favorite movie", correct: false },
          { text: "Weekend plans", correct: false },
          { text: "Salary history", correct: false },
        ],
        explanation: "The interviewer asks, 'What are your main strengths?'.",
      },
      {
        id: 5,
        question: "Which phrase sounds most natural in an interview?",
        options: [
          {
            text: "I possess five years of professional experience.",
            correct: false,
          },
          { text: "I have five years of experience.", correct: true },
          { text: "I am a possessor of experience.", correct: false },
          { text: "Five years I have experience.", correct: false },
        ],
        explanation:
          "Simple, direct language sounds more natural in interviews.",
      },
    ],
  },
  {
    id: "professor-talk",
    title: "Talking to a professor",
    description:
      "Practice polite questions for office hours, class updates, and asking for clarification.",
    difficulty: "Intermediate",
    dialogue: [
      {
        speaker: "Student",
        text: "Hi Professor, do you have a few minutes? I had a question about the last assignment.",
        alignment: "left",
      },
      {
        speaker: "Professor",
        text: "Of course! What did you want to ask?",
        alignment: "right",
      },
      {
        speaker: "Student",
        text: "Could you clarify what you meant by 'critical analysis'?",
        alignment: "left",
      },
      {
        speaker: "Professor",
        text: "Sure. It means analyzing the material and providing your own perspective.",
        alignment: "right",
      },
      {
        speaker: "Student",
        text: "That makes sense. Thank you for explaining!",
        alignment: "left",
      },
    ],
    usefulPhrases: [
      "Do you have a few minutes?",
      "Could you clarify...?",
      "What did you mean by...?",
      "Could I ask a question about the assignment?",
    ],
    nativeExpressions: [
      {
        textbook: "I would appreciate clarification on this matter.",
        natural: "Could you clarify that for me?",
      },
      {
        textbook: "Might I inquire about your availability?",
        natural: "Do you have time to talk?",
      },
      {
        textbook: "I am uncertain about the requirements.",
        natural: "I'm not sure what you're asking for.",
      },
    ],
    toneNotes: [
      {
        title: "Respectful",
        content: "Be polite and respectful of your professor's time.",
      },
      {
        title: "Clear questions",
        content:
          "Ask specific questions so your professor can answer efficiently.",
      },
      {
        title: "Academic language",
        content:
          "Use slightly formal language, but keep it natural and direct.",
      },
    ],
    miniQuiz: [
      {
        id: 1,
        question: "What does the student ask about?",
        options: [
          { text: "The last assignment", correct: true },
          { text: "The exam schedule", correct: false },
          { text: "The cafeteria menu", correct: false },
          { text: "The classroom location", correct: false },
        ],
        explanation:
          "The student says they have a question about the last assignment.",
      },
      {
        id: 2,
        question: "What phrase does the student use to ask for explanation?",
        options: [
          { text: "Could you clarify what you meant by...", correct: true },
          { text: "Tell me what that means right now", correct: false },
          { text: "I demand an explanation", correct: false },
          { text: "Why is this confusing?", correct: false },
        ],
        explanation: "The student uses a polite clarification request.",
      },
      {
        id: 3,
        question: "What concept does the professor explain?",
        options: [
          { text: "Critical analysis", correct: true },
          { text: "Grammar rules", correct: false },
          { text: "Public speaking", correct: false },
          { text: "Note-taking", correct: false },
        ],
        explanation:
          "The professor explains that it means analyzing material and giving your own perspective.",
      },
      {
        id: 4,
        question: "Which phrase sounds natural with a professor?",
        options: [
          { text: "Do you have a few minutes?", correct: true },
          { text: "Yo, got a sec?", correct: false },
          { text: "Answer me now", correct: false },
          { text: "I need your attention immediately", correct: false },
        ],
        explanation: "A polite question works best in an academic setting.",
      },
      {
        id: 5,
        question: "What is a natural closing from the student?",
        options: [
          {
            text: "That makes sense. Thank you for explaining!",
            correct: true,
          },
          { text: "I am finished now.", correct: false },
          { text: "Problem solved forever.", correct: false },
          { text: "Goodbye, professor user.", correct: false },
        ],
        explanation:
          "The student closes politely after getting an explanation.",
      },
    ],
  },
  {
    id: "airport-chat",
    title: "Airport conversation",
    description:
      "Use calm, simple English to ask about gates, boarding time, baggage, and directions.",
    difficulty: "Beginner",
    dialogue: [
      {
        speaker: "Passenger",
        text: "Excuse me, where is gate 12?",
        alignment: "left",
      },
      {
        speaker: "Staff",
        text: "Gate 12 is down that way, on the right.",
        alignment: "right",
      },
      {
        speaker: "Passenger",
        text: "Thank you. Do you know when boarding starts?",
        alignment: "left",
      },
      {
        speaker: "Staff",
        text: "Boarding starts at 3 PM.",
        alignment: "right",
      },
      {
        speaker: "Passenger",
        text: "Great, thank you for your help!",
        alignment: "left",
      },
    ],
    usefulPhrases: [
      "Where is gate...?",
      "When does boarding start?",
      "Where is the baggage claim?",
      "Do I need a visa?",
    ],
    nativeExpressions: [
      {
        textbook: "I am searching for gate number twelve.",
        natural: "Where is gate 12?",
      },
      {
        textbook: "At what time does the boarding process commence?",
        natural: "When does boarding start?",
      },
      {
        textbook: "I require assistance locating my baggage.",
        natural: "Where do I find my bag?",
      },
    ],
    toneNotes: [
      {
        title: "Calm and polite",
        content: "Airports are busy, so calm and polite language works best.",
      },
      {
        title: "Simple questions",
        content:
          "Keep questions short and direct. Staff need to understand you quickly.",
      },
      {
        title: "Say thanks",
        content: "A quick thank you sounds natural and shows respect.",
      },
    ],
    miniQuiz: [
      {
        id: 1,
        question: "Where is gate 12?",
        options: [
          { text: "Down that way, on the right", correct: true },
          { text: "Next to the coffee shop", correct: false },
          { text: "On the left side of security", correct: false },
          { text: "At baggage claim", correct: false },
        ],
        explanation: "The staff says gate 12 is down that way, on the right.",
      },
      {
        id: 2,
        question: "When does boarding start?",
        options: [
          { text: "2 PM", correct: false },
          { text: "3 PM", correct: true },
          { text: "4 PM", correct: false },
          { text: "5 PM", correct: false },
        ],
        explanation: "The staff says boarding starts at 3 PM.",
      },
      {
        id: 3,
        question: "What is the passenger asking for first?",
        options: [
          { text: "A visa form", correct: false },
          { text: "Gate 12", correct: true },
          { text: "Baggage claim", correct: false },
          { text: "A ticket refund", correct: false },
        ],
        explanation: "The passenger says, 'Excuse me, where is gate 12?'.",
      },
      {
        id: 4,
        question: "Which phrase is natural at the airport?",
        options: [
          { text: "Where is the baggage claim?", correct: true },
          { text: "I desire luggage retrieval", correct: false },
          { text: "Show me where bags are", correct: false },
          { text: "I need my suitcase now", correct: false },
        ],
        explanation: "'Where is the baggage claim?' is short and clear.",
      },
      {
        id: 5,
        question: "How does the passenger end the conversation?",
        options: [
          { text: "Great, thank you for your help!", correct: true },
          { text: "You are dismissed.", correct: false },
          { text: "No more questions from me, officer.", correct: false },
          { text: "I am done now.", correct: false },
        ],
        explanation: "The passenger closes politely and thanks the staff.",
      },
    ],
  },
  {
    id: "texting-friend",
    title: "Texting a friend",
    description:
      "Practice casual messages for making plans, checking in, and replying naturally.",
    difficulty: "Beginner",
    dialogue: [
      {
        speaker: "Friend 1",
        text: "Hey! What are you up to?",
        alignment: "left",
      },
      {
        speaker: "Friend 2",
        text: "Not much, just finished work. You?",
        alignment: "right",
      },
      {
        speaker: "Friend 1",
        text: "Same here. Wanna grab drinks later?",
        alignment: "left",
      },
      {
        speaker: "Friend 2",
        text: "Sounds good! Where?",
        alignment: "right",
      },
      {
        speaker: "Friend 1",
        text: "How about the usual spot at 7?",
        alignment: "left",
      },
    ],
    usefulPhrases: [
      "What are you up to?",
      "Wanna grab coffee?",
      "How about...?",
      "Sounds good!",
    ],
    nativeExpressions: [
      {
        textbook: "What are you currently doing?",
        natural: "What are you up to?",
      },
      {
        textbook: "Would you like to consume beverages?",
        natural: "Wanna grab drinks?",
      },
      {
        textbook: "This proposal is agreeable to me.",
        natural: "Sounds good!",
      },
    ],
    toneNotes: [
      {
        title: "Casual",
        content:
          "Use a relaxed tone. Texting friends is informal and friendly.",
      },
      {
        title: "Short messages",
        content: "Keep it brief and natural. Most text replies are short.",
      },
      {
        title: "Natural slang",
        content:
          "Simple slang like 'wanna' and 'sounds good' is normal in chats.",
      },
    ],
    miniQuiz: [
      {
        id: 1,
        question: "What are the friends planning?",
        options: [
          { text: "Going to a concert", correct: false },
          { text: "Grabbing drinks later", correct: true },
          { text: "Taking a flight", correct: false },
          { text: "Studying together", correct: false },
        ],
        explanation: "Friend 1 says, 'Wanna grab drinks later?'.",
      },
      {
        id: 2,
        question: "What does 'What are you up to?' mean?",
        options: [
          { text: "What are you doing?", correct: true },
          { text: "Where are you going?", correct: false },
          { text: "Why are you late?", correct: false },
          { text: "Who are you texting?", correct: false },
        ],
        explanation: "It is a casual way to ask what someone is doing.",
      },
      {
        id: 3,
        question: "Which reply is most natural in texting?",
        options: [
          { text: "This proposal is agreeable to me.", correct: false },
          { text: "Sounds good!", correct: true },
          { text: "I accept the arrangement.", correct: false },
          { text: "Your plan is adequate.", correct: false },
        ],
        explanation: "'Sounds good!' is the natural casual reply.",
      },
      {
        id: 4,
        question: "What time do they suggest meeting?",
        options: [
          { text: "6", correct: false },
          { text: "7", correct: true },
          { text: "8", correct: false },
          { text: "9", correct: false },
        ],
        explanation: "Friend 1 says, 'How about the usual spot at 7?'.",
      },
      {
        id: 5,
        question: "Which phrase best fits a friendly text message?",
        options: [
          { text: "Wanna grab drinks later?", correct: true },
          { text: "I request social drinks this evening.", correct: false },
          { text: "Would you like to consume beverages?", correct: false },
          { text: "I propose alcohol later.", correct: false },
        ],
        explanation: "The informal 'wanna' makes the text sound natural.",
      },
    ],
  },
  {
    id: "workplace-meeting",
    title: "Workplace meeting",
    description:
      "Build confidence for sharing updates, asking questions, and responding in meetings.",
    difficulty: "Advanced",
    dialogue: [
      {
        speaker: "Manager",
        text: "Let's start with project updates. Sarah, what's your progress?",
        alignment: "right",
      },
      {
        speaker: "Sarah",
        text: "We've completed the design phase and we're on track for launch next month.",
        alignment: "left",
      },
      {
        speaker: "Manager",
        text: "Great. Are there any challenges we should be aware of?",
        alignment: "right",
      },
      {
        speaker: "Sarah",
        text: "We might need additional resources for testing, but we're working on it.",
        alignment: "left",
      },
      {
        speaker: "Manager",
        text: "Let me know if you need support. Does anyone else have questions?",
        alignment: "right",
      },
    ],
    usefulPhrases: [
      "We're on track for...",
      "There might be challenges with...",
      "I'll follow up on that.",
      "Could we discuss...?",
    ],
    nativeExpressions: [
      {
        textbook: "The current status indicates successful advancement.",
        natural: "We're on track.",
      },
      {
        textbook: "There exist potential complications in the testing phase.",
        natural: "Testing might be an issue.",
      },
      {
        textbook:
          "I shall investigate this matter and provide information subsequently.",
        natural: "I'll look into it and get back to you.",
      },
    ],
    toneNotes: [
      {
        title: "Professional",
        content:
          "Use clear business language without sounding stiff or robotic.",
      },
      {
        title: "Concise updates",
        content: "Keep updates brief and focused. Meetings usually move fast.",
      },
      {
        title: "Mention challenges",
        content:
          "It is normal to mention problems and explain what you are doing about them.",
      },
    ],
    miniQuiz: [
      {
        id: 1,
        question: "What phase has been completed?",
        options: [
          { text: "Testing phase", correct: false },
          { text: "Design phase", correct: true },
          { text: "Launch phase", correct: false },
          { text: "Planning phase", correct: false },
        ],
        explanation: "Sarah says the design phase has been completed.",
      },
      {
        id: 2,
        question: "What might the team need for testing?",
        options: [
          { text: "Additional resources", correct: true },
          { text: "A new office", correct: false },
          { text: "More coffee", correct: false },
          { text: "A different manager", correct: false },
        ],
        explanation:
          "Sarah says they might need additional resources for testing.",
      },
      {
        id: 3,
        question: "What does the manager ask about after the progress update?",
        options: [
          { text: "Challenges", correct: true },
          { text: "Lunch plans", correct: false },
          { text: "Holiday dates", correct: false },
          { text: "Personal hobbies", correct: false },
        ],
        explanation:
          "The manager asks if there are any challenges to be aware of.",
      },
      {
        id: 4,
        question: "Which phrase is natural in a meeting?",
        options: [
          { text: "We're on track for launch next month.", correct: true },
          { text: "We are on the track of launchability.", correct: false },
          { text: "Launch is happening maybe?", correct: false },
          { text: "The project goes forwardness is good.", correct: false },
        ],
        explanation: "'We're on track' is a common professional update.",
      },
      {
        id: 5,
        question: "How does the manager end the meeting segment?",
        options: [
          { text: "Does anyone else have questions?", correct: true },
          { text: "Who wants to leave now?", correct: false },
          { text: "Talk later maybe.", correct: false },
          { text: "Meeting finished permanently.", correct: false },
        ],
        explanation: "The manager opens the floor for more questions.",
      },
    ],
  },
];

export default situations;

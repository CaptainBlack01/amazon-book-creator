// Trending Niches Data
const NICHES = [
    {
        id: 1,
        title: "Anxiety & Stress Relief Journals",
        category: "self-help",
        competition: "medium",
        demand: "High",
        keywords: ["anxiety journal", "stress relief", "mental health", "calm journal"],
        seasonality: "Year-round"
    },
    {
        id: 2,
        title: "Budget Planners & Finance Trackers",
        category: "business",
        competition: "high",
        demand: "Very High",
        keywords: ["budget planner", "money tracker", "financial journal", "expense log"],
        seasonality: "January peak"
    },
    {
        id: 3,
        title: "Meal Prep & Recipe Planners",
        category: "health",
        competition: "medium",
        demand: "High",
        keywords: ["meal planner", "recipe book", "food journal", "meal prep"],
        seasonality: "January, September"
    },
    {
        id: 4,
        title: "Gratitude & Mindfulness Journals",
        category: "self-help",
        competition: "high",
        demand: "Very High",
        keywords: ["gratitude journal", "mindfulness", "daily reflection", "positive thinking"],
        seasonality: "Year-round"
    },
    {
        id: 5,
        title: "Fitness & Workout Trackers",
        category: "health",
        competition: "high",
        demand: "Very High",
        keywords: ["fitness journal", "workout log", "gym tracker", "exercise planner"],
        seasonality: "January peak"
    },
    {
        id: 6,
        title: "Small Business Planners",
        category: "business",
        competition: "medium",
        demand: "High",
        keywords: ["business planner", "entrepreneur journal", "startup guide", "goal setting"],
        seasonality: "Year-round"
    },
    {
        id: 7,
        title: "Kids Activity & Learning Books",
        category: "education",
        competition: "medium",
        demand: "High",
        keywords: ["activity book", "kids learning", "educational workbook", "children"],
        seasonality: "Summer, Back to school"
    },
    {
        id: 8,
        title: "Pregnancy & Baby Journals",
        category: "journals",
        competition: "low",
        demand: "Medium",
        keywords: ["pregnancy journal", "baby milestone", "mom journal", "first year"],
        seasonality: "Year-round"
    },
    {
        id: 9,
        title: "Habit Trackers & Goal Planners",
        category: "self-help",
        competition: "medium",
        demand: "High",
        keywords: ["habit tracker", "goal planner", "productivity", "daily habits"],
        seasonality: "January peak"
    },
    {
        id: 10,
        title: "Sleep & Dream Journals",
        category: "journals",
        competition: "low",
        demand: "Medium",
        keywords: ["dream journal", "sleep tracker", "lucid dreaming", "sleep log"],
        seasonality: "Year-round"
    },
    {
        id: 11,
        title: "Social Media Content Planners",
        category: "business",
        competition: "medium",
        demand: "High",
        keywords: ["content planner", "social media", "marketing planner", "creator journal"],
        seasonality: "Year-round"
    },
    {
        id: 12,
        title: "Weight Loss & Diet Trackers",
        category: "health",
        competition: "high",
        demand: "Very High",
        keywords: ["weight loss journal", "diet tracker", "calorie log", "fitness journey"],
        seasonality: "January, Summer"
    },
    {
        id: 13,
        title: "Reading & Book Trackers",
        category: "journals",
        competition: "low",
        demand: "Medium",
        keywords: ["reading journal", "book tracker", "book review", "reading log"],
        seasonality: "Year-round"
    },
    {
        id: 14,
        title: "Travel Planners & Journals",
        category: "journals",
        competition: "medium",
        demand: "High",
        keywords: ["travel journal", "vacation planner", "adventure log", "trip organizer"],
        seasonality: "Summer, Holidays"
    },
    {
        id: 15,
        title: "Self-Care & Wellness Guides",
        category: "self-help",
        competition: "medium",
        demand: "High",
        keywords: ["self-care guide", "wellness journal", "mental health", "self-love"],
        seasonality: "Year-round"
    },
    {
        id: 16,
        title: "Home Organization Planners",
        category: "journals",
        competition: "low",
        demand: "Medium",
        keywords: ["home planner", "cleaning schedule", "organization", "household"],
        seasonality: "Spring, January"
    },
    {
        id: 17,
        title: "Coding & Tech Learning Workbooks",
        category: "education",
        competition: "low",
        demand: "Growing",
        keywords: ["coding workbook", "programming guide", "tech learning", "developer"],
        seasonality: "Year-round"
    },
    {
        id: 18,
        title: "Meditation & Breathwork Guides",
        category: "health",
        competition: "medium",
        demand: "High",
        keywords: ["meditation guide", "breathwork", "mindfulness", "relaxation"],
        seasonality: "Year-round"
    },
    {
        id: 19,
        title: "Wedding & Event Planners",
        category: "journals",
        competition: "medium",
        demand: "High",
        keywords: ["wedding planner", "event organizer", "bride journal", "party planning"],
        seasonality: "Spring, Summer"
    },
    {
        id: 20,
        title: "Password & Account Organizers",
        category: "business",
        competition: "low",
        demand: "Medium",
        keywords: ["password book", "account organizer", "login tracker", "security"],
        seasonality: "Year-round"
    },
    {
        id: 21,
        title: "Homeschool Planners & Trackers",
        category: "education",
        competition: "low",
        demand: "Growing",
        keywords: ["homeschool planner", "curriculum tracker", "education log", "parent teacher"],
        seasonality: "August-September"
    },
    {
        id: 22,
        title: "Manifestation & Law of Attraction",
        category: "self-help",
        competition: "medium",
        demand: "High",
        keywords: ["manifestation journal", "law of attraction", "vision board", "abundance"],
        seasonality: "Year-round"
    },
    {
        id: 23,
        title: "Pet Care & Health Trackers",
        category: "journals",
        competition: "low",
        demand: "Medium",
        keywords: ["pet journal", "dog tracker", "cat health", "veterinary log"],
        seasonality: "Year-round"
    },
    {
        id: 24,
        title: "Gardening & Plant Care Logs",
        category: "journals",
        competition: "low",
        demand: "Growing",
        keywords: ["garden journal", "plant tracker", "gardening log", "plant care"],
        seasonality: "Spring, Summer"
    }
];

// Book Templates
const TEMPLATES = {
    guide: {
        name: "How-To Guide",
        structures: [
            { title: "Introduction", content: "Hook, problem statement, what they'll learn" },
            { title: "Chapter 1: The Basics", content: "Foundational concepts and terminology" },
            { title: "Chapter 2: Getting Started", content: "First steps and initial setup" },
            { title: "Chapter 3: Core Techniques", content: "Main methods and strategies" },
            { title: "Chapter 4: Advanced Strategies", content: "Next-level tips and tricks" },
            { title: "Chapter 5: Common Mistakes", content: "What to avoid and how to fix" },
            { title: "Chapter 6: Real Examples", content: "Case studies and success stories" },
            { title: "Chapter 7: Action Plan", content: "Step-by-step implementation guide" },
            { title: "Conclusion", content: "Summary and next steps" },
            { title: "Resources", content: "Additional tools and references" }
        ]
    },
    journal: {
        name: "Journal/Planner",
        structures: [
            { title: "Welcome Page", content: "Introduction and how to use" },
            { title: "Goal Setting Section", content: "Annual/monthly goals pages" },
            { title: "Monthly Overview", content: "Calendar and monthly focus" },
            { title: "Weekly Spreads", content: "Weekly planning pages" },
            { title: "Daily Pages", content: "Daily journaling prompts" },
            { title: "Tracking Pages", content: "Habit trackers, mood logs" },
            { title: "Reflection Section", content: "Monthly/quarterly reviews" },
            { title: "Notes Section", content: "Blank pages for notes" }
        ]
    },
    workbook: {
        name: "Workbook",
        structures: [
            { title: "Introduction", content: "How to use this workbook" },
            { title: "Self-Assessment", content: "Where are you now?" },
            { title: "Module 1: Understanding", content: "Key concepts + exercises" },
            { title: "Module 2: Planning", content: "Strategy development + worksheets" },
            { title: "Module 3: Action", content: "Implementation exercises" },
            { title: "Module 4: Practice", content: "Hands-on activities" },
            { title: "Module 5: Reflection", content: "Progress evaluation" },
            { title: "Final Project", content: "Putting it all together" },
            { title: "Answer Key", content: "Solutions and examples" }
        ]
    },
    lowcontent: {
        name: "Low-Content Book",
        structures: [
            { title: "Title Page", content: "Book title and subtitle" },
            { title: "Copyright Page", content: "Basic copyright info" },
            { title: "How to Use", content: "Brief instructions (optional)" },
            { title: "Main Pages", content: "Lined pages / Dot grid / Blank pages / Prompts" },
            { title: "Back Cover", content: "Brief description" }
        ]
    }
};

// Title Templates
const TITLE_PATTERNS = {
    guide: [
        "The Ultimate {topic} Guide for {audience}",
        "{topic} Mastery: A Complete Guide for {audience}",
        "The {audience}'s Handbook to {topic}",
        "{topic} for {audience}: From Beginner to Expert",
        "Mastering {topic}: The Essential Guide",
        "The Complete {topic} Blueprint",
        "Unlock {topic}: A Step-by-Step Guide for {audience}",
        "{topic} Made Simple: The {audience}'s Guide"
    ],
    journal: [
        "The {topic} Journal: Daily Prompts for {audience}",
        "{audience}'s {topic} Planner & Tracker",
        "My {topic} Journey: A Daily Journal",
        "The {topic} Workbook & Journal for {audience}",
        "365 Days of {topic}: A Daily Reflection Journal",
        "{topic} Tracker: The Ultimate {audience} Companion"
    ],
    workbook: [
        "The {topic} Workbook: Exercises for {audience}",
        "{topic} Practice: A Hands-On Workbook",
        "{audience}'s {topic} Activity Book",
        "Learn {topic}: An Interactive Workbook",
        "The {topic} Skills Builder for {audience}"
    ],
    lowcontent: [
        "{topic} Notebook for {audience}",
        "My {topic} Log Book",
        "{topic} Tracker & Planner",
        "The {audience}'s {topic} Journal",
        "{topic} Record Book"
    ]
};

// Description Templates
const DESCRIPTION_TEMPLATES = {
    guide: `Are you ready to master {topic}? This comprehensive guide is designed specifically for {audience} who want to take their skills to the next level.

Inside this book, you'll discover:
✓ Step-by-step instructions to get started quickly
✓ Proven strategies used by experts
✓ Common mistakes to avoid
✓ Practical exercises and real examples
✓ An actionable plan you can implement today

Whether you're just starting out or looking to improve, this guide gives you everything you need to succeed with {topic}.

Stop struggling and start making progress today!`,

    journal: `Transform your {topic} journey with this beautifully designed journal created for {audience}.

This journal includes:
✓ Daily prompts to keep you motivated
✓ Progress tracking pages
✓ Goal setting sections
✓ Reflection exercises
✓ Space for notes and ideas

Perfect for anyone who wants to stay organized and make meaningful progress with {topic}.

Start your journey today!`,

    workbook: `Take action on your {topic} goals with this hands-on workbook designed for {audience}.

What's inside:
✓ Interactive exercises and activities
✓ Self-assessment tools
✓ Practice worksheets
✓ Real-world application projects
✓ Progress tracking

Learning by doing is the fastest way to master {topic}. This workbook guides you every step of the way.

Get your copy and start practicing today!`,

    lowcontent: `A simple, elegant {topic} book for {audience}.

Features:
✓ Clean, easy-to-use layout
✓ Quality pages for everyday use
✓ Perfect size for home or travel
✓ Great gift idea

Whether for personal use or as a thoughtful gift, this {topic} book is a perfect choice.`
};

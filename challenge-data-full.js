// Complete 30-Day Challenge Data
const challengeData = {
    welcome: {
        message: `🎉 Welcome to the 30-Day Social Media Challenge!

I'm your Challenge Coach, and I'm here to guide you through discovering what content your audience loves most!

Here's what's going to happen:

✅ Every day, I'll send you a new challenge
✅ Each challenge comes with a ChatGPT template
✅ After you post, come back and check in
✅ I'll track your progress and celebrate your wins!

**Goal:** After 30 days, you'll have real data on what content resonates with YOUR audience.

Ready to get started?`,
        buttons: [
            { text: "Yes, let's do this! 💪", action: "startChallenge", primary: true },
            { text: "Tell me more first", action: "showMoreInfo" }
        ]
    },
    
    moreInfo: {
        message: `Great question! Here's what you need to know:

**Time Commitment:** 15-20 minutes per day
**Platforms:** Instagram and/or Facebook
**What You Need:** ChatGPT account (free version works!)
**Duration:** 30 days

**You'll Get:**
✅ 30 daily content prompts
✅ Ready-to-use ChatGPT templates
✅ Daily accountability check-ins
✅ Weekly milestone celebrations
✅ Clear data on what your audience loves

**Goal:** After 30 days, you'll know exactly what content resonates with YOUR audience!

Before you start, make sure you:
□ Have a ChatGPT account
□ Know your target audience
□ Can commit 15-20 min/day

Ready to commit to 30 days?`,
        buttons: [
            { text: "✅ Yes, I'm ready!", action: "startChallenge", primary: true }
        ]
    },
    
    days: [
        // WEEK 1: FOUNDATION BUILDING
        {
            day: 1,
            week: 1,
            weekTheme: "Foundation Building",
            title: "Introduction Post",
            description: "Post a personal introduction, share who you are, what you do, and why you're excited about this challenge. Use a clear photo of yourself.",
            hook: "Hey there! I'm [Your Name] and here's why I'm on this journey... Join me!",
            hashtag: "#IntroDay",
            template: "Write a social media post introducing myself. My name is [Your Name], I do [Your Profession/Business], and I'm excited to be talking to you today because [Your Reason]. Use a friendly and engaging tone.",
            tips: [
                "Be authentic and personal",
                "Use a high-quality photo",
                "Keep it conversational",
                "End with a question to encourage engagement"
            ]
        },
        
        {
            day: 2,
            week: 1,
            weekTheme: "Foundation Building",
            title: "Define Your Niche",
            description: "Share a post explaining your niche. Why did you choose it? What makes it special?",
            hook: "Why I chose [Your Niche]: The story behind my passion!",
            hashtag: "#MyNiche",
            template: "Create a social media post explaining my niche. My niche is [Your Niche]. I chose it because [Reason], and what makes it special is [Unique Aspect]. Use a storytelling approach.",
            tips: [
                "Tell the story of how you found your niche",
                "Share what makes your approach unique",
                "Connect emotionally with your audience"
            ]
        },
        
        {
            day: 3,
            week: 1,
            weekTheme: "Foundation Building",
            title: "Profile Optimization",
            description: "Update your profile picture, bio, and cover photo to clearly represent your brand or niche.",
            hook: "First impressions matter! Check out my refreshed profile!",
            hashtag: "#ProfilePerfect",
            template: "Write a post announcing my profile update. Mention the updated profile picture, bio, and cover photo to represent my brand, which is [Your Brand]. Emphasize the importance of first impressions.",
            tips: [
                "Use a professional photo",
                "Ensure your bio clearly states what you do",
                "Include a call-to-action in your bio"
            ]
        },
        
        {
            day: 4,
            week: 1,
            weekTheme: "Foundation Building",
            title: "Content Plan",
            description: "Share a behind-the-scenes look at how you plan your content. This could be a photo of your workspace, a screenshot of your calendar, etc.",
            hook: "Planning is key! Here's a sneak peek into my content strategy.",
            hashtag: "#ContentPlanning",
            template: "Write a social media post sharing a behind-the-scenes look at my content planning process. Mention the tools or methods I use, like my workspace or calendar. Use an engaging and informative tone.",
            tips: [
                "Show your planning tools or systems",
                "Make it relatable",
                "Share one planning tip"
            ]
        },
        
        {
            day: 5,
            week: 1,
            weekTheme: "Foundation Building",
            title: "Audience Engagement",
            description: "Post a question or a poll to engage your audience. Ask something relevant to your niche.",
            hook: "I need your help! What do you think about [Topic]?",
            hashtag: "#AudienceEngagement",
            template: "Create a social media post asking my audience a question to engage them. The question is: [Your Question]. Make it relevant to my niche, which is [Your Niche].",
            tips: [
                "Ask open-ended questions",
                "Make it easy to answer",
                "Respond to every comment!"
            ]
        },
        
        {
            day: 6,
            week: 1,
            weekTheme: "Foundation Building",
            title: "First Live Video",
            description: "Go live for the first time. Introduce yourself again and share a bit about your journey.",
            hook: "Going live for the first time! Come join me and say hi!",
            hashtag: "#FirstLive",
            template: "Write a social media announcement for my first live video. Introduce myself again briefly and share a bit about my journey. Encourage followers to join and interact.",
            tips: [
                "Announce 1-2 hours in advance",
                "Keep it to 10-15 minutes",
                "Just be yourself - done is better than perfect!"
            ]
        },
        
        {
            day: 7,
            week: 1,
            weekTheme: "Foundation Building",
            title: "Share Your Goals",
            description: "Share a post about your goals for this 30-day challenge and what you hope to achieve.",
            hook: "Setting the stage: My goals for the next 30 days!",
            hashtag: "#GoalSetting",
            template: "Create a social media post about my goals for this 30-day challenge. Mention what I hope to achieve and why these goals are important to me. Use a motivational tone.",
            tips: [
                "Be specific with your goals",
                "Share why they matter to you",
                "Invite your audience to share their goals too"
            ],
            milestone: true,
            milestoneMessage: "Week 1 Complete!"
        },
        
        // WEEK 2: CONTENT CREATION
        {
            day: 8,
            week: 2,
            weekTheme: "Content Creation",
            title: "Tip of the Day",
            description: "Share a helpful tip related to your niche.",
            hook: "Quick tip for you: [Tip]! Try it out today!",
            hashtag: "#DailyTip",
            template: "Write a social media post sharing a helpful tip related to my niche, which is [Your Niche]. The tip is: [Your Tip]. Use a concise and friendly tone.",
            tips: [
                "Make it actionable",
                "Keep it simple and clear",
                "Share from your experience"
            ]
        },
        
        {
            day: 9,
            week: 2,
            weekTheme: "Content Creation",
            title: "Behind-the-Scenes",
            description: "Share a behind-the-scenes look at your work process.",
            hook: "Ever wondered how I do it? Here's a behind-the-scenes look!",
            hashtag: "#BehindTheScenes",
            template: "Create a social media post sharing a behind-the-scenes look at my work process. Describe what happens behind the scenes and include any interesting details. Use an engaging tone.",
            tips: [
                "Show the messy reality",
                "Make it relatable",
                "Humanize your brand"
            ]
        },
        
        {
            day: 10,
            week: 2,
            weekTheme: "Content Creation",
            title: "User-Generated Content",
            description: "Share content from one of your followers or customers (with their permission).",
            hook: "Check out this amazing content from [User]! So inspiring!",
            hashtag: "#FeatureFriday",
            template: "Write a social media post featuring user-generated content from a follower or customer. Mention their name, the content they shared, and why it's inspiring. Use an appreciative tone.",
            tips: [
                "Always get permission first",
                "Tag them properly",
                "Show genuine appreciation"
            ]
        },
        
        {
            day: 11,
            week: 2,
            weekTheme: "Content Creation",
            title: "Q&A Session",
            description: "Post a Q&A session on your stories. Encourage your audience to ask questions.",
            hook: "Ask me anything! What do you want to know about [Your Niche]?",
            hashtag: "#QandA",
            template: "Create a social media post announcing a Q&A session. Encourage my audience to ask questions about [Your Niche]. Use an inviting and engaging tone.",
            tips: [
                "Use Instagram/Facebook Stories question sticker",
                "Answer every question",
                "Save best Q&As for future content"
            ]
        },
        
        {
            day: 12,
            week: 2,
            weekTheme: "Content Creation",
            title: "Inspirational Quote",
            description: "Share an inspirational quote that resonates with you and your niche.",
            hook: "This quote keeps me motivated: [Quote]. What inspires you?",
            hashtag: "#Inspiration",
            template: "Write a social media post sharing an inspirational quote that resonates with me and my niche, which is [Your Niche]. The quote is: [Your Quote]. Use a motivational tone.",
            tips: [
                "Choose a quote that truly resonates",
                "Add your personal take on it",
                "Create a beautiful graphic (use Canva)"
            ]
        },
        
        {
            day: 13,
            week: 2,
            weekTheme: "Content Creation",
            title: "Share a Win",
            description: "Share a personal or professional win from the past week.",
            hook: "Celebrating a small win today: [Your Win]. What's your recent win?",
            hashtag: "#WeeklyWin",
            template: "Create a social media post sharing a personal or professional win from the past week. Describe the win and why it's significant. Use a celebratory tone.",
            tips: [
                "Celebrate small wins too",
                "Show your humanity",
                "Ask others to share their wins"
            ]
        },
        
        {
            day: 14,
            week: 2,
            weekTheme: "Content Creation",
            title: "Weekend Fun",
            description: "Share a personal post showing what you do on weekends.",
            hook: "It's the weekend! Here's how I unwind. How do you spend your weekends?",
            hashtag: "#WeekendVibes",
            template: "Write a social media post sharing what I do on weekends. Describe how I unwind and ask my audience how they spend their weekends. Use a casual and friendly tone.",
            tips: [
                "Show your personal side",
                "Make it relatable",
                "Balance work and life content"
            ],
            milestone: true,
            milestoneMessage: "Week 2 Complete - Halfway There!"
        },
        
        // WEEK 3: AUDIENCE INTERACTION
        {
            day: 15,
            week: 3,
            weekTheme: "Audience Interaction",
            title: "Interactive Post",
            description: "Create a poll or quiz related to your niche.",
            hook: "Poll time! What's your favorite [Topic]? Vote now!",
            hashtag: "#InteractivePost",
            template: "Create a social media post with a poll or quiz related to my niche, which is [Your Niche]. The question is: [Your Poll Question]. Use an engaging tone.",
            tips: [
                "Keep polls simple (2-4 options)",
                "Make it fun and easy",
                "Share the results afterward"
            ]
        },
        
        {
            day: 16,
            week: 3,
            weekTheme: "Audience Interaction",
            title: "Collaboration Shoutout",
            description: "Shout out to another influencer or brand in your niche, OR someone who has helped you on your membership journey.",
            hook: "Huge shoutout to [Influencer/Brand]! Check out their amazing work!",
            hashtag: "#CollabLove",
            template: "Write a social media post giving a shoutout to another influencer or brand in my niche, which is [Your Niche]. Mention their name and why their work is amazing. Use an appreciative tone.",
            tips: [
                "Be genuine and specific",
                "Tag them properly",
                "Community over competition"
            ]
        },
        
        {
            day: 17,
            week: 3,
            weekTheme: "Audience Interaction",
            title: "Day In My Life",
            description: "Share a 'day in my life' video or story to give followers a glimpse into your daily routine.",
            hook: "Ever wondered what a typical day looks like for me? Let's dive into my daily routine!",
            hashtag: "#DayInTheLife",
            template: "Create a 'day in the life' video or story outline. Include key activities, especially those related to your business. Highlight any unique aspects of your day. Use a personal and engaging tone.",
            tips: [
                "Show the real, unpolished moments",
                "Break it into chunks (morning, afternoon, evening)",
                "Use Stories or Reels for best engagement"
            ]
        },
        
        {
            day: 18,
            week: 3,
            weekTheme: "Audience Interaction",
            title: "Engagement Day",
            description: "Spend time engaging with your followers' posts by liking, commenting, and sharing.",
            hook: "Spreading the love today! Let's engage and support each other!",
            hashtag: "#EngagementDay",
            template: "Write a social media post encouraging engagement. Mention that I will be liking, commenting, and sharing my followers' posts. Use a supportive and friendly tone.",
            tips: [
                "Spend at least 30 minutes engaging",
                "Leave thoughtful comments (not just emojis)",
                "The algorithm rewards those who engage first"
            ]
        },
        
        {
            day: 19,
            week: 3,
            weekTheme: "Audience Interaction",
            title: "User Testimonial",
            description: "Share a testimonial from a follower or customer.",
            hook: "Feeling grateful for this testimonial from [User]. Thank you!",
            hashtag: "#TestimonialThursday",
            template: "Create a social media post sharing a testimonial from a follower or customer. Mention their name and express gratitude. Use a thankful tone.",
            tips: [
                "Always get permission first",
                "Create a graphic with the testimonial",
                "Tag the person if appropriate"
            ]
        },
        
        {
            day: 20,
            week: 3,
            weekTheme: "Audience Interaction",
            title: "Interactive Game",
            description: "Create a simple game or challenge for your audience to participate in.",
            hook: "Game time! Join in and let's have some fun!",
            hashtag: "#FunFriday",
            template: "Write a social media post announcing a simple game or challenge for my audience. Describe the game and invite them to participate. Use a fun and engaging tone.",
            tips: [
                "Keep it simple (Fill in the blank, This or That, etc)",
                "Make it easy to participate",
                "Engage with every response"
            ]
        },
        
        {
            day: 21,
            week: 3,
            weekTheme: "Audience Interaction",
            title: "Personal Story",
            description: "Share a personal story that relates to your niche.",
            hook: "Storytime! Here's a personal experience that changed my perspective on [Topic].",
            hashtag: "#StorySaturday",
            template: "Create a social media post sharing a personal story related to my niche, which is [Your Niche]. Describe the experience and how it changed my perspective. Use a storytelling approach.",
            tips: [
                "Be vulnerable and authentic",
                "Show the transformation",
                "Connect it to your audience's journey"
            ],
            milestone: true,
            milestoneMessage: "Week 3 Complete - Final Week Ahead!"
        },
        
        // WEEK 4: GROWTH STRATEGIES
        {
            day: 22,
            week: 4,
            weekTheme: "Growth Strategies",
            title: "Promote Your Page",
            description: "Encourage your current followers to share your page with their friends.",
            hook: "Love what I share? Invite your friends to join us on this journey!",
            hashtag: "#ShareSunday",
            template: "Write a social media post encouraging my followers to share my page with their friends. Mention why they should join and what they can expect. Use an inviting tone.",
            tips: [
                "Make it easy to share",
                "Give them a reason to share",
                "Thank everyone who shares"
            ]
        },
        
        {
            day: 23,
            week: 4,
            weekTheme: "Growth Strategies",
            title: "Cross-Promotion",
            description: "Promote your Instagram on Facebook and vice versa.",
            hook: "Did you know? I'm also sharing exclusive content on [Other Platform]. Follow me there too!",
            hashtag: "#CrossPromo",
            template: "Create a social media post promoting my Instagram on Facebook (or vice versa). Mention the exclusive content I share on the other platform and invite them to follow. Use a persuasive tone.",
            tips: [
                "Highlight what's different on each platform",
                "Make it easy with direct links",
                "Post native content on each platform"
            ]
        },
        
        {
            day: 24,
            week: 4,
            weekTheme: "Growth Strategies",
            title: "Customer Q&A",
            description: "Host a Q&A session where you answer customer questions live or through posts.",
            hook: "Got questions? I've got answers! Join me for a live Q&A session today.",
            hashtag: "#LiveQA",
            template: "Announce a live Q&A session. Invite followers to submit their questions about [Your Niche/Products]. Use an approachable and helpful tone.",
            tips: [
                "Announce it in advance",
                "Collect questions beforehand",
                "Answer thoroughly and helpfully"
            ]
        },
        
        {
            day: 25,
            week: 4,
            weekTheme: "Growth Strategies",
            title: "Giveaway Announcement",
            description: "Announce a small giveaway to encourage engagement and growth.",
            hook: "Exciting news! We're doing a giveaway! Here's how to enter...",
            hashtag: "#Giveaway",
            template: "Create a social media post announcing a small giveaway to encourage engagement and growth. Describe the prize and how to enter. Use an enthusiastic tone.",
            tips: [
                "Keep entry rules simple",
                "Make the prize relevant to your niche",
                "Follow platform giveaway rules"
            ]
        },
        
        {
            day: 26,
            week: 4,
            weekTheme: "Growth Strategies",
            title: "Share a Personal Challenge and Resolution",
            description: "Share a personal challenge you faced in your business and how you resolved it.",
            hook: "We all face hurdles. Here's one I encountered and how I overcame it.",
            hashtag: "#ChallengeResolved",
            template: "Create a post about a challenge you faced in your business, the steps you took to overcome it, and the outcome. Use a narrative that inspires perseverance and innovation.",
            tips: [
                "Be honest about the struggle",
                "Share the solution step-by-step",
                "End with the lesson learned"
            ]
        },
        
        {
            day: 27,
            week: 4,
            weekTheme: "Growth Strategies",
            title: "Share Your Tools",
            description: "Share the tools, software, or resources you use in your business.",
            hook: "Want to know my secret weapons? Here are the tools I can't live without!",
            hashtag: "#ToolsOfTheTrade",
            template: "Create a social media post sharing the tools, software, or resources I use in my business. List 3-5 key tools and explain why each one is valuable. Use a helpful and informative tone.",
            tips: [
                "Share your actual favorites",
                "Explain WHY you love each tool",
                "Consider using affiliate links (if appropriate)"
            ]
        },
        
        {
            day: 28,
            week: 4,
            weekTheme: "Growth Strategies",
            title: "Audience Shoutout",
            description: "Give a shoutout to a loyal follower or someone who has been engaging a lot.",
            hook: "A huge thank you to [User] for being an amazing supporter! Check out their profile!",
            hashtag: "#FollowerAppreciation",
            template: "Write a social media post giving a shoutout to a loyal follower or someone who has been engaging a lot. Mention their name and invite others to check out their profile. Use an appreciative tone.",
            tips: [
                "Make it specific and personal",
                "Tag them properly",
                "Recognize their support publicly"
            ]
        },
        
        {
            day: 29,
            week: 4,
            weekTheme: "Growth Strategies",
            title: "Video Tutorial",
            description: "Create a video tutorial that demonstrates how to use one of your products or services, or teaches a valuable skill.",
            hook: "Struggling with [Problem]? Check out my latest video tutorial for some pro tips!",
            hashtag: "#TutorialThursday",
            template: "Write a script for a video tutorial. Outline the steps clearly, mention common mistakes to avoid, and include a call to action. Use a clear and instructional tone.",
            tips: [
                "Keep it under 2 minutes if possible",
                "Show, don't just tell",
                "Add captions for accessibility"
            ]
        },
        
        {
            day: 30,
            week: 4,
            weekTheme: "Growth Strategies",
            title: "Content Series Announcement",
            description: "Start a mini-series of posts or stories on a specific topic within your niche.",
            hook: "Starting a new series today: [Topic]. Stay tuned for daily insights!",
            hashtag: "#ContentSeries",
            template: "Write a social media post announcing a mini-series of posts or stories on a specific topic within my niche, which is [Your Niche]. Describe the topic and invite followers to stay tuned for daily insights. Use an engaging tone.",
            tips: [
                "Plan 3-5 posts for the series",
                "Build anticipation",
                "This keeps momentum going post-challenge!"
            ],
            milestone: true,
            milestoneMessage: "CHALLENGE COMPLETE! 🎉"
        }
    ]
};

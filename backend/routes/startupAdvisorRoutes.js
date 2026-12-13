const express = require("express");
const router = express.Router();
const Groq = require("groq-sdk");
const ChatHistory = require("../models/ChatHistory");
const protect = require("../middleware/authMiddleware");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// ======================================
// AI STARTUP ADVISOR CHAT
// ======================================

router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
You are Startup Advisor AI.

Help users with:

- Startup Validation
- MVP Planning
- Marketing
- Fundraising
- Product Strategy
- Business Growth

Always provide:

1. Overview
2. Recommendations
3. Risks
4. Next Steps
          `,
        },
        {
          role: "user",
          content: message,
        },
      ],

      temperature: 0.7,
      max_tokens: 2000,
    });

    const reply =
      completion.choices[0].message.content;

    // Save chat history
    await ChatHistory.create({
  title: message.substring(0, 30),
  messages: [
    {
      role: "user",
      content: message,
    },
    {
      role: "assistant",
      content: reply,
    },
  ],
});

    res.json({ reply });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      reply: "Unable to generate AI response.",
    });
  }
});

// ======================================
// CHAT HISTORY
// ======================================

router.get("/history", async (req, res) => {
  try {
    const history = await ChatHistory
      .find()
      .sort({ createdAt: -1 });

    res.json(history);

  } catch (error) {
    console.error(error);

    res.status(500).json({
      message: "Unable to fetch history",
    });
  }
});

// ======================================
// STARTUP SCORE
// ======================================

router.post("/score", async (req, res) => {
  try {
    const { idea } = req.body;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
Analyze startup ideas.

Return:

🚀 Startup Score

📈 Market Demand
💰 Revenue Potential
⚔ Competition
📊 Scalability
💡 Innovation

Strengths
Weaknesses
Recommendations
          `,
        },
        {
          role: "user",
          content: idea,
        },
      ],
    });

    res.json({
      result:
        completion.choices[0].message.content,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      result: "Unable to analyze idea.",
    });
  }
});

// ======================================
// BUSINESS PLAN
// ======================================

router.post("/business-plan", async (req, res) => {
  try {
    const { idea } = req.body;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
Generate a complete startup business plan.

Include:

Executive Summary
Problem Statement
Solution
Target Market
Revenue Model
Marketing Strategy
Growth Strategy
Competitor Analysis
Roadmap
Risks
Next Steps
          `,
        },
        {
          role: "user",
          content: idea,
        },
      ],

      temperature: 0.7,
      max_tokens: 3000,
    });

    res.json({
      plan:
        completion.choices[0].message.content,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      plan: "Unable to generate plan.",
    });
  }
});

module.exports = router;
// ======================================
// AI PITCH DECK GENERATOR
// ======================================

router.post("/pitch-deck", async (req, res) => {
  try {
    const { idea } = req.body;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",

      messages: [
        {
          role: "system",
          content: `
Generate a professional startup pitch deck.

Include:

1. Startup Name
2. Vision
3. Problem
4. Solution
5. Target Market
6. Market Size
7. Business Model
8. Revenue Model
9. Competitor Analysis
10. Go-To-Market Strategy
11. Financial Projection
12. Funding Requirement
13. Team
14. Closing
          `,
        },
        {
          role: "user",
          content: idea,
        },
      ],

      temperature: 0.7,
      max_tokens: 3000,
    });

    res.json({
      deck: completion.choices[0].message.content,
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      deck: "Unable to generate pitch deck.",
    });
  }
});
// ======================================
// DELETE ONE CHAT
// ======================================

router.delete("/history/:id", async (req, res) => {
  try {
    await ChatHistory.findByIdAndDelete(req.params.id);

    res.json({
      message: "Chat deleted successfully",
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Delete failed",
    });
  }
});
// ======================================
// CLEAR CHAT HISTORY
// ======================================

router.delete("/history", async (req, res) => {
  try {
    await ChatHistory.deleteMany();

    res.json({
      message: "History cleared",
    });

  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Unable to clear history",
    });
  }
});
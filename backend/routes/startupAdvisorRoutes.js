
const express = require("express");
const router = express.Router();

const Groq = require("groq-sdk");
const ChatHistory = require("../models/ChatHistory");

// ======================================
// GROQ CONFIGURATION
// ======================================

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const MODEL = "openai/gpt-oss-120b";

// ======================================
// REUSABLE AI FUNCTION
// ======================================

const generateAIResponse = async (systemPrompt, userPrompt, maxTokens = 2000) => {
  if (!process.env.GROQ_API_KEY) {
    throw new Error("GROQ_API_KEY is missing in backend .env");
  }

  const completion = await groq.chat.completions.create({
    model: MODEL,
    messages: [
      {
        role: "system",
        content: systemPrompt,
      },
      {
        role: "user",
        content: userPrompt,
      },
    ],
    temperature: 0.7,
    max_tokens: maxTokens,
  });

  const response = completion.choices?.[0]?.message?.content;

  if (!response) {
    throw new Error("AI returned an empty response");
  }

  return response;
};

// ======================================
// 1. AI STARTUP ADVISOR CHAT
// ======================================

router.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        reply: "Please enter a message.",
      });
    }

    const reply = await generateAIResponse(
      `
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

      Give practical and easy-to-understand advice.
      `,
      message.trim(),
      2000
    );

    // Send AI response to frontend
    res.json({ reply });

    // Save chat history separately
    ChatHistory.create({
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
    }).catch((error) => {
      console.error("Chat history save error:", error.message);
    });

  } catch (error) {
    console.error("Startup Advisor Chat Error:", error);

    if (!res.headersSent) {
      res.status(500).json({
        reply: "Unable to generate AI response. Please try again.",
      });
    }
  }
});

// ======================================
// 2. GET CHAT HISTORY
// ======================================

router.get("/history", async (req, res) => {
  try {
    const history = await ChatHistory.find().sort({
      createdAt: -1,
    });

    res.json(history);

  } catch (error) {
    console.error("Chat History Error:", error);

    res.status(500).json({
      message: "Unable to fetch chat history.",
    });
  }
});

// ======================================
// 3. STARTUP SCORE
// ======================================

router.post("/score", async (req, res) => {
  try {
    const { idea } = req.body;

    if (!idea || !idea.trim()) {
      return res.status(400).json({
        result: "Please enter your startup idea.",
      });
    }

    const result = await generateAIResponse(
      `
      You are a startup evaluation expert.

      Analyze the given startup idea.

      Include:

      🚀 Startup Score (out of 100)
      📈 Market Demand
      💰 Revenue Potential
      ⚔ Competition
      📊 Scalability
      💡 Innovation

      Also include:
      - Strengths
      - Weaknesses
      - Recommendations
      `,
      idea.trim(),
      2000
    );

    res.json({ result });

  } catch (error) {
    console.error("Startup Score Error:", error);

    res.status(500).json({
      result: "Unable to analyze startup idea.",
    });
  }
});

// ======================================
// 4. BUSINESS PLAN GENERATOR
// ======================================

router.post("/business-plan", async (req, res) => {
  try {
    const { idea } = req.body;

    if (!idea || !idea.trim()) {
      return res.status(400).json({
        plan: "Please enter your startup idea.",
      });
    }

    const plan = await generateAIResponse(
      `
      You are a professional startup business consultant.

      Generate a complete and practical startup business plan.

      Include:

      1. Executive Summary
      2. Problem Statement
      3. Proposed Solution
      4. Target Market
      5. Revenue Model
      6. Marketing Strategy
      7. Growth Strategy
      8. Competitor Analysis
      9. Product Roadmap
      10. Risks
      11. Next Steps

      Use clear headings and practical suggestions.
      `,
      idea.trim(),
      3000
    );

    res.json({ plan });

  } catch (error) {
    console.error("Business Plan Error:", error);

    res.status(500).json({
      plan: "Unable to generate business plan.",
    });
  }
});

// ======================================
// 5. AI PITCH DECK GENERATOR
// ======================================

router.post("/pitch-deck", async (req, res) => {
  try {
    const { idea } = req.body;

    if (!idea || !idea.trim()) {
      return res.status(400).json({
        deck: "Please enter your startup idea.",
      });
    }

    const deck = await generateAIResponse(
      `
      You are a professional startup pitch deck consultant.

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
      14. Closing Statement

      Use professional presentation-ready content.
      `,
      idea.trim(),
      3000
    );

    res.json({ deck });

  } catch (error) {
    console.error("Pitch Deck Error:", error);

    res.status(500).json({
      deck: "Unable to generate pitch deck.",
    });
  }
});

// ======================================
// 6. DELETE ONE CHAT
// ======================================

router.delete("/history/:id", async (req, res) => {
  try {
    const deletedChat = await ChatHistory.findByIdAndDelete(
      req.params.id
    );

    if (!deletedChat) {
      return res.status(404).json({
        message: "Chat not found.",
      });
    }

    res.json({
      message: "Chat deleted successfully.",
    });

  } catch (error) {
    console.error("Delete Chat Error:", error);

    res.status(500).json({
      message: "Delete failed.",
    });
  }
});

// ======================================
// 7. CLEAR ALL CHAT HISTORY
// ======================================

router.delete("/history", async (req, res) => {
  try {
    await ChatHistory.deleteMany({});

    res.json({
      message: "Chat history cleared successfully.",
    });

  } catch (error) {
    console.error("Clear History Error:", error);

    res.status(500).json({
      message: "Unable to clear chat history.",
    });
  }
});

// ======================================
// EXPORT ROUTER
// ======================================

module.exports = router;

const express = require("express");
const router = express.Router();
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

router.post("/", async (req, res) => {
  try {
    const { startup } = req.body;

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `
Generate a professional Startup Pitch Deck.

Include:

1. Title
2. Problem
3. Solution
4. Market Size
5. Business Model
6. Competitors
7. Marketing Strategy
8. Revenue Model
9. Financial Projection
10. Team
11. Investment Ask
12. Closing
`,
        },
        {
          role: "user",
          content: startup,
        },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    res.json({
      pitch: completion.choices[0].message.content,
    });
  } catch (err) {
    console.log(err);

    res.status(500).json({
      message: "Unable to generate pitch deck",
    });
  }
});

module.exports = router;
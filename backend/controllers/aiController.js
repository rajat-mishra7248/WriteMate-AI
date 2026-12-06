
const generateWithGroq = require("../services/aiService");

// Helper function for validation
const getText = (value) => {
  return typeof value === "string" ? value.trim() : "";
};

// Common AI response handler
const runAI = async (res, systemPrompt, userPrompt) => {
  try {
    const result = await generateWithGroq(systemPrompt, userPrompt);

    return res.status(200).json({
      success: true,
      message: "AI content generated successfully!",
      data: {
        result: result,
      },
    });
  } catch (error) {
    console.error("AI Controller Error:", error.message);

    return res.status(502).json({
      success: false,
      message: error.message || "AI generation failed. Please try again.",
    });
  }
};

// 1. Email Generator
const generateEmail = async (req, res) => {
  const purpose = getText(req.body?.purpose);

  if (!purpose) {
    return res.status(400).json({
      success: false,
      message: "Email purpose is required.",
    });
  }

  const recipient = getText(req.body?.recipient) || "the recipient";
  const tone = getText(req.body?.tone) || "Professional";
  const length = getText(req.body?.length) || "Medium";
  const instructions = getText(req.body?.instructions);

  const systemPrompt = `
    You are WriteMate AI, an expert email writer.
    Write clear, natural and professional emails.
    Return only the email content.
  `;

  const userPrompt = `
    Write an email with the following details:

    Purpose: ${purpose}
    Recipient: ${recipient}
    Tone: ${tone}
    Length: ${length}
    Additional Instructions: ${instructions}

    Include a suitable subject line and email body.
  `;

  return runAI(res, systemPrompt, userPrompt);
};

// 2. Message Generator
const generateMessage = async (req, res) => {
  const text = getText(req.body?.text);

  if (!text) {
    return res.status(400).json({
      success: false,
      message: "Message details are required.",
    });
  }

  const platform = getText(req.body?.platform) || "General";
  const tone = getText(req.body?.tone) || "Friendly";
  const length = getText(req.body?.length) || "Medium";

  const systemPrompt = `
    You are WriteMate AI, an expert message writer.
    Generate natural and engaging messages.
    Return only the message.
  `;

  const userPrompt = `
    Create a message using these details:

    Message Details: ${text}
    Platform: ${platform}
    Tone: ${tone}
    Length: ${length}
  `;

  return runAI(res, systemPrompt, userPrompt);
};

// 3. Text Rewriter
const rewriteText = async (req, res) => {
  const text = getText(req.body?.text);

  if (!text) {
    return res.status(400).json({
      success: false,
      message: "Text is required.",
    });
  }

  const style = getText(req.body?.style) || "Professional";

  const systemPrompt = `
    You are WriteMate AI, an expert text rewriting assistant.
    Preserve the original meaning while improving clarity.
    Return only the rewritten text.
  `;

  const userPrompt = `
    Rewrite the following text.

    Desired Style: ${style}

    Original Text:
    ${text}
  `;

  return runAI(res, systemPrompt, userPrompt);
};

// 4. Grammar Checker
const checkGrammar = async (req, res) => {
  const text = getText(req.body?.text);

  if (!text) {
    return res.status(400).json({
      success: false,
      message: "Text is required.",
    });
  }

  const systemPrompt = `
    You are WriteMate AI, an expert grammar checker.
    Correct grammar, spelling and punctuation.
    Preserve the original meaning.
    Return the corrected text and a short explanation of important corrections.
  `;

  const userPrompt = `
    Check and correct the grammar of this text:

    ${text}
  `;

  return runAI(res, systemPrompt, userPrompt);
};

// 5. Text Summarizer
const summarizeText = async (req, res) => {
  const text = getText(req.body?.text);

  if (!text) {
    return res.status(400).json({
      success: false,
      message: "Text is required.",
    });
  }

  const length = getText(req.body?.length) || "Short";

  const systemPrompt = `
    You are WriteMate AI, an expert summarizer.
    Create accurate summaries without changing the original meaning.
    Return only the summary.
  `;

  const userPrompt = `
    Summarize the following text.

    Desired Summary Length: ${length}

    Text:
    ${text}
  `;

  return runAI(res, systemPrompt, userPrompt);
};

module.exports = {
  generateEmail,
  generateMessage,
  rewriteText,
  checkGrammar,
  summarizeText,
};

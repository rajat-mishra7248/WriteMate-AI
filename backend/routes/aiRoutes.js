
const express = require("express");
const router = express.Router();

const {
  generateEmail,
  generateMessage,
  rewriteText,
  checkGrammar,
  summarizeText,
} = require("../controllers/aiController");

router.post("/email", generateEmail);
router.post("/message", generateMessage);
router.post("/rewrite", rewriteText);
router.post("/grammar", checkGrammar);
router.post("/summarize", summarizeText);

module.exports = router;

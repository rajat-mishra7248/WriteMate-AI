
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api/ai",
  headers: {
    "Content-Type": "application/json",
  },
});

// Email Generator
export const generateEmail = async (data) => {
  const response = await API.post("/email", data);
  return response.data.data.result;
};

// Message Generator
export const generateMessage = async (data) => {
  const response = await API.post("/message", data);
  return response.data.data.result;
};

// Text Rewriter
export const rewriteText = async (data) => {
  const response = await API.post("/rewrite", data);
  return response.data.data.result;
};

// Grammar Checker
export const checkGrammar = async (data) => {
  const response = await API.post("/grammar", data);
  return response.data.data.result;
};

// Summarizer
export const summarizeText = async (data) => {
  const response = await API.post("/summarize", data);
  return response.data.data.result;
};

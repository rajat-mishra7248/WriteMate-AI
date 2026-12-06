import { useState } from "react";
import {
  Sparkles,
  MessageSquare,
  FilePenLine,
  SpellCheck,
  AlignLeft,
  Copy,
  Trash2,
  Check,
  WandSparkles,
  FileText,
  RefreshCw,
} from "lucide-react";
import {
  generateMessage,
  rewriteText,
  checkGrammar,
  summarizeText,
} from "../services/aiApi";

function WritingTool({ page }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  // Message Generator settings
  const [platform, setPlatform] = useState("WhatsApp");
  const [tone, setTone] = useState("Friendly");
  const [messageLength, setMessageLength] = useState("Medium");

  // Text Rewriter settings
  const [rewriteStyle, setRewriteStyle] = useState("Professional");

  // Summarizer settings
  const [summaryLength, setSummaryLength] = useState("Medium");

  // Tool configurations
  const toolConfig = {
    "Message Generator": {
      icon: MessageSquare,
      heading: "AI Message Generator",
      description:
        "Create personalized messages for WhatsApp, LinkedIn and other platforms.",
      inputLabel: "What message do you want to create?",
      placeholder:
        "Example: Write a LinkedIn message to HR asking about internship opportunities...",
      inputTitle: "Message Details",
      outputTitle: "Generated Message",
      button: "Generate Message",
      outputPlaceholder:
        "Your generated message will appear here after connecting Gemini AI...",
      iconColor: "bg-blue-100 text-blue-600",
    },

    "Text Rewriter": {
      icon: FilePenLine,
      heading: "AI Text Rewriter",
      description:
        "Rewrite your existing text to improve clarity, quality and professionalism.",
      inputLabel: "Enter the text you want to rewrite",
      placeholder:
        "Paste your existing text here...",
      inputTitle: "Original Text",
      outputTitle: "Rewritten Text",
      button: "Rewrite Text",
      outputPlaceholder:
        "Your rewritten text will appear here after connecting Gemini AI...",
      iconColor: "bg-orange-100 text-orange-600",
    },

    "Grammar Checker": {
      icon: SpellCheck,
      heading: "AI Grammar Checker",
      description:
        "Correct grammar mistakes and make your writing clear and accurate.",
      inputLabel: "Enter text to check",
      placeholder:
        "Paste your text here to check grammar, spelling and sentence structure...",
      inputTitle: "Original Text",
      outputTitle: "Corrected Text",
      button: "Check Grammar",
      outputPlaceholder:
        "Your corrected text will appear here after connecting Gemini AI...",
      iconColor: "bg-green-100 text-green-600",
    },

    "Summarizer": {
      icon: AlignLeft,
      heading: "AI Text Summarizer",
      description:
        "Convert long articles, documents and paragraphs into concise summaries.",
      inputLabel: "Enter the content you want to summarize",
      placeholder:
        "Paste a long article, paragraph or document content here...",
      inputTitle: "Original Content",
      outputTitle: "Summary",
      button: "Summarize Text",
      outputPlaceholder:
        "Your summarized content will appear here after connecting Gemini AI...",
      iconColor: "bg-pink-100 text-pink-600",
    },
  };

  const config = toolConfig[page];

  const Icon = config.icon;

  const handleGenerate = async () => {
    if (!input.trim()) {
      alert("Please enter some text before continuing.");
      return;
    }

    try {
      setLoading(true);

      let result;

      if (page === "Message Generator") {
        result = await generateMessage({
          text: input,
          platform,
          tone,
          length: messageLength,
        });
      } else if (page === "Text Rewriter") {
        result = await rewriteText({
          text: input,
          style: rewriteStyle,
        });
      } else if (page === "Grammar Checker") {
        result = await checkGrammar({
          text: input,
        });
      } else if (page === "Summarizer") {
        result = await summarizeText({
          text: input,
          length: summaryLength,
        });
      }

      setOutput(result);
    } catch (error) {
      console.error("AI Generation Error:", error);

      alert(
        error.response?.data?.message ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // Copy output
  const handleCopy = async () => {
    if (!output.trim()) return;

    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      alert("Unable to copy text. Please copy manually.");
    }
  };

  // Clear input and output
  const handleClear = () => {
    setInput("");
    setOutput("");
    setCopied(false);
  };

  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <section>
        <div className="flex items-center gap-2 text-violet-600 text-sm font-semibold mb-2">
          <Sparkles size={17} />
          AI WRITING TOOL
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
          {config.heading}
        </h1>

        <p className="text-slate-500 mt-2 text-sm sm:text-base">
          {config.description}
        </p>
      </section>

      {/* Main Workspace */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Input Section */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className={`p-2.5 rounded-xl ${config.iconColor}`}>
              <Icon size={22} />
            </div>

            <div>
              <h2 className="font-bold text-lg">{config.inputTitle}</h2>

              <p className="text-xs text-slate-400 mt-1">
                Enter your content and select your preferences.
              </p>
            </div>
          </div>

          {/* Main Input */}
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-2">
              {config.inputLabel}
              <span className="text-red-500"> *</span>
            </label>

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={config.placeholder}
              rows={8}
              className="w-full border border-slate-200 rounded-xl p-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 resize-y"
            />

            <p className="text-xs text-slate-400 text-right mt-1">
              {input.length} characters
            </p>
          </div>

          {/* Message Generator Settings */}
          {page === "Message Generator" && (
            <>
              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2">
                  Select Platform
                </label>

                <select
                  value={platform}
                  onChange={(e) => setPlatform(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-3.5 text-sm bg-white outline-none focus:border-violet-500"
                >
                  <option>WhatsApp</option>
                  <option>LinkedIn</option>
                  <option>General Message</option>
                </select>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2">
                  Message Tone
                </label>

                <select
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  className="w-full border border-slate-200 rounded-xl p-3.5 text-sm bg-white outline-none focus:border-violet-500"
                >
                  <option>Professional</option>
                  <option>Formal</option>
                  <option>Friendly</option>
                  <option>Casual</option>
                  <option>Persuasive</option>
                </select>
              </div>

              <div className="mb-5">
                <label className="block text-sm font-semibold mb-2">
                  Message Length
                </label>

                <div className="grid grid-cols-3 gap-2">
                  {["Short", "Medium", "Detailed"].map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => setMessageLength(item)}
                      className={`py-3 px-2 rounded-xl border text-xs sm:text-sm font-medium ${
                        messageLength === item
                          ? "border-violet-500 bg-violet-50 text-violet-700"
                          : "border-slate-200 text-slate-600"
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* Text Rewriter Settings */}
          {page === "Text Rewriter" && (
            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2">
                Select Rewriting Style
              </label>

              <select
                value={rewriteStyle}
                onChange={(e) => setRewriteStyle(e.target.value)}
                className="w-full border border-slate-200 rounded-xl p-3.5 text-sm bg-white outline-none focus:border-violet-500"
              >
                <option>Professional</option>
                <option>Formal</option>
                <option>Friendly</option>
                <option>Simple and Clear</option>
                <option>Academic</option>
              </select>
            </div>
          )}

          {/* Grammar Checker Information */}
          {page === "Grammar Checker" && (
            <div className="mb-5 bg-green-50 border border-green-100 rounded-xl p-4">
              <div className="flex gap-2 items-center text-green-700">
                <SpellCheck size={18} />
                <span className="font-semibold text-sm">
                  Grammar and Writing Review
                </span>
              </div>

              <p className="text-xs text-green-700 mt-2 leading-5">
                The AI will check grammar, spelling, punctuation and sentence
                clarity.
              </p>
            </div>
          )}

          {/* Summarizer Settings */}
          {page === "Summarizer" && (
            <div className="mb-5">
              <label className="block text-sm font-semibold mb-2">
                Summary Length
              </label>

              <div className="grid grid-cols-3 gap-2">
                {["Short", "Medium", "Detailed"].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setSummaryLength(item)}
                    className={`py-3 px-2 rounded-xl border text-xs sm:text-sm font-medium ${
                      summaryLength === item
                        ? "border-violet-500 bg-violet-50 text-violet-700"
                        : "border-slate-200 text-slate-600"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="flex-1 flex justify-center items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl py-3.5 font-semibold text-sm transition disabled:opacity-50"
            >
              <WandSparkles size={18} />
              {loading ? "Generating..." : config.button}
            </button>

            <button
              onClick={handleClear}
              className="flex items-center justify-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl px-5 py-3.5 text-sm font-medium"
            >
              <Trash2 size={17} />
              Clear
            </button>
          </div>
        </section>

        {/* Output Section */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-green-100 text-green-600 rounded-xl">
                <FileText size={21} />
              </div>

              <div>
                <h2 className="font-bold text-lg">{config.outputTitle}</h2>

                <p className="text-xs text-slate-400 mt-1">
                  Review and edit your output.
                </p>
              </div>
            </div>

            <span className="bg-violet-50 text-violet-700 px-3 py-1.5 rounded-full text-xs font-medium w-fit">
              AI Output
            </span>
          </div>

          {/* Output Editor */}
          <textarea
            value={output}
            onChange={(e) => setOutput(e.target.value)}
            placeholder={config.outputPlaceholder}
            className="w-full min-h-[390px] border border-slate-200 rounded-xl p-4 text-sm leading-7 text-slate-700 outline-none focus:border-violet-400 resize-y"
          />

          {/* Output Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
            <p className="text-xs text-slate-400">{output.length} characters</p>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setOutput("")}
                disabled={!output}
                className="flex items-center gap-2 px-3 py-2.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40"
              >
                <RefreshCw size={15} />
                Clear Output
              </button>

              <button
                onClick={handleCopy}
                disabled={!output.trim()}
                className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-lg text-xs font-semibold disabled:opacity-40"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </div>

          {/* Information Card */}
          <div className="mt-7 bg-violet-50 border border-violet-100 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Sparkles size={19} className="text-violet-600 mt-0.5" />

              <div>
                <h3 className="text-sm font-semibold text-violet-800">
                  WriteMate AI Assistant
                </h3>

                <p className="text-xs text-violet-600 leading-6 mt-1">
                  Your writing workspace is ready. Actual AI processing will be
                  enabled through the Gemini API integration.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default WritingTool;
import { useState } from "react";

import {
  Mail,
  Sparkles,
  Copy,
  RotateCcw,
  Trash2,
  WandSparkles,
  FileText,
  User,
  MessageSquare,
  Check,
} from "lucide-react";
import { generateEmail } from "../services/aiApi";

function EmailGenerator() {
  const [purpose, setPurpose] = useState("");
  const [recipient, setRecipient] = useState("HR");
  const [tone, setTone] = useState("Professional");
  const [length, setLength] = useState("Medium");
  const [instructions, setInstructions] = useState("");
  const [output, setOutput] = useState("");
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);

  // Copy generated text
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

  // Clear all fields
  const handleClear = () => {
    setPurpose("");
    setRecipient("HR");
    setTone("Professional");
    setLength("Medium");
    setInstructions("");
    setOutput("");
    setCopied(false);
  };

  // Prepare the email generation request
  const handleGenerate = async () => {
    if (!purpose.trim()) {
      alert("Please enter email purpose.");
      return;
    }

    try {
      setLoading(true);

      const result = await generateEmail({
        purpose,
        recipient,
        tone,
        length,
        instructions,
      });

      setOutput(result);
    } catch (error) {
      console.error("Email Generation Error:", error);

      alert(
        error.response?.data?.message ||
          "Unable to generate email. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-7">
      {/* Page Heading */}
      <div>
        <div className="flex items-center gap-2 text-violet-600 text-sm font-semibold mb-2">
          <Sparkles size={17} />
          AI WRITING TOOL
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800">
          AI Email Generator
        </h1>

        <p className="text-slate-500 mt-2 text-sm sm:text-base">
          Create clear, professional and personalized emails with the help of
          AI.
        </p>
      </div>

      {/* Main Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Left: Input Form */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2.5 bg-violet-100 text-violet-600 rounded-xl">
              <Mail size={21} />
            </div>

            <div>
              <h2 className="font-bold text-lg">Email Details</h2>
              <p className="text-xs text-slate-400 mt-1">
                Provide details for your email.
              </p>
            </div>
          </div>

          {/* Email Purpose */}
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-2">
              What is your email about?
              <span className="text-red-500"> *</span>
            </label>

            <textarea
              value={purpose}
              onChange={(e) => setPurpose(e.target.value)}
              placeholder="Example: I want to apply for a software developer internship..."
              rows={4}
              className="w-full border border-slate-200 rounded-xl p-4 text-sm outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-100 resize-none"
            />

            <p className="text-xs text-slate-400 text-right mt-1">
              {purpose.length} characters
            </p>
          </div>

          {/* Recipient */}
          <div className="mb-5">
            <label className="flex items-center gap-2 text-sm font-semibold mb-2">
              <User size={16} className="text-violet-600" />
              Recipient
            </label>

            <select
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              className="w-full border border-slate-200 rounded-xl p-3.5 text-sm bg-white outline-none focus:border-violet-500"
            >
              <option value="HR">HR / Recruiter</option>
              <option value="Teacher">Teacher / Professor</option>
              <option value="Client">Client</option>
              <option value="Friend">Friend</option>
              <option value="Manager">Manager</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* Tone */}
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-3">
              Select Email Tone
            </label>

            <div className="grid grid-cols-2 gap-3">
              {["Professional", "Formal", "Friendly", "Casual"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setTone(item)}
                  className={`p-3 rounded-xl border text-sm font-medium transition ${
                    tone === item
                      ? "border-violet-500 bg-violet-50 text-violet-700"
                      : "border-slate-200 text-slate-600 hover:border-violet-300"
                  }`}
                >
                  {item}
                  {tone === item && <Check size={15} className="inline ml-2" />}
                </button>
              ))}
            </div>
          </div>

          {/* Length */}
          <div className="mb-5">
            <label className="block text-sm font-semibold mb-2">
              Email Length
            </label>

            <div className="grid grid-cols-3 gap-2">
              {["Short", "Medium", "Detailed"].map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLength(item)}
                  className={`py-3 px-2 rounded-xl border text-xs sm:text-sm font-medium transition ${
                    length === item
                      ? "border-violet-500 bg-violet-50 text-violet-700"
                      : "border-slate-200 text-slate-600 hover:border-violet-300"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Additional Instructions */}
          <div className="mb-6">
            <label className="flex items-center gap-2 text-sm font-semibold mb-2">
              <MessageSquare size={16} className="text-violet-600" />
              Additional Instructions
              <span className="text-xs font-normal text-slate-400">
                (Optional)
              </span>
            </label>

            <textarea
              value={instructions}
              onChange={(e) => setInstructions(e.target.value)}
              placeholder="Example: Mention my internship experience and keep it polite..."
              rows={3}
              className="w-full border border-slate-200 rounded-xl p-3.5 text-sm outline-none focus:border-violet-500 resize-none"
            />
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleGenerate}
              disabled={loading}
              className="flex-1 flex justify-center items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white rounded-xl py-3.5 font-semibold text-sm transition disabled:opacity-50"
            >
              <WandSparkles size={18} />
              {loading ? "Generating..." : "Generate Email"}
            </button>

            <button
              onClick={handleClear}
              className="flex items-center justify-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-600 rounded-xl px-5 py-3.5 text-sm font-medium"
            >
              <Trash2 size={17} />
              Clear
            </button>
          </div>
        </div>

        {/* Right: Output Editor */}
        <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-green-100 text-green-600 rounded-xl">
                <FileText size={21} />
              </div>

              <div>
                <h2 className="font-bold text-lg">Generated Email</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Your email will appear here.
                </p>
              </div>
            </div>

            <span className="bg-violet-50 text-violet-700 px-3 py-1.5 rounded-full text-xs font-medium w-fit">
              AI Output
            </span>
          </div>

          {/* Output Area */}
          <textarea
            value={output}
            onChange={(e) => setOutput(e.target.value)}
            placeholder="Your generated email will appear here after connecting Gemini AI..."
            className="w-full min-h-[390px] border border-slate-200 rounded-xl p-4 text-sm leading-7 text-slate-700 outline-none focus:border-violet-400 resize-y"
          />

          {/* Output Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 mt-5">
            <p className="text-xs text-slate-400">{output.length} characters</p>

            <div className="flex gap-2">
              <button
                onClick={() => setOutput("")}
                disabled={!output}
                className="flex items-center gap-2 px-3 py-2.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-600 hover:bg-slate-50 disabled:opacity-40"
              >
                <RotateCcw size={15} />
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

          {/* Information */}
          <div className="mt-7 bg-violet-50 border border-violet-100 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Sparkles size={19} className="text-violet-600 mt-0.5" />

              <div>
                <h3 className="text-sm font-semibold text-violet-800">
                  AI Writing Assistant
                </h3>

                <p className="text-xs text-violet-600 leading-6 mt-1">
                  Your email generation interface is ready. Gemini API
                  integration will enable actual AI generation in the upcoming
                  development phase.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EmailGenerator;
import { useState } from "react";
import {
  Sparkles,
  LayoutDashboard,
  Mail,
  MessageSquare,
  FilePenLine,
  SpellCheck,
  AlignLeft,
  Settings,
  Bell,
  Menu,
  X,
  ArrowRight,
  Zap,
  ShieldCheck,
  Copy,
} from "lucide-react";
import EmailGenerator from "./components/EmailGenerator";
import WritingTool from "./components/WritingTool";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigation = [
    { name: "Dashboard", icon: LayoutDashboard },
    { name: "Email Generator", icon: Mail },
    { name: "Message Generator", icon: MessageSquare },
    { name: "Text Rewriter", icon: FilePenLine },
    { name: "Grammar Checker", icon: SpellCheck },
    { name: "Summarizer", icon: AlignLeft },
  ];

  const tools = [
    {
      title: "AI Email Generator",
      description: "Create professional emails in seconds with AI.",
      icon: Mail,
      color: "bg-violet-100 text-violet-600",
      page: "Email Generator",
    },
    {
      title: "AI Message Generator",
      description: "Write WhatsApp and LinkedIn messages easily.",
      icon: MessageSquare,
      color: "bg-blue-100 text-blue-600",
      page: "Message Generator",
    },
    {
      title: "AI Text Rewriter",
      description: "Improve your writing and make it more clear.",
      icon: FilePenLine,
      color: "bg-orange-100 text-orange-600",
      page: "Text Rewriter",
    },
    {
      title: "Grammar Checker",
      description: "Correct grammar and improve your sentences.",
      icon: SpellCheck,
      color: "bg-green-100 text-green-600",
      page: "Grammar Checker",
    },
    {
      title: "AI Summarizer",
      description: "Turn lengthy content into short summaries.",
      icon: AlignLeft,
      color: "bg-pink-100 text-pink-600",
      page: "Summarizer",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      {/* Mobile Header */}
      <header className="lg:hidden flex items-center justify-between bg-white border-b px-5 py-4">
        <div className="flex items-center gap-2">
          <div className="bg-violet-600 text-white p-2 rounded-xl">
            <Sparkles size={20} />
          </div>
          <span className="font-bold text-xl">WriteMate AI</span>
        </div>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-slate-100"
          aria-label="Toggle navigation"
        >
          {sidebarOpen ? <X /> : <Menu />}
        </button>
      </header>

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 z-50 h-screen w-72 bg-white border-r border-slate-200 flex flex-col transition-transform duration-200
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="h-20 px-6 flex items-center gap-3 border-b border-slate-100">
          <div className="bg-violet-600 text-white p-2.5 rounded-xl">
            <Sparkles size={23} />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight">
              WriteMate <span className="text-violet-600">AI</span>
            </h1>
            <p className="text-xs text-slate-400">Your AI Writing Assistant</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex-1 px-4 py-7">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-4">
            Workspace
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = activePage === item.name;

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActivePage(item.name);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition
                    ${
                      isActive
                        ? "bg-violet-50 text-violet-700"
                        : "text-slate-500 hover:bg-slate-50 hover:text-slate-800"
                    }`}
                >
                  <Icon size={19} />
                  <span>{item.name}</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-violet-600" />
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Sidebar Bottom */}
        <div className="p-4 border-t border-slate-100">
          <button className="flex items-center gap-3 w-full p-3 rounded-xl text-slate-500 hover:bg-slate-50">
            <Settings size={19} />
            <span className="text-sm font-medium">Settings</span>
          </button>

          <div className="mt-4 bg-violet-50 rounded-xl p-4">
            <div className="flex items-center gap-2 text-violet-700">
              <Zap size={18} />
              <span className="font-semibold text-sm">Write smarter</span>
            </div>
            <p className="text-xs text-slate-500 mt-2 leading-5">
              Let AI help you create better content and save time.
            </p>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="lg:ml-72 min-h-screen">
        {/* Top Header */}
        <header className="hidden lg:flex h-20 bg-white border-b border-slate-200 items-center justify-between px-8">
          <div>
            <p className="text-sm text-slate-400">Workspace / {activePage}</p>
            <h2 className="font-semibold text-slate-800">{activePage}</h2>
          </div>

          <div className="flex items-center gap-5">
            <button
              className="relative p-2 text-slate-500 hover:bg-slate-100 rounded-full"
              aria-label="Notifications"
            >
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2 h-2 bg-violet-600 rounded-full" />
            </button>

            <div className="flex items-center gap-3 border-l pl-5">
              <div className="w-10 h-10 bg-violet-100 text-violet-700 rounded-full flex items-center justify-center font-bold">
                R
              </div>
              <div>
                <p className="text-sm font-semibold">My Workspace</p>
                <p className="text-xs text-slate-400">Free Plan</p>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-5 sm:p-8 lg:p-10 max-w-7xl mx-auto">
          {activePage === "Dashboard" ? (
            <>
              {/* Welcome Section */}
              <section className="bg-gradient-to-r from-violet-700 to-indigo-600 rounded-3xl p-7 sm:p-10 text-white relative overflow-hidden">
                <div className="relative z-10 max-w-2xl">
                  <div className="inline-flex items-center gap-2 bg-white/15 px-3 py-1.5 rounded-full text-xs mb-5">
                    <Sparkles size={14} />
                    AI-Powered Writing Assistant
                  </div>

                  <h2 className="text-3xl sm:text-4xl font-bold leading-tight">
                    Write better.
                    <br />
                    Communicate smarter.
                  </h2>

                  <p className="text-violet-100 mt-4 text-sm sm:text-base leading-7 max-w-lg">
                    Create professional emails, improve your messages and make
                    your writing effortless with WriteMate AI.
                  </p>

                  <button
                    onClick={() => setActivePage("Email Generator")}
                    className="mt-7 bg-white text-violet-700 px-5 py-3 rounded-xl font-semibold text-sm flex items-center gap-2 hover:bg-violet-50 transition"
                  >
                    Start Writing
                    <ArrowRight size={17} />
                  </button>
                </div>

                <div className="absolute -right-10 -bottom-24 w-72 h-72 bg-white/10 rounded-full" />
                <div className="absolute right-20 -top-24 w-48 h-48 bg-white/10 rounded-full" />
              </section>

              {/* Stats */}
              <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">AI Writing Tools</span>
                    <Sparkles className="text-violet-600" size={20} />
                  </div>
                  <h3 className="text-3xl font-bold mt-3">05</h3>
                  <p className="text-xs text-slate-400 mt-1">Available tools</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">Easy to Use</span>
                    <Zap className="text-orange-500" size={20} />
                  </div>
                  <h3 className="text-3xl font-bold mt-3">Fast</h3>
                  <p className="text-xs text-slate-400 mt-1">Simple writing workflow</p>
                </div>

                <div className="bg-white border border-slate-200 rounded-2xl p-5">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-slate-500">Secure API</span>
                    <ShieldCheck className="text-green-600" size={20} />
                  </div>
                  <h3 className="text-3xl font-bold mt-3">Safe</h3>
                  <p className="text-xs text-slate-400 mt-1">Backend-based AI integration</p>
                </div>
              </section>

              {/* Tools Section */}
              <section className="mt-10">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-xl font-bold">Explore AI Writing Tools</h2>
                    <p className="text-sm text-slate-400 mt-1">Choose a tool to get started.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {tools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <button
                        key={tool.title}
                        onClick={() => setActivePage(tool.page)}
                        className="text-left bg-white border border-slate-200 rounded-2xl p-6 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-100/50 transition group"
                      >
                        <div className="flex items-center justify-between">
                          <div className={`p-3 rounded-xl ${tool.color}`}>
                            <Icon size={23} />
                          </div>
                          <ArrowRight
                            size={19}
                            className="text-slate-300 group-hover:text-violet-600 transition"
                          />
                        </div>
                        <h3 className="font-semibold text-base mt-5">{tool.title}</h3>
                        <p className="text-sm text-slate-400 leading-6 mt-2">{tool.description}</p>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Bottom Section */}
              <section className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-violet-100 text-violet-600 p-3 rounded-xl">
                    <Copy size={21} />
                  </div>
                  <div>
                    <h3 className="font-semibold">Your writing, simplified</h3>
                    <p className="text-sm text-slate-400 mt-1">
                      Create, improve and manage your content in one place.
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActivePage("Email Generator")}
                  className="text-violet-700 font-semibold text-sm hover:text-violet-900"
                >
                  Try Email Generator →
                </button>
              </section>
            </>
          ) : activePage === "Email Generator" ? (
            <EmailGenerator />
          ) : (
            <WritingTool page={activePage} />
          )}

          <footer className="text-center text-xs text-slate-400 mt-12 pb-5">
            © 2026 WriteMate AI. Built to make writing easier.
          </footer>
        </div>
      </main>
    </div>
  );
}

export default App;
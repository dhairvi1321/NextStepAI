import React, { useState, useRef, useEffect } from "react";
import { useSendChatMessage } from "@workspace/api-client-react";
import type { ChatMessage } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Send, User, Compass, Loader2, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const SUGGESTED_PROMPTS = [
  "How do I transition into data science?",
  "What skills should a junior dev learn?",
  "Help me negotiate a raise",
  "How do I prepare for system design interviews?",
  "What's a good career path in AI/ML?"
];

export default function Chat() {
  const [messages, setMessages] = useState<ChatMessage[]>([{
    role: "assistant",
    content: "Hello! I'm CareerPilot AI, your personal career coach. How can I help you advance your career today?"
  }]);
  const [input, setInput] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const sendChat = useSendChatMessage();

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, sendChat.isPending]);

  const handleSend = (text: string) => {
    if (!text.trim() || sendChat.isPending) return;

    const userMessage: ChatMessage = { role: "user", content: text };
    const newHistory = [...messages, userMessage];
    
    setMessages(newHistory);
    setInput("");

    sendChat.mutate(
      { data: { message: text, history: messages } },
      {
        onSuccess: (response) => {
          setMessages([...newHistory, { role: "assistant", content: response.message }]);
        },
        onError: () => {
          setMessages([...newHistory, { role: "assistant", content: "I'm sorry, I encountered an error processing your request. Please try again." }]);
        }
      }
    );
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(input);
    }
  };

  const renderMessageContent = (content: string) => {
    // Basic markdown parsing for bold, lists, and code blocks
    let parsed = content
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code class="bg-muted px-1.5 py-0.5 rounded-md text-sm font-mono">$1</code>')
      .replace(/```([\s\S]*?)```/g, '<pre class="bg-muted p-4 rounded-md my-2 overflow-x-auto text-sm font-mono"><code>$1</code></pre>')
      .replace(/\n\n/g, '</p><p class="mt-4">')
      .replace(/\n- (.*)/g, '<li class="ml-4 list-disc">$1</li>');

    return <div className="prose prose-sm dark:prose-invert max-w-none" dangerouslySetInnerHTML={{ __html: `<p>${parsed}</p>` }} />;
  };

  return (
    <div className="flex flex-col h-[calc(100vh-4rem)] max-w-4xl mx-auto w-full p-4">
      <div className="mb-4">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-primary" />
          AI Coaching Session
        </h1>
        <p className="text-muted-foreground text-sm">Ask for advice, interview prep, or career strategies.</p>
      </div>

      <div className="flex-1 bg-card border rounded-2xl shadow-sm overflow-hidden flex flex-col">
        <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 sm:p-6 scroll-smooth">
          <div className="space-y-6">
            <AnimatePresence initial={false}>
              {messages.map((msg, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <Avatar className={`h-8 w-8 mt-1 border ${msg.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
                    {msg.role === "user" ? (
                      <AvatarFallback className="bg-primary text-primary-foreground"><User className="w-4 h-4" /></AvatarFallback>
                    ) : (
                      <AvatarFallback className="bg-primary/10 text-primary"><Compass className="w-4 h-4" /></AvatarFallback>
                    )}
                  </Avatar>
                  <div className={`flex flex-col max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                    <div 
                      className={`px-4 py-3 rounded-2xl ${
                        msg.role === "user" 
                          ? "bg-primary text-primary-foreground rounded-tr-sm" 
                          : "bg-muted text-foreground rounded-tl-sm"
                      }`}
                    >
                      {renderMessageContent(msg.content)}
                    </div>
                  </div>
                </motion.div>
              ))}
              {sendChat.isPending && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-4"
                >
                  <Avatar className="h-8 w-8 mt-1 border bg-muted">
                    <AvatarFallback className="bg-primary/10 text-primary"><Compass className="w-4 h-4" /></AvatarFallback>
                  </Avatar>
                  <div className="bg-muted px-4 py-4 rounded-2xl rounded-tl-sm w-16 flex justify-center">
                    <Loader2 className="w-4 h-4 animate-spin text-muted-foreground" />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="p-4 border-t bg-card/50 backdrop-blur-sm">
          {messages.length < 3 && (
            <div className="mb-4 flex flex-wrap gap-2">
              {SUGGESTED_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(prompt)}
                  className="text-xs bg-muted hover:bg-primary/10 hover:text-primary transition-colors border px-3 py-1.5 rounded-full text-muted-foreground"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}
          <div className="flex gap-2 relative items-center">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything about your career..."
              className="flex-1 rounded-full px-6 h-12 bg-background pr-14 shadow-sm"
              disabled={sendChat.isPending}
            />
            <Button 
              size="icon" 
              onClick={() => handleSend(input)}
              disabled={!input.trim() || sendChat.isPending}
              className="absolute right-1.5 h-9 w-9 rounded-full"
              data-testid="button-send-chat"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

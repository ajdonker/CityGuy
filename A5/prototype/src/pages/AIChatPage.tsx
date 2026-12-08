import { useEffect, useRef, useState } from "react";

import {
  Sparkles,
  RotateCcw,
  Info,
  Trees,
  Coffee,
  MapPin,
  Dumbbell,
} from "lucide-react";

import MobileLayout from "../layouts/MobileLayout";
import { createId } from "../utils/id";

import ChatBubble from "../components/ChatBubble";
import ChatInput from "../components/ChatInput";

import { useApp } from "../hooks/useApp";

import { loadData, saveData } from "../services/storage";

import { generateAIResponse } from "../services/aiService";

import type { ChatMessage } from "../types";

const CHAT_STORAGE_KEY = "chat-history-v1";

const initialMessages: ChatMessage[] = [
  {
    id: "welcome-message",
    role: "assistant",
    content:
      "Hi! I'm your City Guy Assistant. I can help you discover places that match your needs. What are you looking for today?",
  },
];

const suggestedPrompts = [
  {
    label: "Quiet parks",
    message: "Find me a quiet park with benches.",
    icon: Trees,
  },
  {
    label: "Cafés with Wi-Fi",
    message: "Find me a café with Wi-Fi.",
    icon: Coffee,
  },
  {
    label: "Nearby places",
    message: "Show me nearby places.",
    icon: MapPin,
  },
  {
    label: "Outdoor fitness",
    message: "Find an outdoor fitness activity.",
    icon: Dumbbell,
  },
];

export default function AIChatPage() {
  const { data } = useApp();

  const [messages, setMessages] = useState<ChatMessage[]>(() =>
    loadData(CHAT_STORAGE_KEY, initialMessages),
  );

  const [isThinking, setIsThinking] = useState(false);

  const [showResetDialog, setShowResetDialog] = useState(false);

  const [storageError, setStorageError] = useState("");

  const bottomRef = useRef<HTMLDivElement>(null);

  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "end",
    });
  }, [messages, isThinking]);

  useEffect(() => {
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  function updateMessages(nextMessages: ChatMessage[]) {
    setMessages(nextMessages);

    try {
      saveData(CHAT_STORAGE_KEY, nextMessages);

      setStorageError("");
    } catch {
      setStorageError("Unable to save chat history on this device.");
    }
  }

  function handleSend(content: string) {
    if (!content.trim() || isThinking) {
      return;
    }

    const userMessage: ChatMessage = {
      id: createId(),
      role: "user",
      content: content.trim(),
    };

    const nextMessages = [...messages, userMessage];

    updateMessages(nextMessages);

    setIsThinking(true);

    timeoutRef.current = setTimeout(() => {
      const response = generateAIResponse(content, data.reviews);

      const assistantMessage: ChatMessage = {
        id: createId(),
        role: "assistant",
        content: response.content,
        recommendedPlaceIds: response.recommendedPlaceIds,
      };

      updateMessages([...nextMessages, assistantMessage]);

      setIsThinking(false);

      timeoutRef.current = null;
    }, 650);
  }

  function resetConversation() {
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    updateMessages([...initialMessages]);

    setIsThinking(false);
    setShowResetDialog(false);
  }

  return (
    <MobileLayout>
      <div className="flex h-full min-h-0 flex-col">
        {/* Chat header */}
        <header
          className="flex shrink-0
        items-center gap-3 border-b
        border-border bg-white p-4"
        >
          <div
            className="flex size-12
          shrink-0 items-center justify-center
          rounded-xl bg-green-100 text-primary"
          >
            <Sparkles size={26} />
          </div>

          <div className="min-w-0 flex-1">
            <h1 className="font-bold">City Guy Assistant</h1>

            <p className="text-xs text-muted">Discover your city</p>
          </div>

          <button
            type="button"
            aria-label="Start a new conversation"
            onClick={() => setShowResetDialog(true)}
            className="flex size-11
            items-center justify-center
            rounded-xl text-primary
            hover:bg-background"
          >
            <RotateCcw size={22} />
          </button>
        </header>

        {/* Prototype notice */}
        <div
          className="flex shrink-0
        items-center gap-2 bg-background
        px-4 py-2 text-xs text-primary"
        >
          <Info size={15} className="shrink-0" />
          Simulated AI assistant — local place data
        </div>

        {/* Chat messages */}
        <div
          role="log"
          aria-label="Conversation"
          aria-live="polite"
          className="min-h-0 flex-1
          space-y-5 overflow-y-auto p-4"
        >
          {messages.map((message) => (
            <ChatBubble key={message.id} message={message} />
          ))}

          {/* Suggested prompts */}
          {messages.length === 1 && (
            <section className="space-y-3">
              <p
                className="text-xs
              font-medium text-muted"
              >
                Try asking:
              </p>

              <div
                className="grid
              grid-cols-2 gap-2"
              >
                {suggestedPrompts.map((prompt) => {
                  const Icon = prompt.icon;

                  return (
                    <button
                      key={prompt.label}
                      type="button"
                      disabled={isThinking}
                      onClick={() => handleSend(prompt.message)}
                      className="flex min-h-20
                      flex-col items-start
                      justify-center gap-2
                      rounded-xl border
                      border-border p-3
                      text-left hover:border-primary"
                    >
                      <Icon size={21} className="text-primary" />

                      <span
                        className="text-xs
                      font-medium"
                      >
                        {prompt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Thinking indicator */}
          {isThinking && (
            <div role="status" className="flex items-center gap-2">
              <div
                className="flex size-9
              items-center justify-center
              rounded-full bg-green-100
              text-primary"
              >
                <Sparkles size={18} />
              </div>

              <div
                className="flex items-center
              gap-1 rounded-2xl bg-gray-100
              px-4 py-4"
              >
                {[0, 1, 2].map((index) => (
                  <span
                    key={index}
                    className="size-2
                    animate-bounce rounded-full
                    bg-gray-400"
                    style={{
                      animationDelay: `${index * 150}ms`,
                    }}
                  />
                ))}

                <span className="sr-only">
                  Assistant is preparing a response
                </span>
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {storageError && (
          <p
            role="alert"
            className="px-4 py-2
            text-xs text-danger"
          >
            {storageError}
          </p>
        )}

        {/* Message input */}
        <ChatInput onSend={handleSend} disabled={isThinking} />
      </div>

      {/* Reset confirmation */}
      {showResetDialog && (
        <div
          className="fixed inset-0 z-[2000]
        flex items-center justify-center
        bg-black/40 p-5"
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-chat-title"
            className="w-full max-w-sm
            space-y-4 rounded-2xl
            bg-white p-6 shadow-xl"
          >
            <h2 id="reset-chat-title" className="text-lg font-bold">
              Start a new conversation?
            </h2>

            <p className="text-sm text-muted">
              Your current chat history will be deleted.
            </p>

            <div
              className="grid
            grid-cols-2 gap-3"
            >
              <button
                type="button"
                onClick={() => setShowResetDialog(false)}
                className="min-h-12 rounded-xl
                border border-border
                font-medium"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={resetConversation}
                className="min-h-12 rounded-xl
                bg-primary font-medium
                text-white"
              >
                New chat
              </button>
            </div>
          </section>
        </div>
      )}
    </MobileLayout>
  );
}

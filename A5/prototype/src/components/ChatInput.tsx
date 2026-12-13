import { useState } from "react";

import type { FormEvent } from "react";

import { Send } from "lucide-react";

interface ChatInputProps {
  onSend: (message: string) => void;
  disabled?: boolean;
}

export default function ChatInput({
  onSend,
  disabled = false,
}: ChatInputProps) {
  const [message, setMessage] = useState("");

  function handleSubmit(event: FormEvent) {
    event.preventDefault();

    const content = message.trim();

    if (!content || disabled) {
      return;
    }

    onSend(content);
    setMessage("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2
      border-t border-border bg-surface p-3"
    >
      <input
        type="text"
        aria-label="Message City Guy Assistant"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Ask me anything..."
        maxLength={500}
        disabled={disabled}
        autoComplete="off"
        className="min-h-12 min-w-0 flex-1
        rounded-lg border border-border
        bg-surface px-3 text-sm
        disabled:opacity-50"
      />

      <button
        type="submit"
        aria-label="Send message"
        title="Send message"
        disabled={disabled || !message.trim()}
        className="flex size-12 shrink-0
        items-center justify-center
        rounded-lg bg-primary text-white
        transition-colors hover:bg-primary-hover disabled:opacity-40"
      >
        <Send size={20} />
      </button>
    </form>
  );
}

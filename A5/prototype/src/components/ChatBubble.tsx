import { Bot, UserRound } from "lucide-react";

import { useNavigate } from "react-router-dom";

import type { ChatMessage } from "../types";

import PlaceCard from "./PlaceCard";

import { getPlaceById } from "../services/placeService";

interface ChatBubbleProps {
  message: ChatMessage;
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const navigate = useNavigate();

  const isUser = message.role === "user";

  const recommendedPlaces = (message.recommendedPlaceIds ?? [])
    .map(getPlaceById)
    .filter((place) => place !== undefined);

  return (
    <article
      aria-label={isUser ? "Your message" : "Assistant message"}
      className={`
        flex items-start gap-2
        ${isUser ? "flex-row-reverse" : ""}
      `}
    >
      <div
        className={`
          flex size-9 shrink-0 items-center
          justify-center rounded-full
          ${isUser ? "bg-background text-muted" : "bg-surface text-primary"}
        `}
      >
        {isUser ? <UserRound size={19} /> : <Bot size={20} />}
      </div>

      <div
        className={`
          min-w-0 max-w-[85%] space-y-3
          ${isUser ? "items-end" : ""}
        `}
      >
        <div
          className={`
            whitespace-pre-wrap break-words
            rounded-lg border px-3 py-2.5
            text-sm leading-relaxed
            ${
              isUser
                ? "border-transparent bg-primary-soft text-text-main"
                : "border-border bg-surface text-text-main"
            }
          `}
        >
          {message.content}
        </div>

        {recommendedPlaces.length > 0 && (
          <div className="space-y-3">
            {recommendedPlaces.map((place) => (
              <PlaceCard
                key={place.id}
                place={place}
                onClick={() => navigate(`/places/${place.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

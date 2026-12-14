import { useNavigate } from "react-router-dom";

import type { ChatMessage } from "../types";

import PlaceCard from "./PlaceCard";
import UserAvatar from "./UserAvatar";
import AssistantAvatar from "./AssistantAvatar";
import { useApp } from "../hooks/useApp";

import { getPlaceById } from "../services/placeService";

interface ChatBubbleProps {
  message: ChatMessage;
}

export default function ChatBubble({ message }: ChatBubbleProps) {
  const navigate = useNavigate();
  const { data } = useApp();

  const isUser = message.role === "user";

  const recommendedPlaces = (message.recommendedPlaceIds ?? [])
    .map(getPlaceById)
    .filter((place) => place !== undefined);

  return (
    <article
      aria-label={isUser ? "Your message" : "Assistant message"}
      className={`
        flex items-start gap-2 text-sm leading-relaxed
        ${isUser ? "flex-row-reverse" : ""}
      `}
    >
      {isUser ? (
        <UserAvatar user={data.user} className="size-[calc(1lh_+_1.25rem_+_2px)]" />
      ) : (
        <AssistantAvatar />
      )}

      <div
        className={`
          min-w-0 max-w-[calc(100%_-_1lh_-_1.75rem_-_2px)] space-y-3
          ${isUser ? "items-end" : ""}
        `}
      >
        <div
          className={`
            whitespace-pre-wrap break-words
            rounded-lg border px-3 py-2.5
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

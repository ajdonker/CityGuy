import { useState } from "react";

import { defaultUserAvatar } from "../data/mockData";
import type { User } from "../types";

interface UserAvatarProps {
  user: Pick<User, "name" | "avatar">;
  className?: string;
}

export default function UserAvatar({ user, className = "size-10" }: UserAvatarProps) {
  const [failedSources, setFailedSources] = useState<string[]>([]);
  const source = [user.avatar, defaultUserAvatar].find(
    (src) => src && !failedSources.includes(src),
  );
  const name = user.name.trim() || "City Guy";
  const initials = name.split(/\s+/).slice(0, 2)
    .map((part) => part.charAt(0)).join("").toUpperCase();

  return (
    <span className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-soft font-semibold text-primary ${className}`}>
      {source ? (
        <img
          src={source}
          alt={`${name}'s profile photo`}
          width={512}
          height={512}
          decoding="async"
          draggable={false}
          onError={() => setFailedSources((previous) => previous.includes(source) ? previous : [...previous, source])}
          className="size-full object-cover"
        />
      ) : (
        <span role="img" aria-label={`${name}'s avatar`}>{initials}</span>
      )}
    </span>
  );
}

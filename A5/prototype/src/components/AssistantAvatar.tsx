import { useState } from "react";
import { Smile } from "lucide-react";

export default function AssistantAvatar() {
  const [failed, setFailed] = useState(false);

  return (
    <span
      role="img"
      aria-label={failed ? "City Guy Assistant" : "City Guy Assistant, Doraemon avatar"}
      className="inline-flex size-[50px] shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-soft text-primary"
    >
      {failed ? (
        <Smile size={26} aria-hidden="true" />
      ) : (
        <img
          src="/images/assistant-doraemon-bold.png"
          alt=""
          width={286}
          height={348}
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-fill"
        />
      )}
    </span>
  );
}

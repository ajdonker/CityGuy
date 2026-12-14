import { useState } from "react";
import { Smile } from "lucide-react";

export default function AssistantAvatar() {
  const [failed, setFailed] = useState(false);

  return (
    <span
      role="img"
      aria-label={failed ? "City Guy Assistant" : "City Guy Assistant, Doraemon avatar"}
      className="inline-flex size-[calc(1lh_+_1.25rem_+_2px)] shrink-0 items-center justify-center overflow-hidden rounded-full bg-cyan-50 text-sm leading-relaxed text-cyan-700"
    >
      {failed ? (
        <Smile className="size-4/5" aria-hidden="true" />
      ) : (
        <img
          src="/images/assistant-doraemon-cyan.png"
          alt=""
          width={331}
          height={321}
          decoding="async"
          onError={() => setFailed(true)}
          className="size-full object-fill"
        />
      )}
    </span>
  );
}

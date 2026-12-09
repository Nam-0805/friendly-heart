import { useState } from "react";
import { reactionNames, storyTags } from "../data/stories";

function StoryCard({ tag, author, text, reactions }) {
  // จำว่าเรากดปุ่มไหนไปแล้วบ้าง เช่น { กอด: true }
  const [pressed, setPressed] = useState({});

  const tagInfo = storyTags.find((item) => item.name === tag) ?? storyTags[0];
  const Icon = tagInfo.icon;

  function toggleReaction(name) {
    setPressed({ ...pressed, [name]: !pressed[name] });
  }

  return (
    <article className="rounded-3xl bg-white/90 p-5 shadow-sm">
      {/* หมวด + คนเขียน */}
      <div className="flex items-center gap-3">
        <span className={`grid size-10 shrink-0 place-items-center rounded-full ${tagInfo.color}`}>
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="leading-tight">
          <p className="text-sm font-semibold">{tag}</p>
          <p className="text-xs text-cocoa-soft">{author}</p>
        </div>
      </div>

      <p className="mt-3 leading-relaxed">{text}</p>

      {/* ปุ่มส่งความรู้สึก */}
      <div className="mt-4 flex flex-wrap gap-2">
        {reactionNames.map((name) => {
          const isPressed = Boolean(pressed[name]);
          const count = (reactions[name] ?? 0) + (isPressed ? 1 : 0);
          return (
            <button
              key={name}
              type="button"
              onClick={() => toggleReaction(name)}
              aria-pressed={isPressed}
              className={`min-h-9 rounded-full border px-4 text-sm transition ${
                isPressed
                  ? "border-heart bg-blush font-semibold"
                  : "border-cocoa/15 bg-white hover:bg-cocoa/5"
              }`}
            >
              {name}
              {count > 0 && <span className="ml-1.5 text-cocoa-soft">{count}</span>}
            </button>
          );
        })}
      </div>
    </article>
  );
}

export default StoryCard;

import { challengeOptions, challenges } from "@/db/schema";
import { cn } from "@/lib/utils";

import { Card } from "./card";

type ChallengeProps = {
  options: (typeof challengeOptions.$inferSelect)[];
  onSelect: (id: number) => void;
  status: "correct" | "wrong" | "none";
  selectedOption?: number;
  disabled?: boolean;
  type: (typeof challenges.$inferSelect)["type"];
  answer?: string;
  onAnswerChange?: (value: string) => void;
};

export const Challenge = ({
  options,
  onSelect,
  status,
  selectedOption,
  disabled,
  type,
  answer,
  onAnswerChange,
}: ChallengeProps) => {
  if (type === "INPUT") {
    return (
      <div className="mt-6 flex flex-col gap-y-3">
        <label className="text-sm font-medium text-neutral-700 lg:text-base">
          Digite sua resposta em espanhol abaixo:
        </label>
        <input
          type="text"
          className="w-full rounded-xl border-2 border-slate-200 px-4 py-3 text-base outline-none focus:border-green-400"
          value={answer ?? ""}
          onChange={(e) => onAnswerChange?.(e.target.value)}
          disabled={disabled}
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid gap-2",
        type === "ASSIST" && "grid-cols-1",
        type === "SELECT" &&
          "grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(0,1fr))]"
      )}
    >
      {options.map((option, i) => (
        <Card
          key={option.id}
          id={option.id}
          text={option.text}
          imageSrc={option.imageSrc}
          shortcut={`${i + 1}`}
          selected={selectedOption === option.id}
          onClick={() => onSelect(option.id)}
          status={status}
          audioSrc={option.audioSrc}
          disabled={disabled}
          type={type}
        />
      ))}
    </div>
  );
};

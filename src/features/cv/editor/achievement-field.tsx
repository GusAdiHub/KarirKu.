export function AchievementField({
  id,
  achievements,
  onChange,
}: {
  id: string;
  achievements: string[];
  onChange: (achievements: string[]) => void;
}) {
  const hintId = `${id}-hint`;
  return (
    <div className="grid min-w-0 gap-2">
      <label htmlFor={id} className="text-small font-semibold">
        Pencapaian
      </label>
      <textarea
        id={id}
        aria-describedby={hintId}
        rows={3}
        className="ui-input resize-y"
        value={achievements.join("\n")}
        onChange={(event) => {
          const value = event.target.value;
          onChange(value ? value.split("\n") : []);
        }}
        onBlur={() => {
          const filled = achievements.filter((line) => line.trim());
          if (filled.length !== achievements.length) onChange(filled);
        }}
      />
      <p id={hintId} className="text-small text-muted">
        Tulis satu pencapaian per baris.
      </p>
    </div>
  );
}

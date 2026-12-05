import { useAmbientMusic } from "../hooks/useAmbientMusic";
import { Icon } from "./Icons";

export function MusicButton({ visible }: { visible: boolean }) {
  const { playing, toggle, supported } = useAmbientMusic();

  if (!visible || !supported) return null;

  return (
    <button
      type="button"
      className="music-button"
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? "Pause background music" : "Play background music"}
    >
      {playing ? (
        <span className="equalizer" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
        </span>
      ) : (
        <Icon name="sound" className="h-5 w-5" />
      )}
      <span className="music-label" aria-hidden="true">
        {playing ? "Pause ambience" : "Play ambience"}
      </span>
    </button>
  );
}

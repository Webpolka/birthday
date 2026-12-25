import { Maximize, Minimize } from 'lucide-react';
import { useFullscreen } from '../../hooks/useFullscreen';

export default function FullscreenButton() {
  const { isFullscreen, toggle } = useFullscreen();
  return (
    <button
      className="icon-btn"
      onClick={() => toggle()}
      aria-label={isFullscreen ? 'Выйти из полноэкранного режима' : 'Полный экран'}
    >
      {isFullscreen ? <Minimize size={18} /> : <Maximize size={18} />}
    </button>
  );
}
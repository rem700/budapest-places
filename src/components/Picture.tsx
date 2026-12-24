import type { Dict } from '@/lib/i18n';
import { type PhotoName, photos } from '@/lib/photos';

const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
type Props = { name: PhotoName; d: Dict; className?: string; first?: boolean };

/** `first` is for the picture on the first screen: it loads at once, the others wait until they are close. */
export function Picture({ name, d, className, first }: Props) {
  const { width, height, alt } = photos[name];
  return (
    <picture className={className}>
      {name === 'bridge' && <source media="(max-width: 700px)" srcSet={`${base}/photos/bridge-small.webp`} />}
      <img
        src={`${base}/photos/${name}.webp`}
        width={width}
        height={height}
        alt={d[alt]}
        loading={first ? 'eager' : 'lazy'}
        fetchPriority={first ? 'high' : undefined}
        decoding="async"
      />
    </picture>
  );
}

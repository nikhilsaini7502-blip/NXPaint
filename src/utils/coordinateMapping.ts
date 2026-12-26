/**
 * Coordinate mapping utilities between video frames (with CSS object-cover)
 * and the browser viewport/canvas.
 */

export interface ScreenMappingOptions {
  normX: number;
  normY: number;
  containerWidth: number;
  containerHeight: number;
  videoWidth: number;
  videoHeight: number;
  mirror?: boolean;
}

/**
 * Maps normalized video landmark coordinates [0, 1] to exact viewport/screen pixel coordinates,
 * taking into account CSS `object-cover` scaling and centering.
 */
export function mapLandmarkToScreen({
  normX,
  normY,
  containerWidth,
  containerHeight,
  videoWidth,
  videoHeight,
  mirror = false,
}: ScreenMappingOptions): { x: number; y: number } {
  if (!containerWidth || !containerHeight) {
    return { x: 0, y: 0 };
  }

  // If video dimensions not yet available, fallback to container direct scaling
  if (!videoWidth || !videoHeight) {
    const effectiveX = mirror ? 1 - normX : normX;
    return {
      x: effectiveX * containerWidth,
      y: normY * containerHeight,
    };
  }

  // CSS object-cover math:
  // scale is max of horizontal and vertical scale factors
  const scale = Math.max(containerWidth / videoWidth, containerHeight / videoHeight);
  const renderedWidth = videoWidth * scale;
  const renderedHeight = videoHeight * scale;

  // Center offsets
  const offsetX = (containerWidth - renderedWidth) / 2;
  const offsetY = (containerHeight - renderedHeight) / 2;

  // Effective horizontal normalized coord (with mirror support)
  const effectiveNormX = mirror ? 1 - normX : normX;

  const screenX = offsetX + effectiveNormX * renderedWidth;
  const screenY = offsetY + normY * renderedHeight;

  return {
    x: screenX,
    y: screenY,
  };
}

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mapLandmarkToScreen } from './coordinateMapping.ts';

test('mapLandmarkToScreen maps 1:1 when aspect ratios match', () => {
  const result = mapLandmarkToScreen({
    normX: 0.5,
    normY: 0.5,
    containerWidth: 1920,
    containerHeight: 1080,
    videoWidth: 1280,
    videoHeight: 720,
    mirror: false,
  });

  assert.equal(Math.round(result.x), 960);
  assert.equal(Math.round(result.y), 540);
});

test('mapLandmarkToScreen correctly centers when container is wider than video (4:3 into 16:9)', () => {
  // Container: 1920x1080 (16:9). Video: 640x480 (4:3)
  // Scale = max(1920/640, 1080/480) = max(3, 2.25) = 3
  // renderedWidth = 640 * 3 = 1920
  // renderedHeight = 480 * 3 = 1440
  // offsetY = (1080 - 1440) / 2 = -180
  const center = mapLandmarkToScreen({
    normX: 0.5,
    normY: 0.5,
    containerWidth: 1920,
    containerHeight: 1080,
    videoWidth: 640,
    videoHeight: 480,
    mirror: false,
  });

  assert.equal(Math.round(center.x), 960);
  assert.equal(Math.round(center.y), 540);
});

test('mapLandmarkToScreen supports horizontal mirror', () => {
  const mirrored = mapLandmarkToScreen({
    normX: 0.2,
    normY: 0.5,
    containerWidth: 1000,
    containerHeight: 1000,
    videoWidth: 1000,
    videoHeight: 1000,
    mirror: true,
  });

  // Mirrored x = (1 - 0.2) * 1000 = 800
  assert.equal(Math.round(mirrored.x), 800);
});

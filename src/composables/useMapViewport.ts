import { computed, ref } from "vue";

export const DIMENSIONS = {
  width: 2000,
  height: 3000
};

const MIN_ZOOM = 1;
const MAX_ZOOM = 6;

interface Viewport {
  x: number
  y: number
  width: number
  height: number
}

interface PointerPosition {
  x: number
  y: number
}

interface PanGesture {
  type: "pan"
  startViewport: Viewport
  startPoint: PointerPosition
  inverseMatrix: DOMMatrix
}

interface PinchGesture {
  type: "pinch"
  startViewport: Viewport
  startDistance: number
  startMidpoint: PointerPosition
  inverseMatrix: DOMMatrix
}

type Gesture = PanGesture | PinchGesture;

function clampViewport(viewport: Viewport): Viewport {
  const width = Math.max(
    DIMENSIONS.width / MAX_ZOOM,
    Math.min(DIMENSIONS.width / MIN_ZOOM, viewport.width)
  );

  const height = width * (DIMENSIONS.height / DIMENSIONS.width);

  return {
    x: Math.max(0, Math.min(DIMENSIONS.width - width, viewport.x)),
    y: Math.max(0, Math.min(DIMENSIONS.height - height, viewport.y)),
    width,
    height
  };
}

function getDistance(a: PointerPosition, b: PointerPosition): number {
  return Math.hypot(b.x - a.x, b.y - a.y);
}

function getMidpoint(a: PointerPosition, b: PointerPosition): PointerPosition {
  return {
    x: (a.x + b.x) / 2,
    y: (a.y + b.y) / 2
  };
}

function transformPoint(
  svg: SVGSVGElement,
  point: PointerPosition,
  matrix: DOMMatrix
): PointerPosition {
  const svgPoint = svg.createSVGPoint();
  svgPoint.x = point.x;
  svgPoint.y = point.y;

  const transformed = svgPoint.matrixTransform(matrix);
  return { x: transformed.x, y: transformed.y };
}

function getInverseMatrix(svg: SVGSVGElement): DOMMatrix | null {
  const matrix = svg.getScreenCTM();
  return matrix ? matrix.inverse() : null;
}

function zoomViewport(viewport: Viewport, anchor: PointerPosition, factor: number): Viewport {
  const width = viewport.width * factor;
  const height = viewport.height * factor;

  return clampViewport({
    x: anchor.x - (anchor.x - viewport.x) * factor,
    y: anchor.y - (anchor.y - viewport.y) * factor,
    width,
    height
  });
}

export function useMapViewport() {
  const viewport = ref<Viewport>({ x: 0, y: 0, width: DIMENSIONS.width, height: DIMENSIONS.height });

  const viewBox = computed(() => {
    const { x, y, width, height } = viewport.value;
    return `${x} ${y} ${width} ${height}`;
  });

  const pointers = new Map<number, PointerPosition>();

  let gesture: Gesture | null = null;

  function getPointer(event: PointerEvent): PointerPosition {
    return { x: event.clientX, y: event.clientY };
  }

  function startPan(svg: SVGSVGElement, pointer: PointerPosition) {
    const inverseMatrix = getInverseMatrix(svg);
    if (!inverseMatrix) return;

    gesture = {
      type: "pan",
      startViewport: { ...viewport.value },
      startPoint: transformPoint(svg, pointer, inverseMatrix),
      inverseMatrix
    };
  }

  function startPinch(svg: SVGSVGElement) {
    const [a, b] = [...pointers.values()];
    if (!a || !b) return;

    const inverseMatrix = getInverseMatrix(svg);
    if (!inverseMatrix) return;

    const midpoint = getMidpoint(a, b);

    gesture = {
      type: "pinch",
      startViewport: { ...viewport.value },
      startDistance: getDistance(a, b),
      startMidpoint: transformPoint(svg, midpoint, inverseMatrix),
      inverseMatrix
    };
  }

  function onPointerDown(event: PointerEvent) {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const svg = event.currentTarget as SVGSVGElement;
    svg.setPointerCapture(event.pointerId);

    pointers.set(event.pointerId, getPointer(event));

    if (pointers.size === 1) {
      startPan(svg, getPointer(event));
    } else if (pointers.size === 2) {
      startPinch(svg);
    }

    event.preventDefault();
  }

  function onPointerMove(event: PointerEvent) {
    if (!pointers.has(event.pointerId)) return;

    const svg = event.currentTarget as SVGSVGElement;
    pointers.set(event.pointerId, getPointer(event));

    if (!gesture) return;

    if (gesture.type === "pan") {
      const currentPoint = transformPoint(svg, getPointer(event), gesture.inverseMatrix);
      const dx = currentPoint.x - gesture.startPoint.x;
      const dy = currentPoint.y - gesture.startPoint.y;

      viewport.value = clampViewport({
        ...gesture.startViewport,
        x: gesture.startViewport.x - dx,
        y: gesture.startViewport.y - dy
      });

      return;
    }

    const [a, b] = [...pointers.values()];
    if (!a || !b) return;

    const distance = getDistance(a, b);
    if (distance === 0) return;

    const midpoint = transformPoint(svg, getMidpoint(a, b), gesture.inverseMatrix);
    const factor = gesture.startDistance / distance;
    const zoomed = zoomViewport(gesture.startViewport, gesture.startMidpoint, factor);

    viewport.value = clampViewport({
      ...zoomed,
      x: zoomed.x - (midpoint.x - gesture.startMidpoint.x),
      y: zoomed.y - (midpoint.y - gesture.startMidpoint.y)
    });
  }

  function onPointerUp(event: PointerEvent) {
    if (!pointers.has(event.pointerId)) return;

    const svg = event.currentTarget as SVGSVGElement;

    pointers.delete(event.pointerId);

    if (pointers.size === 1) {
      const [remainingPointer] = [...pointers.values()];
      startPan(svg, remainingPointer);
    } else {
      gesture = null;
    }
  }

  function onWheel(event: WheelEvent) {
    const svg = event.currentTarget as SVGSVGElement;
    const inverseMatrix = getInverseMatrix(svg);
    if (!inverseMatrix) return;

    const anchor = transformPoint(svg, { x: event.clientX, y: event.clientY }, inverseMatrix);
    const factor = Math.exp(event.deltaY * 0.001);

    viewport.value = zoomViewport(
      viewport.value,
      anchor,
      factor
    );
  }

  function zoomBy(factor: number) {
    const anchor = {
      x: viewport.value.x + viewport.value.width / 2,
      y: viewport.value.y + viewport.value.height / 2
    };
    viewport.value = zoomViewport(viewport.value, anchor, factor);
  }

  return {
    viewBox,
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onWheel,
    zoomIn: () => zoomBy(0.8),
    zoomOut: () => zoomBy(1.25)
  };
}

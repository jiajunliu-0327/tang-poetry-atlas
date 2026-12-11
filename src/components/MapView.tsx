import { useEffect, useRef } from 'react';
import { mapCtrl } from '../lib/mapController';
import type { HeatCell } from '../lib/dataService';

interface Props {
  onOpen: (v: any) => void;
  onTrailNode?: (poetId: string, idx: number) => void;
}

/** 地图容器：初始化 MapController 并注入回调 */
export function MapView({ onOpen, onTrailNode }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) {
      mapCtrl.init(ref.current);
      mapCtrl.onCityClick = (locId) => onOpen({ kind: 'loc', id: locId });
      mapCtrl.onPoemClick = (poemId) => onOpen({ kind: 'poem', id: poemId });
      mapCtrl.onEventClick = (eventId) => onOpen({ kind: 'event', id: eventId });
      mapCtrl.onPoetDotClick = (poetId) => onOpen({ kind: 'poet', id: poetId });
      mapCtrl.onHeatClick = (cell: HeatCell) => onOpen({ kind: 'heatDetail', cell });
      mapCtrl.onCircuitClick = (circuitId) => onOpen({ kind: 'circuit', id: circuitId });
      mapCtrl.onTrailNodeClick = (poetId, idx) => onTrailNode?.(poetId, idx);
    }
    const onResize = () => mapCtrl.map?.invalidateSize();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [onOpen, onTrailNode]);

  return <div className="map-container" ref={ref} />;
}

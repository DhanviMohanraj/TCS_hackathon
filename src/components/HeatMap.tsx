import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Polygon, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Zone, MapMode } from '../types/heatwave';
import { Layers, Flame, AlertTriangle, ShieldCheck, Navigation, Info } from 'lucide-react';

interface HeatMapProps {
  zones: Zone[];
  selectedZoneId: string;
  onSelectZone: (zone: Zone) => void;
  mapMode: MapMode;
  onToggleMapMode: (mode: MapMode) => void;
  tempUnit: 'C' | 'F';
}

// Controller component to smoothly pan/zoom map when active zone changes
const MapRecenter: React.FC<{ selectedZone: Zone | undefined }> = ({ selectedZone }) => {
  const map = useMap();
  useEffect(() => {
    if (selectedZone) {
      map.flyTo([selectedZone.lat, selectedZone.lng], 13, {
        duration: 1.2
      });
    }
  }, [selectedZone, map]);
  return null;
};

// Helper for marker colors based on mode
const getSeverityColor = (temp: number): string => {
  if (temp >= 47.0) return '#d946ef'; // Magenta / extreme
  if (temp >= 45.0) return '#ef4444'; // Red / critical
  if (temp >= 42.0) return '#f97316'; // Orange / severe
  if (temp >= 38.0) return '#f59e0b'; // Amber / moderate
  return '#10b981';                   // Green / low
};

const getDangerColor = (dangerIndex: number): string => {
  if (dangerIndex >= 90) return '#d946ef'; // Magenta / extreme danger
  if (dangerIndex >= 80) return '#ef4444'; // Red / danger
  if (dangerIndex >= 65) return '#f97316'; // Orange / warning
  if (dangerIndex >= 45) return '#f59e0b'; // Amber / watch
  return '#10b981';                        // Green / safe
};

// Create custom Leaflet HTML DivIcon
const createCustomMarkerIcon = (zone: Zone, isSelected: boolean, mode: MapMode, tempUnit: 'C' | 'F') => {
  const isSeverity = mode === 'HEAT_SEVERITY';
  const mainVal = isSeverity 
    ? (tempUnit === 'F' ? `${((zone.temperature * 9) / 5 + 32).toFixed(0)}°` : `${zone.temperature.toFixed(1)}°C`)
    : `${zone.heatDangerIndex}`;
  
  const labelText = isSeverity ? mainVal : `INDEX ${mainVal}`;
  const color = isSeverity ? getSeverityColor(zone.temperature) : getDangerColor(zone.heatDangerIndex);
  
  const pulseClass = (isSeverity ? zone.temperature >= 45.0 : zone.heatDangerIndex >= 80)
    ? 'pulse-marker-critical'
    : 'pulse-marker-moderate';

  const selectedRing = isSelected ? 'ring-4 ring-white shadow-2xl scale-110' : '';

  const htmlStr = `
    <div style="position: relative; display: flex; align-items: center; justify-content: center;">
      <div className="${pulseClass}" style="
        width: ${isSelected ? '48px' : '40px'};
        height: ${isSelected ? '48px' : '40px'};
        border-radius: 9999px;
        background-color: ${color};
        opacity: 0.85;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-family: 'JetBrains Mono', monospace;
        font-weight: 800;
        font-size: ${isSeverity ? '12px' : '11px'};
        box-shadow: 0 0 15px ${color};
        border: 2px solid white;
        transition: all 0.3s ease;
        ${selectedRing}
      ">
        ${labelText}
      </div>
      <div style="
        position: absolute;
        bottom: -18px;
        white-space: nowrap;
        background: rgba(15, 23, 42, 0.9);
        color: #f8fafc;
        font-size: 10px;
        font-weight: 600;
        padding: 2px 6px;
        border-radius: 4px;
        border: 1px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 4px 6px -1px rgba(0,0,0,0.5);
      ">
        ${zone.code}
      </div>
    </div>
  `;

  return L.divIcon({
    html: htmlStr,
    className: 'custom-heat-marker',
    iconSize: [44, 44],
    iconAnchor: [22, 22]
  });
};

export const HeatMap: React.FC<HeatMapProps> = ({
  zones,
  selectedZoneId,
  onSelectZone,
  mapMode,
  onToggleMapMode,
  tempUnit
}) => {
  const selectedZone = zones.find(z => z.id === selectedZoneId) || zones[0];
  const centerLat = selectedZone ? selectedZone.lat : 33.45;
  const centerLng = selectedZone ? selectedZone.lng : -112.07;

  return (
    <div className="glass-panel relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl flex flex-col h-[560px]">
      
      {/* Map Control Overlay Header */}
      <div className="absolute top-4 left-4 right-4 z-[1000] flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        
        {/* Toggle Mode Switcher */}
        <div className="pointer-events-auto bg-slate-950/90 backdrop-blur-md border border-slate-700/80 p-1.5 rounded-xl shadow-2xl flex items-center gap-1">
          <button
            onClick={() => onToggleMapMode('HEAT_SEVERITY')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mapMode === 'HEAT_SEVERITY'
                ? 'bg-gradient-to-r from-rose-600 to-amber-600 text-white shadow-lg shadow-rose-950/60 border border-rose-400/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Flame className="w-3.5 h-3.5" />
            <span>HEAT SEVERITY (LST °C)</span>
          </button>

          <button
            onClick={() => onToggleMapMode('HEAT_DANGER')}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              mapMode === 'HEAT_DANGER'
                ? 'bg-gradient-to-r from-fuchsia-600 to-rose-600 text-white shadow-lg shadow-fuchsia-950/60 border border-fuchsia-400/40'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" />
            <span>HEAT DANGER INDEX (Composite)</span>
          </button>
        </div>

        {/* Selected Zone Quick Telemetry Tag */}
        {selectedZone && (
          <div className="pointer-events-auto bg-slate-950/90 backdrop-blur-md border border-slate-700/80 px-3 py-1.5 rounded-xl shadow-xl flex items-center gap-3 text-xs">
            <div className="flex items-center gap-1.5 text-cyan-400 font-mono-code font-bold">
              <Navigation className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '6s' }} />
              <span>ACTIVE: {selectedZone.name}</span>
            </div>
            <div className="h-3 w-px bg-slate-800" />
            <span className="text-slate-300 font-mono-code">
              {mapMode === 'HEAT_SEVERITY' ? `Temp: ${selectedZone.temperature}°C` : `Danger: ${selectedZone.heatDangerIndex}/100`}
            </span>
          </div>
        )}
      </div>

      {/* Actual Leaflet Map Container */}
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={12}
        scrollWheelZoom={true}
        className="w-full h-full z-0"
      >
        <MapRecenter selectedZone={selectedZone} />
        
        {/* High contrast dark tile layer */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a> Dark Matter'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Render Zone Polygons and Markers */}
        {zones.map((zone) => {
          const isSelected = zone.id === selectedZoneId;
          const polygonColor = mapMode === 'HEAT_SEVERITY' 
            ? getSeverityColor(zone.temperature) 
            : getDangerColor(zone.heatDangerIndex);

          return (
            <React.Fragment key={zone.id}>
              {/* Boundary Polygon */}
              <Polygon
                positions={zone.polygon}
                eventHandlers={{
                  click: () => onSelectZone(zone)
                }}
                pathOptions={{
                  color: polygonColor,
                  fillColor: polygonColor,
                  fillOpacity: isSelected ? 0.35 : 0.18,
                  weight: isSelected ? 3 : 1.5,
                  dashArray: isSelected ? undefined : '4, 4'
                }}
              />

              {/* Marker pin */}
              <Marker
                position={[zone.lat, zone.lng]}
                icon={createCustomMarkerIcon(zone, isSelected, mapMode, tempUnit)}
                eventHandlers={{
                  click: () => onSelectZone(zone)
                }}
              >
                <Popup>
                  <div className="p-1 min-w-[200px]">
                    <div className="flex items-center justify-between pb-1 border-b border-slate-700">
                      <span className="font-bold text-xs text-slate-100">{zone.name}</span>
                      <span className="text-[10px] font-mono-code bg-slate-800 text-rose-400 px-1.5 py-0.5 rounded">
                        {zone.code}
                      </span>
                    </div>

                    <div className="mt-2 space-y-1 text-xs">
                      <div className="flex justify-between text-slate-300">
                        <span>Surface Temp:</span>
                        <strong className="text-amber-400 font-mono-code">{zone.temperature}°C</strong>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Danger Index:</span>
                        <strong className="text-rose-400 font-mono-code">{zone.heatDangerIndex} / 100</strong>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>Elderly Pop:</span>
                        <strong className="text-cyan-300 font-mono-code">{zone.elderlyPercentage}%</strong>
                      </div>
                      <div className="flex justify-between text-slate-300">
                        <span>AC Deficit:</span>
                        <strong className="text-rose-300 font-mono-code">{(100 - zone.acAccess).toFixed(1)}%</strong>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectZone(zone)}
                      className="mt-3 w-full bg-rose-600 hover:bg-rose-500 text-white font-bold text-[11px] py-1 px-2 rounded-lg transition-colors"
                    >
                      Inspect Zone Diagnostics →
                    </button>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          );
        })}
      </MapContainer>

      {/* Floating Legend */}
      <div className="absolute bottom-4 right-4 z-[1000] bg-slate-950/90 backdrop-blur-md border border-slate-800 px-3 py-2 rounded-xl shadow-2xl text-[11px] flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5 text-slate-300 font-semibold border-b border-slate-800 pb-1">
          <Info className="w-3.5 h-3.5 text-cyan-400" />
          <span>MAP LEGEND ({mapMode === 'HEAT_SEVERITY' ? 'Surface Temp °C' : 'Danger Index'})</span>
        </div>

        {mapMode === 'HEAT_SEVERITY' ? (
          <div className="flex items-center gap-2 font-mono-code text-[10px]">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> &lt;38°C</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span> 38-42°C</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block"></span> 42-45°C</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span> 45-47°C</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500 inline-block"></span> &gt;47°C</span>
          </div>
        ) : (
          <div className="flex items-center gap-2 font-mono-code text-[10px]">
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span> 0-45 (Safe)</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block"></span> 45-65 (Watch)</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-orange-500 inline-block"></span> 65-80 (Warning)</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block"></span> 80-90 (Danger)</span>
            <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded-full bg-fuchsia-500 inline-block"></span> 90+ (Extreme)</span>
          </div>
        )}
      </div>

    </div>
  );
};

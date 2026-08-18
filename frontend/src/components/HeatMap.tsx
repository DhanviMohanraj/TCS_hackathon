import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Polygon, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { Zone, MapMode } from '../types/heatwave';

interface HeatMapProps {
  zones: Zone[];
  selectedZoneId: string;
  onSelectZone: (zone: Zone) => void;
  mapMode: MapMode;
  onToggleMapMode: (mode: MapMode) => void;
  tempUnit: 'C' | 'F';
}

const MapRecenter: React.FC<{ selectedZone: Zone | undefined }> = ({ selectedZone }) => {
  const map = useMap();
  useEffect(() => {
    if (selectedZone) {
      map.flyTo([selectedZone.lat, selectedZone.lng], 13, { duration: 1.0 });
    }
  }, [selectedZone, map]);
  return null;
};

// Color mapping strict rule:
// Critical: #C62828
// High: #E67E22
// Moderate: #D4A72C
// Low: #3A8F5C
const getSeverityColor = (temp: number): string => {
  if (temp >= 46.0) return '#C62828';
  if (temp >= 43.0) return '#E67E22';
  if (temp >= 38.0) return '#D4A72C';
  return '#3A8F5C';
};

const getDangerColor = (dangerIndex: number): string => {
  if (dangerIndex >= 90) return '#C62828';
  if (dangerIndex >= 75) return '#E67E22';
  if (dangerIndex >= 45) return '#D4A72C';
  return '#3A8F5C';
};

const createCustomMarkerIcon = (zone: Zone, isSelected: boolean, mode: MapMode, tempUnit: 'C' | 'F') => {
  const isSeverity = mode === 'HEAT_SEVERITY';
  const mainVal = isSeverity
    ? (tempUnit === 'F' ? `${((zone.temperature * 9) / 5 + 32).toFixed(0)}°` : `${zone.temperature.toFixed(1)}°C`)
    : `${zone.heatDangerIndex}`;

  const color = isSeverity ? getSeverityColor(zone.temperature) : getDangerColor(zone.heatDangerIndex);
  const borderStyle = isSelected ? 'border-2 border-[#17202A] ring-2 ring-[#1F5E8C]/40' : 'border border-white';

  const htmlStr = `
    <div style="position: relative; display: flex; align-items: center; justify-content: center;">
      <div style="
        width: ${isSelected ? '38px' : '32px'};
        height: ${isSelected ? '38px' : '32px'};
        border-radius: 6px;
        background-color: ${color};
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-family: 'Inter', sans-serif;
        font-weight: 600;
        font-size: ${isSeverity ? '11px' : '10px'};
        box-shadow: 0 2px 4px rgba(16, 24, 40, 0.15);
        transition: all 0.2s ease;
      " class="${borderStyle}">
        ${mainVal}
      </div>
      <div style="
        position: absolute;
        bottom: -16px;
        white-space: nowrap;
        background: #FFFFFF;
        color: #17202A;
        font-size: 9px;
        font-weight: 600;
        padding: 1px 4px;
        border-radius: 3px;
        border: 1px solid #E4E7EC;
        box-shadow: 0 1px 2px rgba(16,24,40,0.08);
      ">
        ${zone.code}
      </div>
    </div>
  `;

  return L.divIcon({
    html: htmlStr,
    className: 'custom-civic-marker',
    iconSize: [38, 38],
    iconAnchor: [19, 19]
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
    <div className="civic-card relative overflow-hidden flex flex-col h-[580px]">
      
      {/* Map Control Header Bar */}
      <div className="absolute top-3 left-3 right-3 z-[1000] flex flex-wrap items-center justify-between gap-2 pointer-events-none">
        
        {/* Dual Mode Toggle */}
        <div className="pointer-events-auto bg-white border border-[#E4E7EC] p-1 rounded-md shadow-subtle flex items-center gap-1 text-xs font-medium">
          <button
            onClick={() => onToggleMapMode('HEAT_SEVERITY')}
            className={`px-3 py-1 rounded transition-colors ${
              mapMode === 'HEAT_SEVERITY'
                ? 'bg-[#1F5E8C] text-white font-medium'
                : 'text-[#667085] hover:text-[#17202A] hover:bg-[#F7F8FA]'
            }`}
          >
            HEAT SEVERITY (°C)
          </button>

          <button
            onClick={() => onToggleMapMode('HEAT_DANGER')}
            className={`px-3 py-1 rounded transition-colors ${
              mapMode === 'HEAT_DANGER'
                ? 'bg-[#1F5E8C] text-white font-medium'
                : 'text-[#667085] hover:text-[#17202A] hover:bg-[#F7F8FA]'
            }`}
          >
            HEAT DANGER INDEX
          </button>
        </div>

        {/* Selected Zone Telemetry Pill */}
        {selectedZone && (
          <div className="pointer-events-auto bg-white border border-[#E4E7EC] px-3 py-1 rounded-md shadow-subtle text-xs text-[#17202A] font-medium flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#1F5E8C]" />
            <span>Active Zone: {selectedZone.name} ({selectedZone.code})</span>
          </div>
        )}
      </div>

      {/* Leaflet Light Map */}
      <MapContainer
        center={[centerLat, centerLng]}
        zoom={12}
        scrollWheelZoom={true}
        className="w-full h-full z-0"
      >
        <MapRecenter selectedZone={selectedZone} />

        {/* Carto Positron Light Tiles */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a> Light'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
        />

        {zones.map((zone) => {
          const isSelected = zone.id === selectedZoneId;
          const polygonColor = mapMode === 'HEAT_SEVERITY'
            ? getSeverityColor(zone.temperature)
            : getDangerColor(zone.heatDangerIndex);

          return (
            <React.Fragment key={zone.id}>
              <Polygon
                positions={zone.polygon}
                eventHandlers={{
                  click: () => onSelectZone(zone)
                }}
                pathOptions={{
                  color: polygonColor,
                  fillColor: polygonColor,
                  fillOpacity: isSelected ? 0.25 : 0.12,
                  weight: isSelected ? 2.5 : 1,
                  dashArray: isSelected ? undefined : '3, 3'
                }}
              />

              <Marker
                position={[zone.lat, zone.lng]}
                icon={createCustomMarkerIcon(zone, isSelected, mapMode, tempUnit)}
                eventHandlers={{
                  click: () => onSelectZone(zone)
                }}
              >
                <Popup>
                  <div className="p-1 min-w-[190px] text-xs">
                    <div className="flex items-center justify-between pb-1 border-b border-[#E4E7EC] font-semibold text-[#17202A]">
                      <span>{zone.name}</span>
                      <span className="font-mono text-[10px] text-[#667085] bg-[#F7F8FA] px-1 py-0.5 rounded border border-[#E4E7EC]">
                        {zone.code}
                      </span>
                    </div>

                    <div className="mt-2 space-y-1 text-[#667085]">
                      <div className="flex justify-between">
                        <span>Surface Temp:</span>
                        <strong className="text-[#C62828] font-mono">{zone.temperature}°C</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Danger Index:</span>
                        <strong className="text-[#17202A] font-mono">{zone.heatDangerIndex} / 100</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>Elderly Pop:</span>
                        <strong className="text-[#17202A] font-mono">{zone.elderlyPercentage}%</strong>
                      </div>
                    </div>

                    <button
                      onClick={() => onSelectZone(zone)}
                      className="mt-2.5 w-full bg-[#1F5E8C] hover:bg-[#16476B] text-white font-medium text-[11px] py-1 px-2 rounded transition-colors"
                    >
                      Inspect Diagnostics →
                    </button>
                  </div>
                </Popup>
              </Marker>
            </React.Fragment>
          );
        })}
      </MapContainer>

      {/* Legend Footer */}
      <div className="absolute bottom-3 right-3 z-[1000] bg-white border border-[#E4E7EC] px-3 py-1.5 rounded-md shadow-subtle text-[11px] text-[#667085] flex items-center gap-3">
        <span className="font-medium text-[#17202A]">Risk Legend:</span>
        <div className="flex items-center gap-2 font-mono text-[10px]">
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-[#C62828]" /> Critical</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-[#E67E22]" /> High</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-[#D4A72C]" /> Moderate</span>
          <span className="flex items-center gap-1"><span className="w-2.5 h-2.5 rounded bg-[#3A8F5C]" /> Low</span>
        </div>
      </div>

    </div>
  );
};

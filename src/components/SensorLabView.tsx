import React, { useState, useEffect } from 'react';
import { SAMPLE_SENSORS } from '../data/deviceData';
import { SensorItem } from '../types';
import { Activity, Compass, Sun, Eye, Gauge, Move3d } from 'lucide-react';

export const SensorLabView: React.FC = () => {
  const [sensors, setSensors] = useState<SensorItem[]>(SAMPLE_SENSORS);
  const [tilt, setTilt] = useState<{ x: number; y: number }>({ x: 0, y: 0 });

  // Listen to mouse movement or device orientation for real-time sensor simulation
  useEffect(() => {
    const handleDeviceOrientation = (event: DeviceOrientationEvent) => {
      if (event.gamma !== null && event.beta !== null) {
        setTilt({
          x: Math.min(30, Math.max(-30, event.gamma)),
          y: Math.min(30, Math.max(-30, event.beta)),
        });
      }
    };

    window.addEventListener('deviceorientation', handleDeviceOrientation);

    // Subtle continuous jitter for live sensor stream effect
    const interval = setInterval(() => {
      setSensors((prev) =>
        prev.map((s) => {
          if (s.id === 'accel') {
            return {
              ...s,
              values: [
                Math.round((0.1 + Math.sin(Date.now() / 1200) * 0.4) * 100) / 100,
                Math.round((9.78 + Math.cos(Date.now() / 1500) * 0.05) * 100) / 100,
                Math.round((0.45 + Math.sin(Date.now() / 1800) * 0.1) * 100) / 100,
              ],
            };
          }
          if (s.id === 'gyro') {
            return {
              ...s,
              values: [
                Math.round(Math.sin(Date.now() / 1000) * 0.005 * 1000) / 1000,
                Math.round(Math.cos(Date.now() / 1100) * 0.004 * 1000) / 1000,
                Math.round(Math.sin(Date.now() / 1300) * 0.002 * 1000) / 1000,
              ],
            };
          }
          if (s.id === 'light') {
            return {
              ...s,
              values: [Math.round(330 + Math.sin(Date.now() / 2500) * 20)],
            };
          }
          return s;
        })
      );
    }, 300);

    return () => {
      window.removeEventListener('deviceorientation', handleDeviceOrientation);
      clearInterval(interval);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const x = ((e.clientX - centerX) / (rect.width / 2)) * 25;
    const y = ((e.clientY - centerY) / (rect.height / 2)) * 25;
    setTilt({ x, y });
  };

  const getSensorIcon = (id: string) => {
    switch (id) {
      case 'accel':
      case 'gyro':
        return <Move3d className="w-4 h-4 text-emerald-400" />;
      case 'mag':
        return <Compass className="w-4 h-4 text-emerald-400" />;
      case 'light':
        return <Sun className="w-4 h-4 text-emerald-400" />;
      case 'proximity':
        return <Eye className="w-4 h-4 text-emerald-400" />;
      case 'baro':
        return <Gauge className="w-4 h-4 text-emerald-400" />;
      default:
        return <Activity className="w-4 h-4 text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Title Banner */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <Activity className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Module 04 · Sensor Lab</h2>
            <p className="text-xs text-slate-300">
              Surveillance continue en temps réel via l'API SensorManager d'Android
            </p>
          </div>
        </div>
      </div>

      {/* Interactive 3D Orientation Bubble */}
      <div
        onMouseMove={handleMouseMove}
        className="glass-panel-subtle rounded-2xl p-6 flex flex-col items-center justify-center cursor-crosshair border border-emerald-500/30 relative overflow-hidden"
      >
        <div className="flex items-center justify-between w-full mb-4">
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
            <Move3d className="w-4 h-4" />
            Visualiseur Interactif d'Inclinaison Gyro / Accel
          </span>
          <span className="text-xs font-mono text-slate-400">
            Survolez avec la souris ou inclinez le terminal
          </span>
        </div>

        {/* Level Bubble Canvas */}
        <div className="w-48 h-48 rounded-full border-2 border-emerald-500/30 bg-black/60 relative flex items-center justify-center shadow-[inset_0_0_20px_rgba(16,185,129,0.15)]">
          {/* Crosshairs */}
          <div className="absolute w-full h-[1px] bg-emerald-500/20" />
          <div className="absolute h-full w-[1px] bg-emerald-500/20" />
          <div className="w-16 h-16 rounded-full border border-dashed border-emerald-500/40" />

          {/* Interactive Tilt Dot */}
          <div
            className="w-8 h-8 rounded-full bg-emerald-400 shadow-[0_0_15px_#10b981] transition-transform duration-75 flex items-center justify-center text-[9px] font-bold text-black font-mono"
            style={{
              transform: `translate(${tilt.x * 2.2}px, ${tilt.y * 2.2}px)`,
            }}
          >
            ●
          </div>
        </div>

        <div className="flex gap-6 mt-4 text-xs font-mono text-slate-300">
          <span>
            Tilt X : <span className="text-emerald-400 font-bold">{tilt.x.toFixed(1)}°</span>
          </span>
          <span>
            Tilt Y : <span className="text-emerald-400 font-bold">{tilt.y.toFixed(1)}°</span>
          </span>
        </div>
      </div>

      {/* Detected Sensors List */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-white tracking-wide">
            Capteurs Matériels Détectés ({sensors.length})
          </h3>
          <span className="text-xs font-mono text-emerald-400">
            SENSOR_DELAY_UI (60Hz)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {sensors.map((sensor) => (
            <div
              key={sensor.id}
              className="glass-panel-subtle rounded-xl p-4 space-y-3 hover:border-emerald-500/40 transition-colors"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                    {getSensorIcon(sensor.id)}
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-white">{sensor.name}</h4>
                    <p className="text-[11px] text-slate-400">{sensor.vendor}</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/20">
                  {sensor.type.split(' ')[0]}
                </span>
              </div>

              {/* Live Values Matrix */}
              <div className="bg-black/40 rounded-lg p-2.5 flex items-center justify-between">
                <div className="flex items-center gap-2 font-mono text-xs text-emerald-300 font-semibold">
                  {sensor.values.map((v, idx) => (
                    <span key={idx} className="bg-emerald-950/40 px-1.5 py-0.5 rounded">
                      {sensor.values.length > 1 ? ['X: ', 'Y: ', 'Z: '][idx] : ''}
                      {v > 0 && sensor.values.length > 1 ? '+' : ''}
                      {v} {sensor.unit}
                    </span>
                  ))}
                </div>
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-mono">
                  En Direct
                </span>
              </div>

              <div className="flex justify-between text-[11px] text-slate-400 border-t border-white/5 pt-2">
                <span>Plage max : {sensor.maxRange}</span>
                <span>Alimentation : {sensor.powerMa}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

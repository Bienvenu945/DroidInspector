import React from 'react';
import { DeviceData } from '../types';
import { MetricCircularGauge } from './MetricCircularGauge';
import { BatteryCharging, Zap, Thermometer, ShieldCheck, Clock } from 'lucide-react';

interface BatteryViewProps {
  device: DeviceData;
}

export const BatteryView: React.FC<BatteryViewProps> = ({ device }) => {
  return (
    <div className="space-y-6">
      {/* Title Banner */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <BatteryCharging className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Module 03 · Battery Monitor</h2>
            <p className="text-xs text-slate-300">
              Surveillance continue de l'accumulateur via BatteryManager d'Android
            </p>
          </div>
        </div>
      </div>

      {/* Main Big Animated Gauge */}
      <div className="glass-panel-subtle rounded-2xl p-8 flex flex-col items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-radial from-emerald-500/10 via-transparent to-transparent pointer-events-none" />

        <MetricCircularGauge
          value={device.batteryLevel}
          label="Charge"
          size={160}
          strokeWidth={12}
          unit="%"
        />

        <div className="mt-6 text-center space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-medium">
            <Zap className="w-3.5 h-3.5" />
            <span>{device.batteryIsCharging ? 'En recharge active' : 'Décharge nominale'}</span>
          </div>
          <p className="text-xs text-slate-400">
            Autonomie estimée : <span className="font-mono text-white">~14 heures 20 minutes</span>
          </p>
        </div>
      </div>

      {/* Detailed Battery Metrics */}
      <div className="glass-panel-subtle rounded-xl p-5 space-y-4">
        <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
          <h3 className="text-sm font-semibold text-white">Paramètres Électro-Chimiques</h3>
          <span className="text-xs font-mono text-emerald-400">ACTION_BATTERY_CHANGED</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="flex justify-between py-2.5 border-b border-white/5">
            <span className="text-slate-400">Santé de la Batterie</span>
            <span className="font-mono text-emerald-400 font-semibold">{device.batteryHealth}</span>
          </div>
          <div className="flex justify-between py-2.5 border-b border-white/5">
            <span className="text-slate-400">Technologie Cellule</span>
            <span className="font-mono text-white font-medium">{device.batteryTech}</span>
          </div>
          <div className="flex justify-between py-2.5 border-b border-white/5">
            <span className="text-slate-400">Température de Cellule</span>
            <span className="font-mono text-emerald-300 font-medium">{device.batteryTempC} °C</span>
          </div>
          <div className="flex justify-between py-2.5 border-b border-white/5">
            <span className="text-slate-400">Tension Électrique</span>
            <span className="font-mono text-white font-medium">
              {(device.batteryVoltageMv / 1000).toFixed(2)} V ({device.batteryVoltageMv} mV)
            </span>
          </div>
          <div className="flex justify-between py-2.5 border-b border-white/5">
            <span className="text-slate-400">Source d'Alimentation</span>
            <span className="font-mono text-white font-medium">{device.batterySource}</span>
          </div>
          <div className="flex justify-between py-2.5 border-b border-white/5">
            <span className="text-slate-400">Capacité Nominale Déclarée</span>
            <span className="font-mono text-white font-medium">{device.batteryCapacityMah} mAh</span>
          </div>
        </div>
      </div>
    </div>
  );
};

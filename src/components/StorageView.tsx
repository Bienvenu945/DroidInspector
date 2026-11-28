import React, { useState } from 'react';
import { DeviceData } from '../types';
import { MetricCircularGauge } from './MetricCircularGauge';
import {
  HardDrive,
  Folder,
  File,
  FileText,
  Image,
  Music,
  Video,
  ChevronRight,
  Database,
} from 'lucide-react';

interface StorageViewProps {
  device: DeviceData;
}

interface MockFile {
  name: string;
  size: string;
  type: 'folder' | 'image' | 'video' | 'audio' | 'doc';
  date: string;
}

export const StorageView: React.FC<StorageViewProps> = ({ device }) => {
  const [currentFolder, setCurrentFolder] = useState<string>('Stockage Interne');
  const [folderHistory, setFolderHistory] = useState<string[]>(['Stockage Interne']);

  const freeGb = Math.round((device.storageTotalGb - device.storageUsedGb) * 10) / 10;
  const usedPercent = (device.storageUsedGb / device.storageTotalGb) * 100;

  const categories = [
    { name: 'Applications & Données', size: 68.4, color: 'bg-emerald-500', pct: 26.7 },
    { name: 'Photos & Images', size: 42.1, color: 'bg-teal-400', pct: 16.4 },
    { name: 'Vidéos & Médias', size: 28.5, color: 'bg-cyan-500', pct: 11.1 },
    { name: 'Système Android 15', size: 19.8, color: 'bg-emerald-700', pct: 7.7 },
    { name: 'Documents & Téléchargements', size: 12.2, color: 'bg-emerald-300', pct: 4.8 },
    { name: 'Fichiers Cache & Divers', size: 7.5, color: 'bg-emerald-900', pct: 2.9 },
  ];

  const filesMap: Record<string, MockFile[]> = {
    'Stockage Interne': [
      { name: 'DCIM', size: '38.4 Go', type: 'folder', date: '2026-11-10' },
      { name: 'Download', size: '12.2 Go', type: 'folder', date: '2026-11-12' },
      { name: 'Pictures', size: '4.8 Go', type: 'folder', date: '2026-11-09' },
      { name: 'Music', size: '6.2 Go', type: 'folder', date: '2026-10-24' },
      { name: 'Android', size: '18.4 Go', type: 'folder', date: '2026-11-12' },
      { name: 'Documents', size: '1.4 Go', type: 'folder', date: '2026-11-01' },
      { name: 'diagnostic_summary.pdf', size: '2.4 Mo', type: 'doc', date: '2026-11-12' },
    ],
    DCIM: [
      { name: 'Camera', size: '34.2 Go', type: 'folder', date: '2026-11-12' },
      { name: 'Screenshots', size: '4.2 Go', type: 'folder', date: '2026-11-11' },
      { name: 'IMG_20261112_0109.jpg', size: '4.8 Mo', type: 'image', date: '2026-11-12' },
    ],
    Download: [
      { name: 'droid_inspector_x_release.apk', size: '18.4 Mo', type: 'doc', date: '2026-11-12' },
      { name: 'specifications_android15.pdf', size: '6.1 Mo', type: 'doc', date: '2026-11-08' },
      { name: 'sensor_benchmarks.csv', size: '840 Ko', type: 'doc', date: '2026-11-04' },
    ],
  };

  const currentFiles = filesMap[currentFolder] || filesMap['Stockage Interne'];

  const handleOpenFolder = (folderName: string) => {
    if (filesMap[folderName]) {
      setCurrentFolder(folderName);
      setFolderHistory([...folderHistory, folderName]);
    }
  };

  const handleBreadcrumbClick = (index: number) => {
    const newHistory = folderHistory.slice(0, index + 1);
    setFolderHistory(newHistory);
    setCurrentFolder(newHistory[newHistory.length - 1]);
  };

  const getFileIcon = (type: MockFile['type']) => {
    switch (type) {
      case 'folder':
        return <Folder className="w-4 h-4 text-emerald-400" />;
      case 'image':
        return <Image className="w-4 h-4 text-teal-400" />;
      case 'video':
        return <Video className="w-4 h-4 text-cyan-400" />;
      case 'audio':
        return <Music className="w-4 h-4 text-emerald-300" />;
      case 'doc':
        return <FileText className="w-4 h-4 text-slate-300" />;
      default:
        return <File className="w-4 h-4 text-slate-400" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Title Banner */}
      <div className="glass-panel rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
            <HardDrive className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-white">Module 06 · Storage Analyzer</h2>
            <p className="text-xs text-slate-300">
              Exploration du système de fichiers, partitions StatFs et Storage Access Framework (SAF)
            </p>
          </div>
        </div>
      </div>

      {/* Main Storage Gauge Strip */}
      <div className="glass-panel-subtle rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-6">
          <MetricCircularGauge
            value={usedPercent}
            label="Occupé"
            size={130}
            strokeWidth={10}
            unit="%"
          />
          <div>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">
              StatFs.getAvailableBytes()
            </span>
            <h3 className="text-2xl font-bold text-white">
              {device.storageUsedGb} Go{' '}
              <span className="text-xs text-slate-400 font-normal">/ {device.storageTotalGb} Go</span>
            </h3>
            <p className="text-xs text-emerald-400 font-semibold mt-1">
              {freeGb} Go d'espace libre disponible
            </p>
          </div>
        </div>

        {/* Partition Details */}
        <div className="w-full md:w-auto bg-black/40 rounded-xl p-4 border border-white/5 space-y-2 text-xs">
          <div className="flex justify-between gap-6 py-1 border-b border-white/5">
            <span className="text-slate-400">Partition Données</span>
            <span className="font-mono text-white">/data (ext4 / f2fs)</span>
          </div>
          <div className="flex justify-between gap-6 py-1 border-b border-white/5">
            <span className="text-slate-400">Taille de Bloc StatFs</span>
            <span className="font-mono text-white">4096 octets</span>
          </div>
          <div className="flex justify-between gap-6 py-1">
            <span className="text-slate-400">Chiffrement</span>
            <span className="font-mono text-emerald-400">Matériel (FBE AES-256)</span>
          </div>
        </div>
      </div>

      {/* Categories Breakdown */}
      <div className="glass-panel-subtle rounded-xl p-5 space-y-4">
        <h3 className="text-sm font-semibold text-white">Répartition par Catégorie</h3>

        {/* Multi-segment progress bar */}
        <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden flex gap-0.5">
          {categories.map((c) => (
            <div
              key={c.name}
              className={`${c.color} h-full`}
              style={{ width: `${c.pct}%` }}
              title={`${c.name}: ${c.size} Go (${c.pct}%)`}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {categories.map((c) => (
            <div key={c.name} className="bg-black/30 border border-white/5 p-3 rounded-lg flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className={`w-3 h-3 rounded-sm ${c.color}`} />
                <span className="text-xs text-slate-300 truncate max-w-[150px]">{c.name}</span>
              </div>
              <span className="text-xs font-mono font-semibold text-white">{c.size} Go</span>
            </div>
          ))}
        </div>
      </div>

      {/* Directory & File Explorer (SAF) */}
      <div className="glass-panel-subtle rounded-xl p-5 space-y-3">
        <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
          <div className="flex items-center gap-2">
            <Folder className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm font-semibold text-white">Explorateur de Répertoires (SAF)</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">
            {currentFiles.length} éléments
          </span>
        </div>

        {/* Breadcrumb Navigation */}
        <div className="flex items-center gap-1.5 text-xs font-mono overflow-x-auto py-1">
          {folderHistory.map((folder, index) => (
            <React.Fragment key={folder}>
              {index > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0" />}
              <button
                onClick={() => handleBreadcrumbClick(index)}
                className={`hover:text-emerald-400 transition-colors whitespace-nowrap ${
                  index === folderHistory.length - 1
                    ? 'text-emerald-400 font-bold'
                    : 'text-slate-400'
                }`}
              >
                {folder}
              </button>
            </React.Fragment>
          ))}
        </div>

        {/* Files Listing */}
        <div className="space-y-1.5 pt-1">
          {currentFiles.map((file) => (
            <div
              key={file.name}
              onClick={() => file.type === 'folder' && handleOpenFolder(file.name)}
              className={`p-2.5 rounded-lg border border-white/5 bg-black/20 flex items-center justify-between text-xs transition-colors ${
                file.type === 'folder'
                  ? 'cursor-pointer hover:bg-emerald-950/30 hover:border-emerald-500/30'
                  : ''
              }`}
            >
              <div className="flex items-center gap-3">
                {getFileIcon(file.type)}
                <span className="font-medium text-white">{file.name}</span>
              </div>
              <div className="flex items-center gap-4 text-slate-400 font-mono text-[11px]">
                <span>{file.date}</span>
                <span className="text-white font-semibold w-16 text-right">{file.size}</span>
                {file.type === 'folder' && <ChevronRight className="w-3.5 h-3.5 text-emerald-400" />}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

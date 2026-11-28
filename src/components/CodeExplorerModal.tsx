import React, { useState } from 'react';
import { ANDROID_PROJECT_FILES, ProjectFileEntry } from '../data/androidProjectFiles';
import {
  X,
  Copy,
  Check,
  Download,
  FileCode,
  FolderTree,
} from 'lucide-react';

interface CodeExplorerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CodeExplorerModal: React.FC<CodeExplorerModalProps> = ({ isOpen, onClose }) => {
  const [selectedFile, setSelectedFile] = useState<ProjectFileEntry>(ANDROID_PROJECT_FILES[0]);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'gradle' | 'kotlin' | 'ci'>('all');
  const [isZipping, setIsZipping] = useState(false);

  if (!isOpen) return null;

  const filteredFiles = ANDROID_PROJECT_FILES.filter((f) => {
    if (activeTab === 'gradle') return f.category === 'gradle';
    if (activeTab === 'kotlin') return f.category === 'kotlin' || f.category === 'theme';
    if (activeTab === 'ci') return f.category === 'ci';
    return true;
  });

  const handleCopy = () => {
    navigator.clipboard.writeText(selectedFile.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadZip = async () => {
    setIsZipping(true);
    try {
      const link = document.createElement('a');
      link.href = '/DroidInspectorX-Complete.zip';
      link.download = 'DroidInspectorX-Complete.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (err) {
      console.error('Failed to download ZIP', err);
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md">
      <div className="glass-panel w-full max-w-6xl h-[90vh] rounded-2xl flex flex-col overflow-hidden border border-emerald-500/30 shadow-2xl">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-emerald-500/20 flex items-center justify-between gap-4 bg-black/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
              <FolderTree className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <span>Explorateur de Code Android Natif</span>
                <span className="text-xs text-emerald-400 font-mono font-normal">
                  Complet · Phases 1 à 9
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Archive complète prête pour Android Studio et compilation GitHub Actions
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handleDownloadZip}
              disabled={isZipping}
              className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-black text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 shadow-[0_0_15px_rgba(16,185,129,0.25)] disabled:opacity-50 whitespace-nowrap"
            >
              <Download className="w-4 h-4" />
              <span>{isZipping ? 'Création du ZIP...' : 'Télécharger Projet ZIP'}</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Categories Bar */}
        <div className="px-4 py-2 border-b border-white/5 bg-black/20 flex items-center gap-1.5 text-xs shrink-0 overflow-x-auto">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3 py-1 rounded-md transition-colors ${
              activeTab === 'all'
                ? 'bg-emerald-500 text-black font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Tous les Fichiers ({ANDROID_PROJECT_FILES.length})
          </button>
          <button
            onClick={() => setActiveTab('gradle')}
            className={`px-3 py-1 rounded-md transition-colors ${
              activeTab === 'gradle'
                ? 'bg-emerald-500 text-black font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Gradle & Dépendances
          </button>
          <button
            onClick={() => setActiveTab('kotlin')}
            className={`px-3 py-1 rounded-md transition-colors ${
              activeTab === 'kotlin'
                ? 'bg-emerald-500 text-black font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Kotlin & Compose
          </button>
          <button
            onClick={() => setActiveTab('ci')}
            className={`px-3 py-1 rounded-md transition-colors ${
              activeTab === 'ci'
                ? 'bg-emerald-500 text-black font-semibold'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            GitHub Actions CI
          </button>
        </div>

        {/* Split Body: File List + Code Viewer */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-12 min-h-0 overflow-hidden">
          {/* File List */}
          <div className="md:col-span-4 border-r border-white/5 overflow-y-auto p-3 space-y-1.5 bg-black/30">
            {filteredFiles.map((file) => {
              const isSelected = selectedFile.path === file.path;
              return (
                <div
                  key={file.path}
                  onClick={() => setSelectedFile(file)}
                  className={`p-2.5 rounded-lg text-xs cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-emerald-500/20 border border-emerald-500/40 text-emerald-300'
                      : 'hover:bg-white/5 text-slate-300'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <FileCode className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-emerald-400' : 'text-slate-500'}`} />
                    <span className="font-mono truncate">{file.path}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-1">
                    {file.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Code Viewer */}
          <div className="md:col-span-8 flex flex-col min-h-0 bg-black/60">
            {/* Viewer Header */}
            <div className="p-3 border-b border-white/5 flex items-center justify-between bg-black/40 shrink-0">
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-emerald-400 font-semibold">
                  {selectedFile.path}
                </span>
                <span className="text-[10px] text-slate-400 font-mono uppercase bg-white/5 px-2 py-0.5 rounded">
                  {selectedFile.language}
                </span>
              </div>

              <button
                onClick={handleCopy}
                className="px-2.5 py-1 text-xs bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white rounded flex items-center gap-1.5 transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copié !' : 'Copier'}</span>
              </button>
            </div>

            {/* Code Content */}
            <div className="flex-1 overflow-auto p-4 font-mono text-xs text-slate-200 selection:bg-emerald-500/30">
              <pre className="whitespace-pre">{selectedFile.content}</pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

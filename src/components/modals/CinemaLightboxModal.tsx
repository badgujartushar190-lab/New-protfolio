import React, { useState, useEffect } from 'react';
import { X, Play, ArrowRight, ExternalLink, Sliders, Film, Sparkles, CheckCircle, RefreshCw, Maximize2, Info } from 'lucide-react';
import { Project } from '../../types';
import { extractGoogleDriveId, getGoogleDriveEmbedUrl } from '../../utils/googleDrive';
import { LiquidBadge } from '../ui/LiquidBadge';
import { LiquidButton } from '../ui/LiquidButton';

interface CinemaLightboxModalProps {
  project: Project | null;
  onClose: () => void;
  onRequestSimilarEdit: (projectTitle: string) => void;
}

export const CinemaLightboxModal: React.FC<CinemaLightboxModalProps> = ({
  project,
  onClose,
  onRequestSimilarEdit
}) => {
  const [selectedCutIndex, setSelectedCutIndex] = useState(0);
  const [isLoadingVideo, setIsLoadingVideo] = useState(true);

  useEffect(() => {
    setSelectedCutIndex(0);
    setIsLoadingVideo(true);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'auto';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  // Determine active video stream / fileId from videoUrl, fileIds, or fileId
  const allFileIds = project.fileIds && project.fileIds.length > 0
    ? project.fileIds
    : project.videoUrl && extractGoogleDriveId(project.videoUrl)
      ? [extractGoogleDriveId(project.videoUrl)!]
      : project.fileId ? [project.fileId] : [];

  const activeFileId = allFileIds[selectedCutIndex] || allFileIds[0] || (project.videoUrl ? extractGoogleDriveId(project.videoUrl) : null);
  const videoEmbedUrl = activeFileId 
    ? getGoogleDriveEmbedUrl(activeFileId) 
    : project.videoUrl || null;

  const rawDriveViewUrl = activeFileId ? `https://drive.google.com/file/d/${activeFileId}/view?usp=sharing` : null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-obsidian/70 backdrop-blur-xl transition-opacity cursor-pointer"
        onClick={onClose}
      />

      {/* Main Liquid Glass Cinema Container */}
      <div className="relative w-full max-w-5xl liquid-glass-dark rounded-3xl overflow-hidden shadow-[0_25px_70px_rgba(0,0,0,0.6)] border border-white/20 z-10 my-auto max-h-[95vh] flex flex-col">
        
        {/* Cinema Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/40 backdrop-blur-md flex-shrink-0">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-royalViolet animate-pulse" />
            <div>
              <p className="text-[10px] font-mono font-bold tracking-widest uppercase text-white/50">
                CINEMA MASTER PLAYBACK
              </p>
              <h3 className="text-lg sm:text-xl font-black text-white tracking-wide truncate max-w-md sm:max-w-xl">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {project.fps && (
              <span className="hidden sm:inline-flex px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-white/10 text-white/90">
                {project.fps}
              </span>
            )}
            {rawDriveViewUrl && (
              <a
                href={rawDriveViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="Open in Google Drive"
              >
                <span>Google Drive</span>
                <ExternalLink size={12} />
              </a>
            )}
            <button
              onClick={onClose}
              className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close Cinema Player"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Player Frame Container */}
        <div className="relative w-full bg-black aspect-video flex-shrink-0 flex items-center justify-center overflow-hidden">
          {videoEmbedUrl ? (
            <>
              {isLoadingVideo && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-obsidian text-white/70 z-10 gap-3">
                  <RefreshCw className="w-8 h-8 animate-spin text-royalViolet" />
                  <p className="text-xs font-mono tracking-wider">Connecting Google Drive Stream...</p>
                </div>
              )}
              <iframe
                src={videoEmbedUrl}
                title={`${project.title} Video Stream`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                onLoad={() => setIsLoadingVideo(false)}
              />
            </>
          ) : (
            <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <img 
                src={project.thumbnail} 
                alt={project.title}
                className="absolute inset-0 w-full h-full object-cover opacity-40 blur-sm" 
              />
              <div className="relative z-10 max-w-md space-y-3">
                <Film className="w-12 h-12 text-royalViolet mx-auto opacity-80" />
                <h4 className="text-xl font-bold text-white">{project.title}</h4>
                <p className="text-xs text-white/70">{project.description}</p>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-xs font-bold text-royalViolet bg-white px-4 py-2 rounded-full mt-2"
                  >
                    <span>View Live Deployment</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Multi-cut Switcher Bar (if project has multiple cuts) */}
        {allFileIds.length > 1 && (
          <div className="px-6 py-2.5 bg-white/5 border-b border-white/10 flex items-center justify-between flex-shrink-0 overflow-x-auto">
            <span className="text-[11px] font-mono text-white/60 font-semibold uppercase tracking-wider mr-3 flex-shrink-0">
              Multiple Versions / Cuts:
            </span>
            <div className="flex items-center gap-2">
              {allFileIds.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setIsLoadingVideo(true);
                    setSelectedCutIndex(idx);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-mono font-bold transition-all cursor-pointer ${
                    selectedCutIndex === idx
                      ? 'bg-royalViolet text-white shadow-glow-violet'
                      : 'bg-white/10 text-white/70 hover:bg-white/20'
                  }`}
                >
                  Version Cut 0{idx + 1}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Project Metadata & Actions Pane */}
        <div className="p-6 overflow-y-auto space-y-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <LiquidBadge size="xs" variant="violet">
                  {project.category}
                </LiquidBadge>
                {project.resolution && (
                  <LiquidBadge size="xs" variant="dark">
                    {project.resolution}
                  </LiquidBadge>
                )}
                {project.duration && (
                  <span className="text-xs font-mono text-white/60">
                    Duration: {project.duration}
                  </span>
                )}
                {project.client && (
                  <span className="text-xs font-medium text-white/60">
                    Client: <strong className="text-white">{project.client}</strong>
                  </span>
                )}
              </div>
              <p className="text-sm text-white/80 leading-relaxed max-w-2xl">
                {project.description}
              </p>
            </div>

            {/* Request Similar Edit CTA */}
            <div className="flex-shrink-0 w-full md:w-auto">
              <LiquidButton
                variant="violet"
                size="md"
                onClick={() => {
                  onRequestSimilarEdit(project.title);
                  onClose();
                }}
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
                className="w-full md:w-auto"
              >
                Request Similar Edit
              </LiquidButton>
            </div>
          </div>

          {/* Drive Playback Notice */}
          <div className="p-3 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center gap-2.5 text-xs text-white/70">
            <Info size={16} className="text-royalViolet flex-shrink-0" />
            <span>
              Direct embedded streaming powered by Google Drive. Ensure your Drive link sharing is set to <strong className="text-white">"Anyone with the link can view"</strong> for public playback.
            </span>
          </div>

          {/* Tools & Workflow Tags */}
          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-white/50 font-mono">Tools:</span>
              {project.tools && project.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-2.5 py-1 rounded-lg bg-white/10 text-white text-xs font-semibold"
                >
                  {tool}
                </span>
              ))}
            </div>

            {project.tags && (
              <div className="flex flex-wrap items-center gap-1.5">
                {project.tags.map((t) => (
                  <span key={t} className="text-white/40 text-[11px]">
                    #{t}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

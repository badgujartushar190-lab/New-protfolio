import React, { useState, useEffect, useRef } from 'react';
import { 
  X, Play, Pause, Volume2, VolumeX, Maximize2, Minimize2, 
  ArrowRight, ExternalLink, RefreshCw, Film, Sparkles, CheckCircle, 
  Info, RotateCcw, MonitorPlay, Smartphone 
} from 'lucide-react';
import { Project } from '../../types';
import { extractGoogleDriveId, getGoogleDriveEmbedUrl } from '../../utils/googleDrive';
import { LiquidBadge } from '../ui/LiquidBadge';
import { LiquidButton } from '../ui/LiquidButton';

interface CinemaLightboxModalProps {
  project: Project | null;
  onClose: () => void;
  onRequestSimilarEdit?: (projectTitle: string) => void;
}

export const CinemaLightboxModal: React.FC<CinemaLightboxModalProps> = ({
  project,
  onClose,
  onRequestSimilarEdit
}) => {
  const [selectedCutIndex, setSelectedCutIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.9);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoadingVideo, setIsLoadingVideo] = useState(true);
  const [useIframeFallback, setUseIframeFallback] = useState(false);
  const [streamError, setStreamError] = useState<string | null>(null);

  // Dynamic Aspect Ratio Detection
  const [detectedRatio, setDetectedRatio] = useState<string>('9:16');
  const [detectedDims, setDetectedDims] = useState<{ width: number; height: number } | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setSelectedCutIndex(0);
    setIsPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setIsLoadingVideo(true);
    setUseIframeFallback(false);
    setStreamError(null);

    // Initial aspect ratio from project data if specified
    if (project?.aspectRatio) {
      setDetectedRatio(project.aspectRatio);
    } else {
      setDetectedRatio('9:16');
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === ' ' && !['INPUT', 'TEXTAREA'].includes((e.target as any)?.tagName)) {
        e.preventDefault();
        togglePlay();
      } else if (e.key === 'm' || e.key === 'M') {
        toggleMute();
      } else if (e.key === 'f' || e.key === 'F') {
        toggleFullscreen();
      }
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
  
  // Backend direct streaming endpoint supporting HTTP 206 Range requests (or direct uploaded video path)
  const directStreamUrl = activeFileId ? `/api/drive/stream/${activeFileId}` : (project.videoUrl || null);
  const rawDriveEmbedUrl = activeFileId ? getGoogleDriveEmbedUrl(activeFileId) : null;
  const rawDriveViewUrl = activeFileId ? `https://drive.google.com/file/d/${activeFileId}/view?usp=sharing` : null;

  // Video Event Handlers
  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const handleLoadedMetadata = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const video = e.currentTarget;
    setIsLoadingVideo(false);
    setDuration(video.duration || 0);

    const w = video.videoWidth;
    const h = video.videoHeight;
    if (w && h) {
      setDetectedDims({ width: w, height: h });
      const r = w / h;
      if (r < 0.7) {
        setDetectedRatio('9:16');
      } else if (r >= 0.7 && r < 0.9) {
        setDetectedRatio('4:5');
      } else if (r >= 0.9 && r <= 1.1) {
        setDetectedRatio('1:1');
      } else if (r > 2.0) {
        setDetectedRatio('2.39:1');
      } else {
        setDetectedRatio('16:9');
      }
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressBarRef.current || !videoRef.current || !duration) return;
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickPos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    videoRef.current.currentTime = clickPos * duration;
    setCurrentTime(clickPos * duration);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      videoRef.current.muted = val === 0;
      setIsMuted(val === 0);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const newMuted = !isMuted;
    videoRef.current.muted = newMuted;
    setIsMuted(newMuted);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const handleVideoError = () => {
    console.warn('Native video player error, offering Google Drive fallback');
    setStreamError('Direct browser playback encountered an issue with this video stream.');
    setUseIframeFallback(true);
    setIsLoadingVideo(false);
  };

  const formatTime = (seconds: number) => {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const isPortrait = detectedRatio === '9:16' || detectedRatio === '4:5';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-y-auto">
      {/* Dimmed Blurred Backdrop */}
      <div 
        className="fixed inset-0 bg-obsidian/80 backdrop-blur-xl transition-opacity cursor-pointer"
        onClick={onClose}
      />

      {/* Main Adaptive Liquid Glass Cinema Container */}
      <div 
        ref={containerRef}
        className={`relative w-full ${
          isPortrait ? 'max-w-md sm:max-w-lg' : 'max-w-5xl'
        } liquid-glass-dark rounded-3xl overflow-hidden shadow-[0_25px_80px_rgba(0,0,0,0.8)] border border-white/20 z-10 my-auto max-h-[96vh] flex flex-col transition-all duration-300`}
      >
        
        {/* Cinema Top Header Bar */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/10 bg-black/50 backdrop-blur-md flex-shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold tracking-widest uppercase text-white/50">
                  CINEMA STREAMING
                </span>
                <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                  isPortrait ? 'bg-royalViolet/30 text-purple-200 border border-royalViolet/40' : 'bg-blue-500/20 text-blue-200'
                }`}>
                  {isPortrait ? '9:16 Portrait Reel' : '16:9 Landscape'}
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-black text-white tracking-wide truncate max-w-xs sm:max-w-md">
                {project.title}
              </h3>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-shrink-0">
            {rawDriveViewUrl && (
              <a
                href={rawDriveViewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-white/10 hover:bg-white/20 text-white transition-colors"
                title="View original on Google Drive"
              >
                <span>Drive</span>
                <ExternalLink size={12} />
              </a>
            )}
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              aria-label="Close Cinema Player"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Video Player Display Screen */}
        <div 
          className={`relative w-full bg-black flex-shrink-0 flex items-center justify-center overflow-hidden ${
            isPortrait ? 'aspect-[9/16] max-h-[64vh]' : 'aspect-video'
          }`}
        >
          {/* Loading Spinner */}
          {isLoadingVideo && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-obsidian text-white/80 z-20 gap-3">
              <RefreshCw className="w-8 h-8 animate-spin text-royalViolet" />
              <p className="text-xs font-mono tracking-wider">Streaming Video Buffer...</p>
            </div>
          )}

          {/* Player Mode 1: Native HTML5 Stream Player (with HTTP 206 Seeking) */}
          {!useIframeFallback && directStreamUrl ? (
            <div className="relative w-full h-full flex items-center justify-center group/player">
              <video
                ref={videoRef}
                src={directStreamUrl}
                poster={project.thumbnail}
                preload="metadata"
                playsInline
                autoPlay
                className="w-full h-full object-contain cursor-pointer"
                onClick={togglePlay}
                onLoadedMetadata={handleLoadedMetadata}
                onTimeUpdate={handleTimeUpdate}
                onWaiting={() => setIsLoadingVideo(true)}
                onPlaying={() => {
                  setIsLoadingVideo(false);
                  setIsPlaying(true);
                }}
                onPause={() => setIsPlaying(false)}
                onError={handleVideoError}
              />

              {/* Big Centered Play/Pause Button on Hover / Paused */}
              {!isPlaying && !isLoadingVideo && (
                <div 
                  onClick={togglePlay}
                  className="absolute inset-0 flex items-center justify-center bg-black/30 backdrop-blur-[2px] cursor-pointer"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full liquid-glass-elevated flex items-center justify-center text-obsidian shadow-2xl hover:scale-110 transition-transform duration-200 border border-white">
                    <Play className="w-7 h-7 sm:w-8 sm:h-8 fill-obsidian ml-1 text-obsidian" />
                  </div>
                </div>
              )}

              {/* Bottom Custom Video Controls Bar */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-3 sm:p-4 space-y-2 opacity-95 group-hover/player:opacity-100 transition-opacity">
                {/* Interactive Scrubable Progress Bar */}
                <div 
                  ref={progressBarRef}
                  onClick={handleSeek}
                  className="relative w-full h-2 bg-white/20 hover:h-2.5 rounded-full cursor-pointer overflow-hidden transition-all duration-150"
                >
                  <div 
                    className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-royalViolet to-electricBlue rounded-full"
                    style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                  />
                </div>

                {/* Control Icons & Timecode */}
                <div className="flex items-center justify-between text-white text-xs">
                  <div className="flex items-center gap-3">
                    <button
                      onClick={togglePlay}
                      className="p-1 hover:text-royalViolet transition-colors cursor-pointer"
                      title={isPlaying ? "Pause (Space)" : "Play (Space)"}
                    >
                      {isPlaying ? <Pause size={18} /> : <Play size={18} className="fill-white" />}
                    </button>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={toggleMute}
                        className="p-1 hover:text-royalViolet transition-colors cursor-pointer"
                        title={isMuted ? "Unmute (M)" : "Mute (M)"}
                      >
                        {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
                      </button>
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={isMuted ? 0 : volume}
                        onChange={handleVolumeChange}
                        className="w-16 h-1 accent-royalViolet bg-white/30 rounded-lg cursor-pointer"
                      />
                    </div>

                    <span className="font-mono text-[11px] text-white/80">
                      {formatTime(currentTime)} / {formatTime(duration)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {detectedDims && (
                      <span className="hidden sm:inline-block font-mono text-[10px] text-white/60">
                        {detectedDims.width}×{detectedDims.height}
                      </span>
                    )}
                    <button
                      onClick={toggleFullscreen}
                      className="p-1 hover:text-royalViolet transition-colors cursor-pointer"
                      title="Fullscreen (F)"
                    >
                      {isFullscreen ? <Minimize2 size={16} /> : <Maximize2 size={16} />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : rawDriveEmbedUrl ? (
            /* Player Mode 2: Google Drive Embed Player Fallback */
            <div className="relative w-full h-full">
              <iframe
                src={rawDriveEmbedUrl}
                title={`${project.title} Video Stream`}
                className="w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                onLoad={() => setIsLoadingVideo(false)}
              />
            </div>
          ) : (
            /* Placeholder if no stream available */
            <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center">
              <Film className="w-12 h-12 text-royalViolet mx-auto opacity-80 mb-2" />
              <h4 className="text-lg font-bold text-white">{project.title}</h4>
              <p className="text-xs text-white/70">Video playback unavailable.</p>
            </div>
          )}
        </div>

        {/* Multi-cut Switcher Bar (if project has multiple cuts) */}
        {allFileIds.length > 1 && (
          <div className="px-5 py-2.5 bg-white/5 border-b border-white/10 flex items-center justify-between flex-shrink-0 overflow-x-auto">
            <span className="text-[11px] font-mono text-white/60 font-semibold uppercase tracking-wider mr-3 flex-shrink-0">
              Multiple Versions:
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
                  Cut 0{idx + 1}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Project Metadata & Actions Pane */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-4 flex-grow">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <LiquidBadge size="xs" variant="violet">
                  {project.category}
                </LiquidBadge>
                <LiquidBadge size="xs" variant="dark">
                  {detectedRatio} {isPortrait ? 'Portrait' : 'Landscape'}
                </LiquidBadge>
                {project.resolution && (
                  <span className="text-xs font-mono text-white/60">
                    {project.resolution}
                  </span>
                )}
                {project.fps && (
                  <span className="text-xs font-mono text-white/60">
                    {project.fps}
                  </span>
                )}
              </div>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-xl">
                {project.description}
              </p>
            </div>

            {/* Request Similar Edit CTA */}
            <div className="flex-shrink-0 w-full sm:w-auto">
              <LiquidButton
                variant="violet"
                size="sm"
                onClick={() => {
                  onRequestSimilarEdit?.(project.title);
                  onClose();
                }}
                icon={<ArrowRight className="w-4 h-4" />}
                iconPosition="right"
                className="w-full sm:w-auto"
              >
                Inquire For Similar Edit
              </LiquidButton>
            </div>
          </div>

          {/* Tools & Source Tag Bar */}
          <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-white/50 font-mono text-[11px]">Workflow:</span>
              {project.tools && project.tools.map((tool) => (
                <span
                  key={tool}
                  className="px-2 py-0.5 rounded-lg bg-white/10 text-white text-[11px] font-semibold"
                >
                  {tool}
                </span>
              ))}
            </div>

            {/* Embed / Stream Mode Switcher */}
            <button
              onClick={() => {
                setUseIframeFallback(!useIframeFallback);
                setIsLoadingVideo(true);
              }}
              className="text-[11px] text-white/50 hover:text-white flex items-center gap-1 cursor-pointer transition-colors"
            >
              <MonitorPlay size={12} />
              <span>{useIframeFallback ? "Switch to Native HTML5 Stream" : "Switch to Drive Embed"}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

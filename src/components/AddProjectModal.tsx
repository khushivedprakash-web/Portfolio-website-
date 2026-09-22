import React, { useState, useRef } from 'react';
import { X, Upload, Image as ImageIcon, Link as LinkIcon, Check, Plus, AlertCircle, Crop } from 'lucide-react';
import { ProjectItem } from '../types';
import { ImageCropperModal } from './ImageCropperModal';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProject: (project: ProjectItem) => void;
  defaultCategory?: string;
}

export const AddProjectModal: React.FC<AddProjectModalProps> = ({
  isOpen,
  onClose,
  onAddProject,
  defaultCategory = 'Websites'
}) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<string>(defaultCategory);
  const [link, setLink] = useState('');
  const [description, setDescription] = useState('');
  const [tagsInput, setTagsInput] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [imageSourceMode, setImageSourceMode] = useState<'upload' | 'url'>('upload');
  const [error, setError] = useState<string | null>(null);
  const [isCropperOpen, setIsCropperOpen] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleFileChange = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, WebP, etc.).');
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setImagePreview(result);
      setImageUrl(result);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Please enter a project title.');
      return;
    }

    const finalImage = imageSourceMode === 'upload' ? imagePreview : imageUrl.trim();
    if (!finalImage) {
      setError('Please upload an image screenshot or enter an image URL.');
      return;
    }

    const tags = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const newProject: ProjectItem = {
      id: `custom-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
      title: title.trim(),
      category: category as any,
      description: description.trim() || 'Showcase project created by Khushi Ved Prakash.',
      image: finalImage,
      tags: tags.length > 0 ? tags : [category, 'Featured Work'],
      link: link.trim() || undefined
    };

    onAddProject(newProject);
    onClose();

    // Reset fields
    setTitle('');
    setDescription('');
    setLink('');
    setTagsInput('');
    setImagePreview(null);
    setImageUrl('');
    setError(null);
  };

  return (
    <div
      id="add-project-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="add-project-modal-content"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#18042c] border border-purple-800/80 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-pink-950/50 max-h-[90vh] overflow-y-auto"
      >
        {/* Prominent Cross Button to leave current screen */}
        <button
          id="close-add-project-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-11 h-11 rounded-full flex items-center justify-center bg-black/85 hover:bg-pink-600 text-white border-2 border-purple-400/60 hover:border-pink-300 shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
          aria-label="Close modal"
          title="Close (Esc)"
        >
          <X className="w-5 h-5 text-purple-100 group-hover:text-white transition-colors" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-pink-600/20 border border-pink-500/40 flex items-center justify-center text-pink-400">
            <Plus className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Add New Project / Image
            </h3>
            <p className="text-xs sm:text-sm text-purple-300">
              Upload screenshot images to showcase in the portfolio section
            </p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-950/60 border border-rose-800/80 text-rose-200 text-xs sm:text-sm flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image Upload Area */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-purple-200">
                Project Image / Screenshot <span className="text-pink-500">*</span>
              </label>
              <div className="flex items-center gap-1 bg-black/60 p-0.5 rounded-lg border border-purple-900/60 text-xs">
                <button
                  type="button"
                  id="tab-mode-upload"
                  onClick={() => setImageSourceMode('upload')}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    imageSourceMode === 'upload'
                      ? 'bg-pink-600 text-white font-semibold'
                      : 'text-purple-300 hover:text-white'
                  }`}
                >
                  Upload File
                </button>
                <button
                  type="button"
                  id="tab-mode-url"
                  onClick={() => setImageSourceMode('url')}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    imageSourceMode === 'url'
                      ? 'bg-pink-600 text-white font-semibold'
                      : 'text-purple-300 hover:text-white'
                  }`}
                >
                  Image URL
                </button>
              </div>
            </div>

            {imageSourceMode === 'upload' ? (
              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  id="add-project-file-input"
                  accept="image/*"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      handleFileChange(e.target.files[0]);
                    }
                  }}
                  className="hidden"
                />

                <div
                  id="image-drop-zone"
                  onDrop={handleDrop}
                  onDragOver={handleDragOver}
                  onDragLeave={handleDragLeave}
                  onClick={() => fileInputRef.current?.click()}
                  className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all ${
                    dragActive
                      ? 'border-pink-500 bg-pink-950/30'
                      : imagePreview
                      ? 'border-pink-500/60 bg-black/40'
                      : 'border-purple-800/70 hover:border-pink-500/50 bg-black/30'
                  }`}
                >
                  {imagePreview ? (
                    <div className="space-y-3">
                      <div className="relative aspect-video max-h-48 mx-auto rounded-lg overflow-hidden border border-purple-800 shadow-md group">
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          id="btn-crop-add-modal-image"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsCropperOpen(true);
                          }}
                          className="absolute top-2.5 right-2.5 px-3 py-1.5 rounded-full bg-black/85 hover:bg-pink-600 text-white text-xs font-bold border border-purple-500/60 shadow-lg flex items-center gap-1.5 backdrop-blur-sm cursor-pointer transition-all hover:scale-105"
                          title="Crop and position image"
                        >
                          <Crop className="w-3.5 h-3.5 text-pink-300" />
                          <span>Crop Image</span>
                        </button>
                      </div>
                      <div className="flex items-center justify-between px-1">
                        <p className="text-xs text-pink-300 font-medium">
                          Click or drag to replace image
                        </p>
                        <button
                          type="button"
                          id="link-crop-add-modal-image"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsCropperOpen(true);
                          }}
                          className="text-xs text-purple-200 hover:text-pink-300 flex items-center gap-1 underline underline-offset-2 cursor-pointer"
                        >
                          <Crop className="w-3 h-3 text-pink-400" />
                          <span>Adjust & Crop</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 py-4">
                      <div className="w-12 h-12 mx-auto rounded-full bg-purple-900/40 border border-purple-700/60 flex items-center justify-center text-pink-400">
                        <Upload className="w-6 h-6" />
                      </div>
                      <p className="text-sm font-semibold text-white">
                        Click to browse or drag and drop image here
                      </p>
                      <p className="text-xs text-purple-300/80">
                        Supports PNG, JPG, WebP, GIF (16:9 ratio recommended)
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="relative">
                  <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
                  <input
                    type="url"
                    id="add-project-image-url-input"
                    value={imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setImagePreview(e.target.value);
                    }}
                    placeholder="https://example.com/screenshot.jpg"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/60 border border-purple-800 text-sm text-white placeholder-purple-400/50 focus:outline-none focus:border-pink-500"
                  />
                </div>
                {imageUrl && (
                  <div className="aspect-video max-h-36 rounded-lg overflow-hidden border border-purple-800 mx-auto">
                    <img
                      src={imageUrl}
                      alt="URL Preview"
                      className="w-full h-full object-cover"
                      onError={() => setError('Image failed to load from URL. Please check the link.')}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Title & Category Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                Project Title <span className="text-pink-500">*</span>
              </label>
              <input
                type="text"
                id="add-project-title-input"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. AI Humanizer or Adhar Computer Institute"
                className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-purple-800 text-sm text-white placeholder-purple-400/50 focus:outline-none focus:border-pink-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
                Category
              </label>
              <select
                id="add-project-category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-purple-800 text-sm text-white focus:outline-none focus:border-pink-500 cursor-pointer"
              >
                <option value="Websites">Websites</option>
                <option value="SEO Audits">SEO Audits</option>
                <option value="Socia Media Pages">Socia Media Pages</option>
              </select>
            </div>
          </div>

          {/* Website / Live Link */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
              Live Website / Page URL
            </label>
            <div className="relative">
              <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-purple-400" />
              <input
                type="url"
                id="add-project-link-input"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://aihumanizerfree.netlify.app or https://adhar-computer-institute.ai.studio"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-black/60 border border-purple-800 text-sm text-white placeholder-purple-400/50 focus:outline-none focus:border-pink-500"
              />
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
              Description
            </label>
            <textarea
              id="add-project-description-input"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief summary of the website or campaign features..."
              className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-purple-800 text-sm text-white placeholder-purple-400/50 focus:outline-none focus:border-pink-500 resize-none"
            />
          </div>

          {/* Tags */}
          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-purple-200 mb-1.5">
              Tags / Technologies (comma-separated)
            </label>
            <input
              type="text"
              id="add-project-tags-input"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="React, Tailwind, SEO, Next.js"
              className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-purple-800 text-sm text-white placeholder-purple-400/50 focus:outline-none focus:border-pink-500"
            />
          </div>

          {/* Actions */}
          <div className="pt-4 border-t border-purple-900/60 flex flex-col sm:flex-row items-center justify-end gap-3">
            <button
              type="button"
              id="cancel-add-project-btn"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-semibold text-purple-200 hover:text-white bg-purple-950/80 hover:bg-purple-900 border border-purple-800/60 transition-colors cursor-pointer flex items-center justify-center gap-1.5 active:scale-95"
            >
              <X className="w-4 h-4 text-pink-400" />
              <span>Close Screen</span>
            </button>
            <button
              type="submit"
              id="submit-add-project-btn"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm font-bold text-white bg-pink-600 hover:bg-pink-500 shadow-lg shadow-pink-950 border border-pink-400/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>Add to Portfolio</span>
            </button>
          </div>
        </form>
      </div>

      {/* Image Cropper Modal */}
      <ImageCropperModal
        isOpen={isCropperOpen}
        imageUrl={imagePreview}
        imageTitle={title.trim() || 'New Project Image'}
        onClose={() => setIsCropperOpen(false)}
        onApplyCrop={(cropped) => {
          setImagePreview(cropped);
          setImageUrl(cropped);
        }}
      />
    </div>
  );
};

import React, { useState, useRef } from 'react';
import { X, Upload, Link as LinkIcon, Check, Plus, AlertCircle, Crop } from 'lucide-react';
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
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050B0D]/85 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="add-project-modal-content"
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-[#092B2B] border border-[#063C38] rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/80 max-h-[90vh] overflow-y-auto"
      >
        <button
          id="close-add-project-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-30 w-11 h-11 rounded-full flex items-center justify-center bg-[#050B0D] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/25 hover:border-[#D7FF4F] shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
          aria-label="Close modal"
          title="Close (Esc)"
        >
          <X className="w-5 h-5 transition-colors" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#063C38] border border-[#D7FF4F]/30 flex items-center justify-center text-[#D7FF4F]">
            <Plus className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white">
              Add New Project / Image
            </h3>
            <p className="text-xs sm:text-sm text-[#A6ADAD]">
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
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-white">
                Project Image / Screenshot <span className="text-[#D7FF4F]">*</span>
              </label>
              <div className="flex items-center gap-1 bg-[#050B0D] p-0.5 rounded-lg border border-[#063C38] text-xs">
                <button
                  type="button"
                  id="tab-mode-upload"
                  onClick={() => setImageSourceMode('upload')}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    imageSourceMode === 'upload'
                      ? 'bg-[#D7FF4F] text-[#050B0D] font-bold'
                      : 'text-[#A6ADAD] hover:text-white'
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
                      ? 'bg-[#D7FF4F] text-[#050B0D] font-bold'
                      : 'text-[#A6ADAD] hover:text-white'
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
                      ? 'border-[#D7FF4F] bg-[#063C38]/50'
                      : imagePreview
                      ? 'border-[#D7FF4F]/60 bg-[#050B0D]/60'
                      : 'border-[#063C38] hover:border-[#D7FF4F]/60 bg-[#050B0D]/50'
                  }`}
                >
                  {imagePreview ? (
                    <div className="space-y-3">
                      <div className="relative aspect-video max-h-48 mx-auto rounded-lg overflow-hidden border border-[#063C38] shadow-md group">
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
                          className="absolute top-2.5 right-2.5 px-3 py-1.5 rounded-full bg-[#050B0D]/90 hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] text-xs font-bold border border-[#D7FF4F]/50 shadow-lg flex items-center gap-1.5 backdrop-blur-sm cursor-pointer transition-all hover:scale-105"
                          title="Crop and position image"
                        >
                          <Crop className="w-3.5 h-3.5" />
                          <span>Crop Image</span>
                        </button>
                      </div>
                      <div className="flex items-center justify-between px-1">
                        <p className="text-xs text-[#D7FF4F] font-medium">
                          Click or drag to replace image
                        </p>
                        <button
                          type="button"
                          id="link-crop-add-modal-image"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsCropperOpen(true);
                          }}
                          className="text-xs text-white hover:text-[#D7FF4F] flex items-center gap-1 underline underline-offset-2 cursor-pointer"
                        >
                          <Crop className="w-3 h-3 text-[#D7FF4F]" />
                          <span>Adjust &amp; Crop</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 py-4">
                      <div className="w-12 h-12 mx-auto rounded-full bg-[#063C38] border border-[#D7FF4F]/30 flex items-center justify-center text-[#D7FF4F]">
                        <Upload className="w-6 h-6" />
                      </div>
                      <p className="text-sm font-semibold text-white">
                        Click to browse or drag and drop image here
                      </p>
                      <p className="text-xs text-[#A6ADAD]">
                        Supports PNG, JPG, WebP, GIF (16:9 ratio recommended)
                      </p>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="relative">
                  <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D7FF4F]" />
                  <input
                    type="url"
                    id="add-project-image-url-input"
                    value={imageUrl}
                    onChange={(e) => {
                      setImageUrl(e.target.value);
                      setImagePreview(e.target.value);
                    }}
                    placeholder="https://example.com/screenshot.jpg"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#050B0D] border border-[#063C38] text-sm text-white placeholder-[#A6ADAD]/60 focus:outline-none focus:border-[#D7FF4F]"
                  />
                </div>
                {imageUrl && (
                  <div className="aspect-video max-h-36 rounded-lg overflow-hidden border border-[#063C38] mx-auto">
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                Project Title <span className="text-[#D7FF4F]">*</span>
              </label>
              <input
                type="text"
                id="add-project-title-input"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. AI Humanizer or Adhar Computer Institute"
                className="w-full px-4 py-2.5 rounded-xl bg-[#050B0D] border border-[#063C38] text-sm text-white placeholder-[#A6ADAD]/60 focus:outline-none focus:border-[#D7FF4F]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-white mb-1.5">
                Category
              </label>
              <select
                id="add-project-category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-[#050B0D] border border-[#063C38] text-sm text-white focus:outline-none focus:border-[#D7FF4F] cursor-pointer"
              >
                <option value="Websites">Websites</option>
                <option value="SEO Audits">SEO Audits</option>
                <option value="Socia Media Pages">Socia Media Pages</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-white mb-1.5">
              Live Website / Page URL
            </label>
            <div className="relative">
              <LinkIcon className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D7FF4F]" />
              <input
                type="url"
                id="add-project-link-input"
                value={link}
                onChange={(e) => setLink(e.target.value)}
                placeholder="https://aihumanizerfree.netlify.app or https://adhar-computer-institute.ai.studio"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#050B0D] border border-[#063C38] text-sm text-white placeholder-[#A6ADAD]/60 focus:outline-none focus:border-[#D7FF4F]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-white mb-1.5">
              Description
            </label>
            <textarea
              id="add-project-description-input"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief summary of the website or campaign features..."
              className="w-full px-4 py-2.5 rounded-xl bg-[#050B0D] border border-[#063C38] text-sm text-white placeholder-[#A6ADAD]/60 focus:outline-none focus:border-[#D7FF4F] resize-none"
            />
          </div>

          <div>
            <label className="block text-xs font-bold uppercase tracking-wider text-white mb-1.5">
              Tags / Technologies (comma-separated)
            </label>
            <input
              type="text"
              id="add-project-tags-input"
              value={tagsInput}
              onChange={(e) => setTagsInput(e.target.value)}
              placeholder="React, Tailwind, SEO, Next.js"
              className="w-full px-4 py-2.5 rounded-xl bg-[#050B0D] border border-[#063C38] text-sm text-white placeholder-[#A6ADAD]/60 focus:outline-none focus:border-[#D7FF4F]"
            />
          </div>

          <div className="pt-4 border-t border-[#063C38] flex flex-col sm:flex-row items-center justify-end gap-3">
            <button
              type="button"
              id="cancel-add-project-btn"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-[#050B0D] hover:bg-[#063C38] border border-white/25 hover:border-[#D7FF4F] transition-colors cursor-pointer flex items-center justify-center gap-1.5 active:scale-95"
            >
              <X className="w-4 h-4 text-[#D7FF4F]" />
              <span>Close Screen</span>
            </button>
            <button
              type="submit"
              id="submit-add-project-btn"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl text-sm font-bold text-[#050B0D] bg-[#D7FF4F] hover:bg-[#c5f035] shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
            >
              <Check className="w-4 h-4" />
              <span>Add to Portfolio</span>
            </button>
          </div>
        </form>
      </div>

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

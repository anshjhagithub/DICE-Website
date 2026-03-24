"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Upload, File, Loader2, Sparkles, CheckCircle2, AlertCircle } from "lucide-react";

interface BlogUploadProps {
  onBlogCreated?: (blog: { id: string; title: string; slug: string }) => void;
}

export function BlogUpload({ onBlogCreated }: BlogUploadProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setFileName(file ? file.name : null);
    if (file) setError(null);
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(false);

    const form = e.target as HTMLFormElement;
    const fileInput = form.elements.namedItem("file") as HTMLInputElement;
    const textArea = form.elements.namedItem("text") as HTMLTextAreaElement;

    const file = fileInput?.files?.[0] || null;
    const text = textArea?.value.trim() || "";

    if (!file && !text) {
      setError("Please upload a document or provide a prompt to begin.");
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      if (file) formData.append("file", file);
      if (text) formData.append("text", text);

      const res = await fetch("/api/blog-upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Upload failed");
      }

      setSuccess(true);
      if (onBlogCreated) onBlogCreated({ id: data.id, title: data.title, slug: data.slug });
      
      // Reset form
      if (fileInput) fileInput.value = "";
      if (textArea) textArea.value = "";
      setFileName(null);

      // Auto-hide success after 5s
      setTimeout(() => setSuccess(false), 5000);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      setError(message || "Something went wrong during generation");
    } finally {
      setIsUploading(false);
    }
  };

  const triggerFileInput = () => fileInputRef.current?.click();

  return (
    <div className="w-full">
      <div className="relative bg-white rounded-[2rem] p-1 lg:p-1.5 shadow-2xl shadow-dice-primary/5 border border-dice-border/40 overflow-hidden group">
        {/* Animated Background Accent */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-dice-primary/5 blur-[80px] rounded-full group-hover:bg-dice-primary/10 transition-colors duration-700" />
        
        <div className="bg-dice-muted/30 rounded-[1.8rem] p-8 lg:p-10 border border-white/50 backdrop-blur-xl relative z-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 text-dice-primary font-bold text-xs uppercase tracking-widest mb-3">
                <Sparkles className="w-4 h-4" />
                <span>AI Content Engine</span>
              </div>
              <h2 className="font-display font-bold text-2xl lg:text-3xl text-dice-black">
                Transform Thoughts <br className="hidden md:block" /> Into <span className="text-dice-primary underline decoration-dice-primary/20 decoration-4 underline-offset-4">Premium Articles</span>
              </h2>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-white/60 rounded-xl border border-white text-[10px] font-bold text-dice-black/40 uppercase tracking-tighter">
              Powered by Mistral AI
            </div>
          </div>

          <form onSubmit={handleUpload} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* File Upload Area */}
              <div className="space-y-4">
                <label className="text-sm font-bold text-dice-black/60 uppercase tracking-widest ml-1">
                  Step 1: Context Source
                </label>
                <div 
                  onClick={triggerFileInput}
                  className={`relative group/upload h-[180px] flex flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed transition-all cursor-pointer ${
                    fileName 
                    ? 'bg-dice-primary/5 border-dice-primary/30' 
                    : 'bg-white/50 border-dice-border/40 hover:border-dice-primary/30 hover:bg-white'
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    name="file"
                    accept=".pdf,.docx,.txt"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  
                  {fileName ? (
                    <div className="flex flex-col items-center animate-in zoom-in-95 duration-300">
                      <div className="w-12 h-12 bg-white rounded-xl shadow-lg flex items-center justify-center text-dice-primary mb-3">
                        <File className="w-6 h-6" />
                      </div>
                      <span className="text-sm font-bold text-dice-black truncate max-w-[200px]">{fileName}</span>
                      <button 
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (fileInputRef.current) fileInputRef.current.value = "";
                          setFileName(null);
                        }}
                        className="mt-3 text-[10px] font-bold text-dice-primary hover:text-dice-secondary transition-colors"
                      >
                        REMOVE FILE
                      </button>
                    </div>
                  ) : (
                    <>
                      <div className="w-12 h-12 bg-dice-muted/50 rounded-xl flex items-center justify-center group-hover/upload:scale-110 group-hover/upload:bg-dice-primary/10 group-hover/upload:text-dice-primary transition-all duration-300">
                        <Upload className="w-5 h-5" />
                      </div>
                      <div className="text-center">
                        <p className="text-sm font-bold text-dice-black mb-1">Upload Document</p>
                        <p className="text-[10px] font-medium text-dice-black/40">PDF, DOCX, or TXT up to 10MB</p>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Text Area */}
              <div className="space-y-4">
                <label className="text-sm font-bold text-dice-black/60 uppercase tracking-widest ml-1">
                  Step 2: Core Vision
                </label>
                <div className="relative h-[180px]">
                  <textarea
                    name="text"
                    placeholder="Describe what you want the blog to cover... Or leave empty if uploading a document."
                    className="w-full h-full p-6 pb-12 rounded-2xl border border-dice-border/40 focus:ring-4 focus:ring-dice-primary/10 focus:border-dice-primary/30 bg-white/50 placeholder:text-dice-black/30 text-dice-black font-medium resize-none transition-all outline-none"
                    disabled={isUploading}
                  />
                  <div className="absolute bottom-4 right-4 text-[10px] font-bold text-dice-black/30">
                    DIRECT PROMPT
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col items-center justify-center gap-6 pt-4">
              <button
                type="submit"
                disabled={isUploading}
                className="group relative px-12 py-5 bg-gradient-to-r from-dice-primary to-dice-secondary text-white font-bold rounded-2xl shadow-xl shadow-dice-primary/20 hover:shadow-2xl hover:shadow-dice-primary/30 transform hover:-translate-y-1 active:translate-y-0 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
              >
                {/* Animated Shine Effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-shimmer" />
                
                <div className="flex items-center gap-3 relative z-10">
                  {isUploading ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      <span>GENERATING ARTICLE...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                      <span>GENERATE BLOG POST</span>
                    </>
                  )}
                </div>
              </button>

              <AnimatePresence>
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/20 rounded-xl text-red-600 text-xs font-bold"
                  >
                    <AlertCircle className="w-4 h-4" />
                    {error}
                  </motion.div>
                )}
                {success && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-xl text-green-600 text-xs font-bold"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    BLOG GENERATED SUCCESSFULLY!
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState, useRef, useEffect } from 'react';

interface NoteFormProps {
  onSubmit: (title: string, content: string) => Promise<void>;
  initialTitle?: string;
  initialContent?: string;
  submitLabel?: string;
  onCancel?: () => void;
}

export default function NoteForm({
  onSubmit,
  initialTitle = '',
  initialContent = '',
  submitLabel = 'Save',
  onCancel,
}: NoteFormProps) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Auto-focus title on mount
  const titleInputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    titleInputRef.current?.focus();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    setIsSubmitting(true);
    try {
      await onSubmit(title, content);
      // Reset is handled by parent unmounting usually, but safely reset here too
      setTitle('');
      setContent('');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-700/50 rounded-xl shadow-2xl overflow-hidden animate-scale-in">
      <div className="p-1">
        <input
          ref={titleInputRef}
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note Title"
          className="w-full bg-transparent text-xl font-semibold px-4 py-3 placeholder-zinc-600 border-none focus:ring-0 text-zinc-100"
          required
        />
        <div className="h-px bg-zinc-800 mx-4" />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Start typing..."
          className="w-full bg-transparent px-4 py-3 min-h-[200px] placeholder-zinc-600 border-none focus:ring-0 text-zinc-300 resize-none font-sans leading-relaxed text-[15px]"
          required
        />
      </div>
      
      <div className="bg-zinc-900/50 border-t border-zinc-800 p-3 flex justify-between items-center">
        <span className="text-xs text-zinc-500 px-2 hidden sm:block">
           Markdown supported
        </span>
        <div className="flex gap-2 ml-auto">
          {onCancel && (
            <button
              type="button"
              onClick={onCancel}
              className="btn btn-ghost px-4 py-2 text-sm"
              disabled={isSubmitting}
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            disabled={isSubmitting || !title.trim() || !content.trim()}
            className="btn btn-primary px-6 py-2 text-sm"
          >
            {isSubmitting ? 'Saving...' : submitLabel}
          </button>
        </div>
      </div>
      
       <style jsx>{`
        .animate-scale-in {
            animation: scaleIn 0.2s ease-out;
        }
        @keyframes scaleIn {
            from { opacity: 0; transform: scale(0.98); }
            to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </form>
  );
}

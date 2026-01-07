'use client';

import { useState } from 'react';
import { INote } from '@/models/Note';

interface NoteCardProps {
  note: INote;
  onEdit: (note: INote) => void;
  onDelete: (id: string) => void;
}

export default function NoteCard({ note, onEdit, onDelete }: NoteCardProps) {
  const [isDeleting, setIsDeleting] = useState(false);

  // Modern "Relative formatting" function
  const formatTime = (dateStr: Date) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    // If less than 24h
    if (diff < 86400000 && date.getDate() === now.getDate()) {
      return date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' });
    }
    // If current year
    if (date.getFullYear() === now.getFullYear()) {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    }
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const handleDelete = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm('Delete this note?')) {
      setIsDeleting(true);
      await onDelete(note._id);
    }
  };

  return (
    <div 
      className="clean-card group flex flex-col p-5 h-[280px] relative cursor-pointer"
      onClick={() => onEdit(note)}
    >
      <div className="flex-1 overflow-hidden">
        <h3 className="font-semibold text-zinc-100 text-lg mb-2 line-clamp-2 leading-tight">
          {note.title}
        </h3>
        <p className="text-zinc-400 text-[15px] leading-relaxed line-clamp-6 whitespace-pre-wrap">
          {note.content}
        </p>
      </div>

      <div className="mt-4 pt-4 border-t border-zinc-800 flex items-center justify-between text-xs text-zinc-500">
        <time dateTime={note.createdAt.toString()}>
          {formatTime(note.createdAt)}
        </time>

        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            onClick={(e) => { e.stopPropagation(); onEdit(note); }}
            className="p-1.5 hover:bg-zinc-800 rounded text-zinc-400 hover:text-zinc-200 transition-colors"
            title="Edit"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-1.5 hover:bg-red-900/30 rounded text-zinc-400 hover:text-red-400 transition-colors"
            title="Delete"
          >
             <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
             </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile Actions Overlay (Always visible on touch) */}
      <div className="absolute top-2 right-2 sm:hidden">
          {/* Mobile specific controls if needed, but the click-card-to-edit pattern works well for mobile too */}
      </div>
    </div>
  );
}

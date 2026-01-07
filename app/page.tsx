'use client';

import { useState, useEffect } from 'react';
import NoteForm from '@/components/NoteForm';
import NoteCard from '@/components/NoteCard';
import { INote } from '@/models/Note';

export default function Home() {
  const [notes, setNotes] = useState<INote[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [editingNote, setEditingNote] = useState<INote | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const response = await fetch('/api/notes');
      const data = await response.json();
      if (data.success) setNotes(data.data);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateNote = async (title: string, content: string) => {
    try {
      const response = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });
      const data = await response.json();
      if (data.success) {
        setNotes([data.data, ...notes]);
        setIsFormOpen(false);
      }
    } catch (error) {
      console.error('Create Error:', error);
    }
  };

  const handleUpdateNote = async (title: string, content: string) => {
    if (!editingNote) return;
    try {
      const response = await fetch(`/api/notes/${editingNote._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });
      const data = await response.json();
      if (data.success) {
        setNotes(notes.map((n) => (n._id === editingNote._id ? data.data : n)));
        setEditingNote(null);
      }
    } catch (error) {
      console.error('Update Error:', error);
    }
  };

  const handleDeleteNote = async (id: string) => {
    try {
      const response = await fetch(`/api/notes/${id}`, { method: 'DELETE' });
      const data = await response.json();
      if (data.success) {
        setNotes(notes.filter((n) => n._id !== id));
      }
    } catch (error) {
      console.error('Delete Error:', error);
    }
  };

  return (
    <main className="min-h-screen pb-20">
      {/* Refined Navigation Bar */}
      <nav className="sticky top-0 z-50 border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-zinc-100 flex items-center justify-center">
              <svg className="w-5 h-5 text-zinc-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <span className="font-semibold text-lg tracking-tight">Notes</span>
          </div>

          <button 
            onClick={() => setIsFormOpen(true)}
            className={`btn btn-primary px-4 py-2 text-sm gap-2 ${isFormOpen ? 'hidden' : 'flex'}`}
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Note
          </button>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Create/Edit Area - Expands Cleanly */}
        {(isFormOpen || editingNote) && (
          <div className="mb-12 animate-fade-in-down">
            <div className="max-w-2xl mx-auto">
               <NoteForm
                 onSubmit={editingNote ? handleUpdateNote : handleCreateNote}
                 initialTitle={editingNote?.title}
                 initialContent={editingNote?.content}
                 submitLabel={editingNote ? 'Save Changes' : 'Create Note'}
                 onCancel={() => {
                   setIsFormOpen(false);
                   setEditingNote(null);
                 }}
               />
            </div>
          </div>
        )}

        {/* Content Area */}
        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <div className="w-6 h-6 border-2 border-zinc-800 border-t-zinc-100 rounded-full animate-spin"></div>
            <p className="text-zinc-500 mt-4 text-sm font-medium">Loading workspace...</p>
          </div>
        ) : notes.length === 0 && !isFormOpen ? (
          <div className="text-center py-32 border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/30">
            <h3 className="text-zinc-100 font-medium text-xl mb-2">It's quiet here</h3>
            <p className="text-zinc-500 max-w-sm mx-auto mb-6">Start by creating a new note to capture your ideas, lists, or reminders.</p>
            <button onClick={() => setIsFormOpen(true)} className="btn btn-primary px-6 py-2.5">
              Create your first note
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {notes.map((note) => (
              <NoteCard
                key={note._id}
                note={note}
                onEdit={setEditingNote}
                onDelete={handleDeleteNote}
              />
            ))}
          </div>
        )}
      </div>

      <style jsx global>{`
        @keyframes fadeInDown {
          from { opacity: 0; transform: translateY(-10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-down {
          animation: fadeInDown 0.3s ease-out;
        }
      `}</style>
    </main>
  );
}

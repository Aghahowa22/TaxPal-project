import NoteCard from "../component/NoteCard";
import NoteForm from "../component/NoteForm";
import React, { useState, useEffect } from "react";
import { db } from "../../firebaseconfig";
import { useAuth } from "../context/useAuth";
import { Link } from "react-router-dom";
import { StickyNote, FileWarning, Search } from "lucide-react";
import { collection, onSnapshot, query, where } from "firebase/firestore";

function Note() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingNote, setEditingNote] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // imported states from Auth context
  const { currentUser, toggle } = useAuth();

  useEffect(() => {
    setLoading(true);

    const notesQuery = query(
      collection(db, "notes"),
      where("userId", "==", currentUser.uid),
    );

    const unsubscribe = onSnapshot(
      notesQuery,
      (querySnapshot) => {
        const notesData = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        notesData.sort((a, b) => {
          const timeA = a.createdAt?.toMillis() || 0;
          const timeB = b.createdAt?.toMillis() || 0;
          return timeB - timeA;
        });

        setNotes(notesData);
        setLoading(false);
      },
      (err) => {
        console.error("Error fetching notes", err);
        setError("failed to fetch the notes");
        setLoading(false);
      },
    );

    return () => unsubscribe();
  }, [currentUser.uid]);

  const filteredNotes = notes.filter((note) => {
    const searchableText = [
      note.title,
      note.content,
      note.quantity,
      note.pricePerComodity,
      note.totalAmount,
    ]
      .join(" ")
      .toLowerCase();

    return searchableText.includes(searchQuery.trim().toLowerCase());
  });

  return (
    <div
      className={
        toggle
          ? "bg-slate-950 min-h-screen py-10"
          : "bg-slate-50 min-h-screen py-10"
      }
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 rounded-3xl border border-slate-200 bg-white/90 p-6 shadow-xl backdrop-blur-sm sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1
                className={
                  toggle
                    ? "text-3xl font-bold text-white"
                    : "text-3xl font-bold text-slate-900"
                }
              >
                Sales Notes
              </h1>
              <p
                className={
                  toggle
                    ? "mt-2 text-slate-300 max-w-2xl"
                    : "mt-2 text-slate-600 max-w-2xl"
                }
              >
                Manage your daily sales records with ease. Add, edit, and review
                each note in a clean workspace.
              </p>
            </div>
            <Link
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 md:text-sm text-xs text-center font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700"
              to="/payecalculator"
            >
              Go to Paye Calculator
            </Link>
          </div>
        </div>

        <div className="grid gap-8">
          <div className="w-full">
            <NoteForm
              editingNote={editingNote}
              onEditComplete={() => setEditingNote(null)}
            />
          </div>

          <div>
            {error && (
              <div className="rounded-3xl border border-rose-200 bg-rose-50 px-5 py-4 text-sm text-rose-700 mb-6">
                <div className="flex items-center gap-2">
                  <FileWarning className="h-5 w-5 text-rose-700" />
                  <span>{error}</span>
                </div>
              </div>
            )}

            {notes.length > 0 && (
              <div className="mb-6">
                <label htmlFor="note-search" className="sr-only">
                  Search sales notes
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                    aria-hidden="true"
                  />
                  <input
                    id="note-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search notes by title, description, quantity, or amount..."
                    className="w-full rounded-2xl border border-slate-300 bg-white py-3 pl-12 pr-12 text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-sm cursor-pointer font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800"
                      aria-label="Clear search"
                    >
                      clear
                    </button>
                  )}
                </div>
              </div>
            )}

            {loading ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <div className="animate-pulse text-slate-500">
                  Loading sales notes...
                </div>
              </div>
            ) : filteredNotes.length > 0 ? (
              <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
                {filteredNotes.map((note) => (
                  <NoteCard key={note.id} note={note} onEdit={setEditingNote} />
                ))}
              </div>
            ) : searchQuery ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                <StickyNote className="mx-auto h-12 w-12 text-slate-400 mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  No matching sales notes
                </h3>
                <p className="text-slate-500">
                  Try a different title, description, quantity, or amount.
                </p>
              </div>
            ) : (
              <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
                <StickyNote className="mx-auto h-12 w-12 text-slate-400 mb-4" />
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  No sales notes yet
                </h3>
                <p className="text-slate-500">
                  Create your first note to track revenue, quantity, and totals.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Note;

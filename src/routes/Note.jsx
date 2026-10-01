import NoteCard from "../component/NoteCard";
import NoteForm from "../component/NoteForm";
import React, { useState, useEffect } from "react";
import { db } from "../../firebaseconfig";
import { useAuth } from "../context/useAuth";
import { Link } from "react-router-dom";
import { StickyNote, FileWarning } from "lucide-react";
import { collection, onSnapshot, query, where } from "firebase/firestore";

function Note() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingNote, setEditingNote] = useState(null);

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
              className="inline-flex items-center justify-center rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:bg-blue-700"
              to="/payecalculator"
            >
              Go to Paye Calculator
            </Link>
          </div>
        </div>

        <div className="grid gap-8 xl:grid-cols-[420px_minmax(0,1fr)]">
          <div>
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

            {loading ? (
              <div className="rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-sm">
                <div className="animate-pulse text-slate-500">
                  Loading sales notes...
                </div>
              </div>
            ) : notes.length > 0 ? (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {notes.map((note) => (
                  <NoteCard key={note.id} note={note} onEdit={setEditingNote} />
                ))}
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

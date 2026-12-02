import React, { useState } from "react";
import { doc, deleteDoc } from "firebase/firestore";
import { db } from "../../firebaseconfig";
import { PenLine, Trash2 } from "lucide-react";

function NoteCard({ note, onEdit }) {
  const [deleting, setDeleting] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const formDate = (timestamp) => {
    if (!timestamp) return "Just Now";

    const date = timestamp.toDate();
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "numeric",
    }).format(date);
  };

  const handleDelete = async () => {
    if (!confirmDelete) {
      setConfirmDelete(true);

      setTimeout(() => setConfirmDelete(false), 3000);
      return;
    }
    try {
      setDeleting(true);

      await deleteDoc(doc(db, "notes", note.id));
    } catch (error) {
      console.error("Error deleting notes", error);
      setDeleting(false);
      setConfirmDelete(false);
    }
  };

  // const updateNote = async () => {
  //   const notesDoc = doc(db, "notes", note.id);
  //   await updateDoc(notesDoc, { title: note.title, content: note.content });
  // };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(note);
    }
  };

  return (
    <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden transition-transform duration-200 hover:-translate-y-1 hover:shadow-2xl">
      <div className="p-6 min-w-0">
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="min-w-0">
            <h3 className="text-lg font-semibold text-slate-900 line-clamp-1">
              {note.title}
            </h3>
            {/* <p className="mt-2 text-sm text-slate-500 line-clamp-2">
              {note.content || "No description provided."}
            </p> */}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleEdit}
              aria-label="Edit note"
              className="rounded-full p-2 text-slate-500 hover:text-green-700 hover:bg-slate-100 transition"
            >
              <PenLine className="h-4 w-4 cursor-pointer" />
            </button>
            <button
              aria-label="Delete note"
              className={`rounded-full p-2 transition ${
                confirmDelete
                  ? "bg-red-100 text-red-700"
                  : "text-slate-500 hover:text-red-700 hover:bg-red-100"
              }`}
              disabled={deleting}
              onClick={handleDelete}
            >
              <Trash2 className="h-4 w-4 cursor-pointer" />
            </button>
          </div>
        </div>

        <div className="grid gap-3 mb-5 text-sm text-slate-700">
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
            <span className="text-slate-500">Quantity</span>
            <span className="font-semibold text-slate-900">
              {note.quantity || "—"}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
            <span className="text-slate-500">Price per commodity</span>
            <span className="font-semibold text-slate-900">
              ₦{note.pricePerComodity || "0"}
            </span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3">
            <span className="text-slate-500">Total amount</span>
            <span className="font-semibold text-slate-900">
              ₦{note.totalAmount || "0"}
            </span>
          </div>
        </div>

        <div className="mb-5 min-w-0">
          <p className="text-sm font-medium text-slate-700 mb-2">
            Sales description
          </p>
          <p className="text-sm leading-6 text-slate-600 whitespace-pre-wrap break-words [overflow-wrap:anywhere]">
            {note.content || "No content or description for this note."}
          </p>
        </div>

        <div className="text-xs text-slate-400">{formDate(note.createAt)}</div>
      </div>
    </div>
  );
}

export default NoteCard;

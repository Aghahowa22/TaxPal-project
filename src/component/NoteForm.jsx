import React, { useState, useEffect } from "react";
import {
  collection,
  addDoc,
  serverTimestamp,
  doc,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebaseconfig";
import { useAuth } from "../context/useAuth";
import { PenLine, X } from "lucide-react";

function NoteForm({ editingNote, onEditComplete }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [quantity, setQuantity] = useState("");
  const [pricePerComodity, setPricePerComodity] = useState("");
  const [totalAmount, setTotalAmount] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  // impoted states from AUthcontext
  const { currentUser, toggle } = useAuth();

  // Set form fields when editing a note
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title || "");
      setContent(editingNote.content || "");
      setQuantity(formatNumberWithCommas(editingNote.quantity || ""));
      setPricePerComodity(
        formatNumberWithCommas(editingNote.pricePerComodity || ""),
      );
      setTotalAmount(formatNumberWithCommas(editingNote.totalAmount || ""));
    }
  }, [editingNote]);

  const resetForm = () => {
    setTitle("");
    setQuantity("");
    setPricePerComodity("");
    setTotalAmount("");
    setContent("");
  };

  const formatNumberWithCommas = (value) => {
    const [wholePart, decimalPart] = String(value).replace(/,/g, "").split(".");
    const wholeNumber = wholePart.replace(/[^0-9]/g, "");

    if (!wholeNumber)
      return decimalPart !== undefined
        ? `0.${decimalPart.replace(/[^0-9]/g, "")}`
        : "";

    const formattedWhole = Number(wholeNumber).toLocaleString("en-US");
    return decimalPart !== undefined
      ? `${formattedWhole}.${decimalPart.replace(/[^0-9]/g, "")}`
      : formattedWhole;
  };

  const normalizeNumber = (value) => String(value).replace(/,/g, "");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!title.trim()) {
      return setError("Title is required");
    }

    try {
      setLoading(true);

      if (editingNote) {
        // Update existing note
        const noteRef = doc(db, "notes", editingNote.id);
        await updateDoc(noteRef, {
          title: title.trim(),
          quantity: normalizeNumber(quantity),
          pricePerComodity: normalizeNumber(pricePerComodity),
          totalAmount: normalizeNumber(totalAmount),
          content: content.trim(),
        });
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          resetForm();
          if (onEditComplete) {
            onEditComplete();
          }
        }, 2000);
      } else {
        // Create new note
        await addDoc(collection(db, "notes"), {
          title: title.trim(),
          quantity: normalizeNumber(quantity),
          pricePerComodity: normalizeNumber(pricePerComodity),
          totalAmount: normalizeNumber(totalAmount),
          content: content.trim(),
          userId: currentUser.uid,
          createAt: serverTimestamp(),
        });
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          resetForm();
        }, 2000);
      }
    } catch (err) {
      setError(
        editingNote
          ? "Failed to update note: " + err.message
          : "Failed to create note: " + err.message,
      );
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => {
    resetForm();
    if (onEditComplete) {
      onEditComplete();
    }
  };

  return (
    <div
      className={
        toggle
          ? "bg-slate-900 rounded-3xl shadow-2xl ring-1 ring-white/10 p-7 mb-10"
          : "bg-white rounded-3xl shadow-2xl ring-1 ring-slate-200 p-7 mb-10"
      }
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <div className="flex items-center gap-3">
            <PenLine className="h-5 w-5 text-blue-600" />
            <h2
              className={
                toggle
                  ? "text-2xl font-semibold text-white"
                  : "text-2xl font-semibold text-slate-900"
              }
            >
              {editingNote ? "Edit sales note" : "Add a new sales note"}
            </h2>
          </div>
          <p className={toggle ? "text-slate-300 mt-2" : "text-slate-600 mt-2"}>
            Keep your sales records organized with a clean note entry form.
          </p>
        </div>
        {editingNote && (
          <button
            type="button"
            onClick={handleCancel}
            className="inline-flex items-center gap-2 rounded-full border text-center border-slate-200 bg-white/90 px-4 py-2 text-sm cursor-pointer font-medium text-slate-700 shadow-sm transition hover:bg-white"
          >
            <X className="h-4 w-4" /> 
          </button>
        )}
      </div>

      {error && (
        <div className="rounded-2xl bg-rose-50 border border-rose-100 px-4 py-3 text-sm text-rose-700 mb-5">
          {error}
        </div>
      )}
      {success && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-100 px-4 py-3 text-sm text-emerald-700 mb-5">
          {editingNote
            ? "Note updated successfully!"
            : "Note created successfully!"}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="title"
              className={
                toggle
                  ? "block text-sm font-medium text-slate-200 mb-2"
                  : "block text-sm font-medium text-slate-700 mb-2"
              }
            >
              Title
            </label>
            <input
              id="title"
              type="text"
              value={title}
              placeholder="Sales Title"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div>
            <label
              htmlFor="quantity"
              className={
                toggle
                  ? "block text-sm font-medium text-slate-200 mb-2"
                  : "block text-sm font-medium text-slate-700 mb-2"
              }
            >
              Quantity
            </label>
            <input
              id="quantity"
              type="text"
              inputMode="decimal"
              value={quantity}
              placeholder="Quantity"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              onChange={(e) =>
                setQuantity(formatNumberWithCommas(e.target.value))
              }
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label
              htmlFor="pricepercomodity"
              className={
                toggle
                  ? "block text-sm font-medium text-slate-200 mb-2"
                  : "block text-sm font-medium text-slate-700 mb-2"
              }
            >
              Price per commodity (₦)
            </label>
            <input
              id="pricepercomodity"
              type="text"
              inputMode="decimal"
              value={pricePerComodity}
              placeholder="Price per commodity"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              onChange={(e) =>
                setPricePerComodity(formatNumberWithCommas(e.target.value))
              }
            />
          </div>

          <div>
            <label
              htmlFor="totalamount"
              className={
                toggle
                  ? "block text-sm font-medium text-slate-200 mb-2"
                  : "block text-sm font-medium text-slate-700 mb-2"
              }
            >
              Total amount (₦)
            </label>
            <input
              id="totalamount"
              type="text"
              inputMode="decimal"
              value={totalAmount}
              placeholder="Total amount"
              className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
              onChange={(e) =>
                setTotalAmount(formatNumberWithCommas(e.target.value))
              }
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="content"
            className={
              toggle
                ? "block text-sm font-medium text-slate-200 mb-2"
                : "block text-sm font-medium text-slate-700 mb-2"
            }
          >
            Sales description
          </label>
          <textarea
            id="content"
            value={content}
            placeholder="Write your sales description here"
            className="w-full min-h-[140px] rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
            rows={4}
            onChange={(e) => setContent(e.target.value)}
          />
        </div>

        <div className="space-y-3">
          <button
            type="submit"
            className="w-full rounded-2xl bg-blue-600 cursor-pointer px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/10 transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={loading}
          >
            {loading
              ? editingNote
                ? "Updating..."
                : "Creating..."
              : editingNote
                ? "Update note"
                : "Create note"}
          </button>
          {editingNote && (
            <button
              type="button"
              onClick={handleCancel}
              className="w-full rounded-2xl cursor-pointer  border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Cancel edit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

export default NoteForm;

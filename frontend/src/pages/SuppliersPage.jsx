import { useEffect, useState } from "react";
import api from "../api/client.js";

const fields = [{"key":"supplierCode","col":"supplier_code","label":"Supplier Code","required":true},{"key":"supplierName","col":"supplier_name","label":"Supplier Name","required":true},{"key":"telephone","col":"telephone","label":"Telephone","required":true},{"key":"address","col":"address","label":"Address","required":true},{"key":"email","col":"email","label":"Email","required":true}];

export default function SuppliersPage() {
  const empty = fields.reduce((acc, f) => ({ ...acc, [f.key]: "" }), {});
  const [form, setForm] = useState(empty);
  const [rows, setRows] = useState([]);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    try {
      const { data } = await api.get("/suppliers");
      setRows(data);
    } catch {
      setError("Failed to load records.");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      if (editId) {
        await api.put(`/suppliers/${editId}`, {
          supplierName: form.supplierName,
          telephone: form.telephone,
          address: form.address,
          email: form.email,
        });
        setMessage("Supplier updated successfully.");
      } else {
        await api.post("/suppliers", form);
        setMessage("Supplier added successfully.");
      }

      setForm(empty);
      setEditId(null);
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save.");
    } finally {
      setLoading(false);
    }
  };

  const startEdit = (row) => {
    setEditId(row.supplier_code);
    const next = {};
    fields.forEach((f) => {
      next[f.key] = row[f.col] ?? "";
    });
    setForm(next);
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this supplier?")) return;
    try {
      await api.delete(`/suppliers/${id}`);
      setMessage("Supplier deleted successfully.");
      setError("");
      load();
    } catch (err) {
      setError(err.response?.data?.message || "Delete failed.");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-ink">Suppliers</h2>
        <p className="text-muted text-sm">Manage supplier with full CRUD</p>
      </div>

      <form onSubmit={submit} className="bg-card rounded-xl border border-line p-6 grid gap-4 md:grid-cols-2">
        {fields.map((f) => (
          <label key={f.key} className="block text-sm">
            <span className="font-medium text-ink">{f.label}</span>
            <input
              type={f.type || "text"}
              className="mt-1 w-full rounded-lg border border-line px-3 py-2"
              value={form[f.key]}
              onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}
              disabled={editId && f.key === "supplierCode"}
            />
          </label>
        ))}

        <div className="md:col-span-2 flex gap-3 items-center">
          <button type="submit" disabled={loading} className="rounded-lg bg-accent text-accent-text px-5 py-2 font-semibold">
            {loading ? "Saving..." : editId ? "Update Supplier" : "Add Supplier"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setForm(empty);
                setError("");
                setMessage("");
              }}
              className="rounded-lg border border-line px-5 py-2"
            >
              Cancel
            </button>
          )}

          {message && <span className="text-sm text-green-600">{message}</span>}
          {error && <span className="text-sm text-red-600">{error}</span>}
        </div>
      </form>

      <div className="bg-card rounded-xl border border-line overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-surface text-left">
            <tr>
              {fields.map((f) => (
                <th key={f.key} className="px-4 py-3">{f.label}</th>
              ))}
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.supplier_code} className="border-t border-line">
                {fields.map((f) => (
                  <td key={f.key} className="px-4 py-3">{String(row[f.col] ?? "").slice(0, 40)}</td>
                ))}
                <td className="px-4 py-3 space-x-2">
                  <button type="button" onClick={() => startEdit(row)} className="text-accent font-medium">Edit</button>
                  <button type="button" onClick={() => remove(row.supplier_code)} className="text-red-600 font-medium ml-3">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { DashboardTemplate } from "../../templates/DashboardTemplate/DashboardTemplate";

// Replace with your API call function
const API_URL = "http://localhost:3000";

export const MovieCreatePage: React.FC = () => {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [year, setYear] = useState("");
  const [poster, setPoster] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!poster) return alert("Please select a poster image");

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("publishingYear", Number(year));
      formData.append("poster", poster);

      const token = localStorage.getItem("token");
      const res = await fetch(`${API_URL}/movies`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!res.ok) {
        const text = await res.text();
        throw new Error(text);
      }

      const movie = await res.json();
      console.log("Movie created:", movie);
      navigate("/movies"); // go back to movie list
    } catch (err) {
      console.error(err);
      alert("Error creating movie");
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardTemplate
      onLogout={() => {
        localStorage.removeItem("access_token");
        navigate("/");
      }}
    >
      <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
        <h2 className="text-xl font-bold mb-4">Create Movie</h2>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            className="border p-2 rounded"
          />
          <input
            type="number"
            placeholder="Publishing Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            required
            className="border p-2 rounded"
          />
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setPoster(e.target.files?.[0] || null)}
            required
            className="border p-2 rounded"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-blue-600 text-white p-2 rounded"
          >
            {loading ? "Uploading..." : "Create Movie"}
          </button>
        </form>
      </div>
    </DashboardTemplate>
  );
};

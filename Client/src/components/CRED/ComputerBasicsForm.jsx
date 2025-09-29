import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "http://localhost:5000/api/topics";

export default function ComputerBasicsForm() {
  
  const [formData, setFormData] = useState({
    Id: "",
    MainTitle: "",
    SectionTitle: "",
    Description: "",
    Question: "",
    Hint: "",
    ImagePath: "",
    ContentType: "",
    lab: "",
    SectionSubTitle: "",
    Level: ""
  });

  const [topics, setTopics] = useState([]);

  // Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // CREATE (Insert)
  const handleCreate = async () => {
    try {
      await axios.post(API_URL, formData);
      alert("Record created ✅");
      fetchTopics();
    } catch (err) {
      console.error(err);
      alert("Error inserting record ❌");
    }
  };

  // READ (Fetch all)
  const fetchTopics = async () => {
    try {
      const res = await axios.get(`${API_URL}/all`);
      setTopics(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  // UPDATE
  const handleUpdate = async () => {
    try {
      await axios.put(`${API_URL}/${formData.Id}`, formData);
      alert("Record updated ✅");
      fetchTopics();
    } catch (err) {
      console.error(err);
      alert("Error updating record ❌");
    }
  };

  // DELETE
  const handleDelete = async () => {
    try {
      await axios.delete(`${API_URL}/${formData.Id}`);
      alert("Record deleted ✅");
      fetchTopics();
    } catch (err) {
      console.error(err);
      alert("Error deleting record ❌");
    }
  };

  useEffect(() => {
    fetchTopics();
  }, []);

  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">ComputerBasics CRED Form</h1>

      {/* Form Inputs */}
      {Object.keys(formData).map((key) => (
        <div key={key} className="mb-3">
          <label className="block text-sm font-medium">{key}</label>
          <input
            type="text"
            name={key}
            value={formData[key]}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>
      ))}

      {/* Buttons */}
      <div className="flex gap-3">
        <button onClick={handleCreate} className="bg-green-500 text-white px-4 py-2 rounded">
          Create
        </button>
        <button onClick={handleUpdate} className="bg-blue-500 text-white px-4 py-2 rounded">
          Update
        </button>
        <button onClick={handleDelete} className="bg-red-500 text-white px-4 py-2 rounded">
          Delete
        </button>
      </div>

      {/* Records List */}
      <h2 className="text-xl font-semibold mt-6">Records</h2>
      <ul className="list-disc ml-6">
        {topics.map((t) => (
          <li
            key={t.Id}
            onClick={() => setFormData(t)}
            className="cursor-pointer hover:underline"
          >
            {t.Id} - {t.MainTitle}
          </li>
        ))}
      </ul>
    </div>
  );
}

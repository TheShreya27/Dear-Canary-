import React, { useState, useEffect } from 'react';
import api from '../api/axios';

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('self-care');
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  const categories = [
    { id: 'self-care', label: 'Self Care 🛁' },
    { id: 'medical', label: 'Medical 💊' },
    { id: 'exercise', label: 'Gentle Walk / Yoga 🧘' },
    { id: 'social', label: 'Reach Out / Family ☕' },
    { id: 'other', label: 'General / Baby 🍼' },
  ];

  const fetchTodos = async () => {
    try {
      const res = await api.get('/todos');
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    try {
      const res = await api.post('/todos', { title, description, category });
      setTodos([res.data, ...todos]);
      setTitle('');
      setDescription('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggle = async (id, currentVal) => {
    try {
      const res = await api.patch(`/todos/${id}`, { completed: !currentVal });
      setTodos(todos.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/todos/${id}`);
      setTodos(todos.filter((t) => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === 'completed') return t.completed;
    if (filter === 'pending') return !t.completed;
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-pink-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-3xl">🌸</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-1">Gentle Self-Care & To-Do List</h1>
          <p className="text-gray-500 text-sm mt-1">
            Tiny, manageable daily wins. Remember: getting out of bed or taking a sip of water is an achievement.
          </p>
        </div>
      </div>

      {/* New Todo Form */}
      <div className="bg-white rounded-3xl p-6 shadow-md border border-pink-100">
        <h2 className="text-lg font-bold text-gray-800 mb-4">Add a Gentle Task</h2>
        <form onSubmit={handleCreate} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <input
                type="text"
                placeholder="What can you do for yourself today? (e.g. 10 min warm bath)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-4 py-3 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/20 text-sm"
              />
            </div>
            <div>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-pink-200 focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/20 text-sm"
              >
                {categories.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              className="px-6 py-2.5 bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-90 text-white font-bold rounded-2xl shadow-md transition text-sm"
            >
              Add To-Do ✨
            </button>
          </div>
        </form>
      </div>

      {/* Filters and List */}
      <div className="bg-white rounded-3xl p-6 shadow-md border border-pink-100">
        <div className="flex justify-between items-center mb-6 border-b border-pink-100 pb-4">
          <h2 className="font-bold text-gray-800">Your Action Items</h2>
          <div className="flex gap-2 text-xs">
            {['all', 'pending', 'completed'].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1.5 rounded-xl font-bold uppercase transition ${
                  filter === f
                    ? 'bg-pink-500 text-white shadow-sm'
                    : 'bg-pink-50 text-gray-600 hover:bg-pink-100'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="text-center py-10 text-gray-400">Loading your tasks...</div>
        ) : filteredTodos.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <span className="text-4xl">🌿</span>
            <p className="mt-2 text-sm font-semibold">No tasks found here. Take a peaceful breath!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredTodos.map((todo) => (
              <div
                key={todo._id}
                className={`p-4 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                  todo.completed
                    ? 'bg-gray-50/70 border-gray-200 opacity-60'
                    : 'bg-white border-pink-100 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center space-x-3 flex-1 min-w-0">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => handleToggle(todo._id, todo.completed)}
                    className="w-5 h-5 rounded-lg text-pink-500 focus:ring-pink-400 border-gray-300 cursor-pointer"
                  />
                  <div className="truncate">
                    <span
                      className={`text-sm font-semibold text-gray-800 ${
                        todo.completed ? 'line-through text-gray-400' : ''
                      }`}
                    >
                      {todo.title}
                    </span>
                    <span className="ml-3 text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-pink-100 text-pink-700">
                      {todo.category}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => handleDelete(todo._id)}
                  className="text-gray-400 hover:text-red-500 transition text-xs font-bold p-1"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Todos;

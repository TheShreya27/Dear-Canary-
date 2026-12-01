import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { useAuth } from '../context/AuthContext';

const Community = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('');
  const [search, setSearch] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [postCategory, setPostCategory] = useState('story');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [showCreate, setShowCreate] = useState(false);
  const [activeCommentsPostId, setActiveCommentsPostId] = useState(null);
  const [commentsMap, setCommentsMap] = useState({});
  const [commentInput, setCommentInput] = useState('');

  const categories = [
    { id: '', label: 'All Stories 🌐' },
    { id: 'story', label: 'Personal Story 📖' },
    { id: 'tip', label: 'Helpful Tips 💡' },
    { id: 'milestone', label: 'Milestones 🌟' },
    { id: 'support', label: 'Need Support 🫂' },
    { id: 'question', label: 'Questions ❓' },
  ];

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (category) params.category = category;
      if (search) params.search = search;
      const res = await api.get('/community', { params });
      setPosts(res.data.posts || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [category]);

  const handleCreatePost = async (e) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    try {
      await api.post('/community', {
        title,
        content,
        category: postCategory,
        isAnonymous,
      });
      setTitle('');
      setContent('');
      setShowCreate(false);
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggleLike = async (postId) => {
    try {
      const res = await api.post(`/community/${postId}/like`);
      setPosts(
        posts.map((p) =>
          p._id === postId
            ? { ...p, likeCount: res.data.likeCount }
            : p
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  const toggleComments = async (postId) => {
    if (activeCommentsPostId === postId) {
      setActiveCommentsPostId(null);
      return;
    }
    setActiveCommentsPostId(postId);
    try {
      const res = await api.get(`/community/${postId}/comments`);
      setCommentsMap((prev) => ({ ...prev, [postId]: res.data }));
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddComment = async (postId) => {
    if (!commentInput.trim()) return;
    try {
      const res = await api.post(`/community/${postId}/comments`, {
        content: commentInput,
        isAnonymous: false,
      });
      setCommentsMap((prev) => ({
        ...prev,
        [postId]: [...(prev[postId] || []), res.data],
      }));
      setCommentInput('');
      setPosts(
        posts.map((p) =>
          p._id === postId ? { ...p, commentCount: (p.commentCount || 0) + 1 } : p
        )
      );
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8">
      {/* Header */}
      <div className="bg-white rounded-3xl p-8 shadow-md border border-pink-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="text-3xl">🕊️</span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-800 mt-1">Canary Mothers' Circle</h1>
          <p className="text-gray-500 text-sm mt-1">
            A supportive space to share lived experiences, breakthroughs, and healing journeys worldwide.
          </p>
        </div>
        <button
          onClick={() => setShowCreate(!showCreate)}
          className="px-6 py-3 bg-gradient-to-r from-pink-500 to-purple-500 hover:opacity-90 text-white font-bold rounded-2xl shadow-md transition text-sm flex-shrink-0"
        >
          {showCreate ? 'Close Form' : '✍️ Share Your Story'}
        </button>
      </div>

      {/* Create Post Card */}
      {showCreate && (
        <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-lg border border-pink-200">
          <h2 className="text-lg font-bold text-gray-800 mb-4">Write to the Community</h2>
          <form onSubmit={handleCreatePost} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Title</label>
              <input
                type="text"
                required
                placeholder="Give your thought or story a gentle title..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-pink-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/20"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Category</label>
                <select
                  value={postCategory}
                  onChange={(e) => setPostCategory(e.target.value)}
                  className="w-full px-4 py-3 rounded-2xl border border-pink-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/20"
                >
                  <option value="story">Personal Story 📖</option>
                  <option value="tip">Tips & Self-Care 💡</option>
                  <option value="milestone">Milestone / Healing 🌟</option>
                  <option value="support">Seeking Encouragement 🫂</option>
                  <option value="question">Question ❓</option>
                </select>
              </div>

              <div className="flex items-center space-x-2 pt-6">
                <input
                  type="checkbox"
                  id="anon"
                  checked={isAnonymous}
                  onChange={(e) => setIsAnonymous(e.target.checked)}
                  className="w-5 h-5 rounded text-pink-500 cursor-pointer"
                />
                <label htmlFor="anon" className="text-sm font-semibold text-gray-700 cursor-pointer">
                  Post Anonymously (Hide your name) 🎭
                </label>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 uppercase mb-1">Your Story</label>
              <textarea
                rows={4}
                required
                placeholder="Share your feelings, what helped you through tough days, or words of encouragement for other moms..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-pink-200 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 bg-pink-50/20"
              ></textarea>
            </div>

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-8 py-3 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-2xl shadow-md transition text-sm"
              >
                Publish Story 💌
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Category Pills & Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {categories.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition ${
                category === c.id
                  ? 'bg-pink-500 text-white shadow-sm'
                  : 'bg-white text-gray-600 border border-pink-100 hover:bg-pink-50'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="w-full sm:w-64">
          <input
            type="text"
            placeholder="Search stories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && fetchPosts()}
            className="w-full px-4 py-2 rounded-2xl border border-pink-200 text-xs focus:outline-none focus:ring-2 focus:ring-pink-400 bg-white"
          />
        </div>
      </div>

      {/* Posts Feed */}
      {loading ? (
        <div className="text-center py-20 text-gray-400">Loading inspiring stories...</div>
      ) : posts.length === 0 ? (
        <div className="bg-white rounded-3xl p-12 text-center border border-pink-100">
          <span className="text-4xl">🌱</span>
          <p className="mt-2 text-gray-500 font-semibold">No stories in this section yet. Be the first to share!</p>
        </div>
      ) : (
        <div className="space-y-6">
          {posts.map((post) => (
            <div
              key={post._id}
              className="bg-white rounded-3xl p-6 sm:p-8 shadow-md border border-pink-100 hover:shadow-lg transition space-y-4"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-full bg-pink-100 flex items-center justify-center text-lg">
                    {post.isAnonymous ? '🎭' : '🌸'}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-gray-800">
                      {post.isAnonymous ? 'Anonymous Sister' : post.author?.name || 'Community Member'}
                    </h4>
                    <span className="text-[10px] text-gray-400">
                      {new Date(post.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                    </span>
                  </div>
                </div>

                <span className="text-[11px] font-bold uppercase px-3 py-1 rounded-full bg-pink-50 text-pink-700">
                  {post.category}
                </span>
              </div>

              <div>
                <h3 className="text-lg font-bold text-gray-800">{post.title}</h3>
                <p className="text-sm text-gray-600 mt-2 leading-relaxed whitespace-pre-line">{post.content}</p>
              </div>

              <div className="pt-4 border-t border-pink-50 flex items-center gap-6 text-xs text-gray-500 font-semibold">
                <button
                  onClick={() => handleToggleLike(post._id)}
                  className="flex items-center gap-1.5 hover:text-pink-600 transition"
                >
                  <span>❤️</span> {post.likeCount || 0} Likes
                </button>

                <button
                  onClick={() => toggleComments(post._id)}
                  className="flex items-center gap-1.5 hover:text-purple-600 transition"
                >
                  <span>💬</span> {post.commentCount || 0} Comments
                </button>
              </div>

              {/* Comments Section */}
              {activeCommentsPostId === post._id && (
                <div className="mt-4 pt-4 border-t border-pink-100 space-y-3 bg-pink-50/20 p-4 rounded-2xl">
                  <div className="space-y-2">
                    {(commentsMap[post._id] || []).length === 0 ? (
                      <p className="text-xs text-gray-400 italic">No comments yet. Leave a kind word!</p>
                    ) : (
                      commentsMap[post._id].map((c) => (
                        <div key={c._id} className="p-2.5 bg-white rounded-xl border border-pink-100 text-xs">
                          <span className="font-bold text-gray-800">{c.author?.name || 'Anonymous'}: </span>
                          <span className="text-gray-600">{c.content}</span>
                        </div>
                      ))
                    )}
                  </div>

                  <div className="flex gap-2 pt-2">
                    <input
                      type="text"
                      placeholder="Write an encouraging comment..."
                      value={commentInput}
                      onChange={(e) => setCommentInput(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl border border-pink-200 text-xs focus:outline-none focus:ring-2 focus:ring-pink-400 bg-white"
                    />
                    <button
                      onClick={() => handleAddComment(post._id)}
                      className="px-4 py-2 bg-pink-500 text-white rounded-xl text-xs font-bold hover:bg-pink-600 transition"
                    >
                      Post
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Community;

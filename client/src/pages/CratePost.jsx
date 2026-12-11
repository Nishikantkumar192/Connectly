
import { useState } from "react";

const Post = () => {
  const [postText, setPostText] = useState("");
  const [image, setImage] = useState(null);
  const [posts, setPosts] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      username: "@rahul_dev",
      time: "2 hours ago",
      avatar: "https://i.pravatar.cc/150?img=12",
      content:
        "Just completed my new React project! Learning something new every day. 🚀",
      image: null,
      likes: 24,
      comments: 8,
      liked: false,
    },
    {
      id: 2,
      name: "Priya Singh",
      username: "@priya_codes",
      time: "5 hours ago",
      avatar: "https://i.pravatar.cc/150?img=47",
      content:
        "Consistency is the key to becoming a better developer. Keep building, keep learning! 💻",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900",
      likes: 56,
      comments: 12,
      liked: false,
    },
  ]);

  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      setImage({
        file,
        preview: URL.createObjectURL(file),
      });
    }
  };

  const handlePost = () => {
    if (!postText.trim() && !image) return;

    const newPost = {
      id: Date.now(),
      name: "Nishikant Kumar",
      username: "@nishikant",
      time: "Just now",
      avatar: "https://i.pravatar.cc/150?img=11",
      content: postText,
      image: image?.preview || null,
      likes: 0,
      comments: 0,
      liked: false,
    };

    setPosts((prev) => [newPost, ...prev]);
    setPostText("");
    setImage(null);
  };

  const handleLike = (postId) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === postId
          ? {
              ...post,
              liked: !post.liked,
              likes: post.liked ? post.likes - 1 : post.likes + 1,
            }
          : post
      )
    );
  };

  return (
    <div className="min-h-screen bg-[#0b1220] text-white">

      {/* Main Layout */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-4 gap-7">

        {/* Left Sidebar */}
        <aside className="hidden lg:block">
          <div className="bg-[#101827] border border-gray-800 rounded-2xl p-5 sticky top-8">

            <div className="flex items-center gap-3 mb-7">
              <img
                src="https://i.pravatar.cc/150?img=11"
                alt="Profile"
                className="w-12 h-12 rounded-full object-cover"
              />

              <div>
                <h3 className="font-semibold">Nishikant Kumar</h3>
                <p className="text-gray-400 text-sm">@nishikant</p>
              </div>
            </div>

            <nav className="space-y-2">
              {[
                ["🏠", "Home"],
                ["👤", "Profile"],
                ["👥", "Connections"],
                ["💬", "Messages"],
                ["🔔", "Notifications"],
                ["⚙️", "Settings"],
              ].map(([icon, label]) => (
                <button
                  key={label}
                  className="w-full flex items-center gap-4 p-3 rounded-xl text-gray-300 hover:bg-[#1b2638] hover:text-indigo-400 transition"
                >
                  <span>{icon}</span>
                  {label}
                </button>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main Feed */}
        <main className="lg:col-span-2 space-y-6">

          <div>
            <h1 className="text-2xl font-bold">Your Feed</h1>
            <p className="text-gray-400 text-sm mt-1">
              Share your thoughts with the community.
            </p>
          </div>

          {/* Create Post */}
          <div className="bg-[#101827] border border-gray-800 rounded-2xl p-5">

            <div className="flex gap-3">
              <img
                src="https://i.pravatar.cc/150?img=11"
                alt="Profile"
                className="w-11 h-11 rounded-full object-cover"
              />

              <textarea
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                placeholder="What's happening in your world?"
                rows="3"
                className="w-full bg-[#1b2638] rounded-xl p-4 text-white resize-none outline-none border border-transparent focus:border-indigo-500 placeholder:text-gray-500"
              />
            </div>

            {/* Image Preview */}
            {image && (
              <div className="relative mt-4">
                <img
                  src={image.preview}
                  alt="Post preview"
                  className="w-full max-h-72 object-cover rounded-xl"
                />

                <button
                  onClick={() => {
                    URL.revokeObjectURL(image.preview);
                    setImage(null);
                  }}
                  className="absolute top-2 right-2 bg-black/70 rounded-full w-8 h-8"
                >
                  ✕
                </button>
              </div>
            )}

            <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-800">

              <label className="flex items-center gap-2 text-gray-400 hover:text-indigo-400 cursor-pointer transition">
                <span className="text-xl">📷</span>
                <span className="text-sm">Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImage}
                  className="hidden"
                />
              </label>

              <button
                onClick={handlePost}
                disabled={!postText.trim() && !image}
                className="bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 disabled:cursor-not-allowed px-7 py-2.5 rounded-xl font-semibold transition"
              >
                Post
              </button>

            </div>
          </div>

          {/* Posts */}
          {posts.map((post) => (
            <article
              key={post.id}
              className="bg-[#101827] border border-gray-800 rounded-2xl p-5"
            >

              {/* User Information */}
              <div className="flex items-center justify-between mb-4">

                <div className="flex items-center gap-3">
                  <img
                    src={post.avatar}
                    alt={post.name}
                    className="w-11 h-11 rounded-full object-cover"
                  />

                  <div>
                    <h3 className="font-semibold">{post.name}</h3>
                    <p className="text-gray-400 text-xs">
                      {post.username} · {post.time}
                    </p>
                  </div>
                </div>

                <button className="text-gray-400 hover:text-white text-xl">
                  ⋯
                </button>
              </div>

              {/* Post Content */}
              {post.content && (
                <p className="text-gray-200 leading-relaxed mb-4 whitespace-pre-wrap">
                  {post.content}
                </p>
              )}

              {/* Post Image */}
              {post.image && (
                <img
                  src={post.image}
                  alt="Post"
                  className="w-full max-h-[450px] object-cover rounded-xl mb-4"
                />
              )}

              {/* Like and Comment Count */}
              <div className="flex justify-between text-gray-400 text-sm py-3 border-b border-gray-800">
                <span>❤️ {post.likes} likes</span>
                <span>{post.comments} comments</span>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-3 gap-2 pt-3">

                <button
                  onClick={() => handleLike(post.id)}
                  className={`py-2 rounded-lg transition ${
                    post.liked
                      ? "text-red-400 bg-red-400/10"
                      : "text-gray-400 hover:bg-[#1b2638]"
                  }`}
                >
                  ❤️ Like
                </button>

                <button className="py-2 rounded-lg text-gray-400 hover:bg-[#1b2638] transition">
                  💬 Comment
                </button>

                <button className="py-2 rounded-lg text-gray-400 hover:bg-[#1b2638] transition">
                  ↗ Share
                </button>

              </div>
            </article>
          ))}

        </main>

        {/* Right Sidebar */}
        <aside className="hidden lg:block space-y-6">

          <div className="bg-[#101827] border border-gray-800 rounded-2xl p-5">
            <h3 className="font-bold text-lg mb-4">
              Trending Topics
            </h3>

            {[
              ["#ReactJS", "2.4k posts"],
              ["#WebDevelopment", "1.8k posts"],
              ["#JavaScript", "1.2k posts"],
              ["#OpenSource", "950 posts"],
            ].map(([topic, count]) => (
              <div
                key={topic}
                className="py-3 border-b border-gray-800 last:border-0"
              >
                <p className="text-indigo-400 font-semibold">{topic}</p>
                <p className="text-gray-500 text-xs mt-1">{count}</p>
              </div>
            ))}
          </div>

          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-5">
            <h3 className="font-bold text-lg mb-2">
              Stay Connected!
            </h3>

            <p className="text-indigo-100 text-sm leading-relaxed">
              Connect with developers, share your knowledge, and grow
              your professional network.
            </p>
          </div>

        </aside>

      </div>
    </div>
  );
};

export default Post;


import { useEffect, useState } from "react";

const CreatePost = () => {
  const [content, setContent] = useState("");
  const [images, setImages] = useState([]);
  const [visibility, setVisibility] = useState("Public");

  useEffect(() => {
    return () => {
      images.forEach((image) => URL.revokeObjectURL(image.preview));
    };
  }, [images]);

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files || []);

    const newImages = files
      .filter((file) => file.type.startsWith("image/"))
      .map((file) => ({
        file,
        preview: URL.createObjectURL(file),
      }));

    setImages((prev) => [...prev, ...newImages]);
    e.target.value = "";
  };

  const removeImage = (index) => {
    setImages((prev) => {
      URL.revokeObjectURL(prev[index].preview);
      return prev.filter((_, i) => i !== index);
    });
  };

  const handlePublish = (e) => {
    e.preventDefault();

    const postData = {
      content,
      images: images.map((image) => image.file),
      visibility,
    };

    console.log("Post Data:", postData);

    // API integration will be added later.
  };

  const canPublish = content.trim() || images.length > 0;

  return (
    <div className="min-h-screen bg-[#0b1220] text-white px-4 py-10">
      <div className="max-w-2xl mx-auto">

        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Create Post
          </h1>
          <p className="text-gray-400 mt-2">
            Share your thoughts and moments with your connections.
          </p>
        </div>

        <form
          onSubmit={handlePublish}
          className="bg-[#101827] border border-gray-800 rounded-2xl p-5 sm:p-7 shadow-xl"
        >

          {/* Profile section */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-lg">
              U
            </div>

            <div>
              <h3 className="font-semibold">Your Name</h3>

              <select
                value={visibility}
                onChange={(e) => setVisibility(e.target.value)}
                className="mt-1 bg-[#1c293b] text-gray-300 text-xs rounded-md px-2 py-1 outline-none"
              >
                <option value="Public">🌍 Public</option>
                <option value="Connections">👥 Connections</option>
                <option value="Only me">🔒 Only me</option>
              </select>
            </div>
          </div>

          {/* Post content */}
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What would you like to share?"
            rows={7}
            className="w-full bg-transparent text-white text-lg resize-none outline-none placeholder-gray-500"
          />

          {/* Image previews */}
          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-3 my-5">
              {images.map((image, index) => (
                <div
                  key={image.preview}
                  className="relative group"
                >
                  <img
                    src={image.preview}
                    alt="Post preview"
                    className="w-full h-44 object-cover rounded-xl"
                  />

                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute top-2 right-2 bg-black/70 text-white rounded-full w-8 h-8 hover:bg-red-600"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}

          {/* Upload section */}
          <div className="border border-gray-700 rounded-xl p-4 flex items-center justify-between gap-3">
            <div>
              <p className="font-medium text-sm">
                Add to your post
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Share photos with your connections
              </p>
            </div>

            <label className="cursor-pointer bg-[#1c293b] hover:bg-[#26364d] px-4 py-2 rounded-lg text-sm text-indigo-400 transition">
              + Photos
              <input
                type="file"
                accept="image/*"
                multiple
                hidden
                onChange={handleImageUpload}
              />
            </label>
          </div>

          {/* Publish */}
          <button
            type="submit"
            disabled={!canPublish}
            className="w-full mt-6 py-3 rounded-xl font-semibold bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed transition"
          >
            Publish Post
          </button>

        </form>
      </div>
    </div>
  );
};

export default CreatePost;

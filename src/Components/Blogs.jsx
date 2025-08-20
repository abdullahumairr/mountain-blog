import React from "react";
import { useNavigate } from "react-router-dom";

function Blogs({ posts, selectedTag }) {
  const navigate = useNavigate();

  // Filter posts based on selected tag
  const filteredPosts = selectedTag
    ? posts.filter((post) =>
        post.tag.toLowerCase().includes(selectedTag.toLowerCase())
      )
    : posts;

  // Remove the first post since it's shown in IntroPost
  const remainingPosts = filteredPosts.slice(1);

  return (
    <div className="px-6 md:px-80 mt-10">
      <div className="mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
          Latest Stories
        </h2>
        <div className="h-1 w-20 bg-red-500 rounded"></div>
      </div>

      {remainingPosts.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">
            {selectedTag
              ? `No posts found for "${selectedTag}"`
              : "No posts available"}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {remainingPosts.map((post) => (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl 
              transition-all duration-300 cursor-pointer group overflow-hidden"
              onClick={() => navigate(`/blog-detail/${post.id}`)}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 
                  transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <span
                    className="bg-red-500 text-white px-2 py-1 
                  rounded-full text-xs font-medium"
                  >
                    {post.tag}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3
                  className="font-bold text-gray-800 text-lg mb-3 
                line-clamp-2 group-hover:text-red-500 transition-colors duration-200"
                >
                  {post.title}
                </h3>
                <p
                  className="text-gray-600 text-sm leading-relaxed 
                line-clamp-3 mb-4"
                >
                  {post.desc}
                </p>
                <button
                  className="text-red-500 hover:text-red-600 font-medium 
                  text-sm transition-colors duration-200 flex items-center group"
                  onClick={(e) => {
                    e.stopPropagation();
                    navigate(`/blog-detail/${post.id}`);
                  }}
                >
                  Read More
                  <svg
                    className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Blogs;

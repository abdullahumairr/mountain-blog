import React from "react";
import { useNavigate } from "react-router-dom";

function IntroPost({ post }) {
  const navigate = useNavigate();

  if (!post) return null;

  return (
    <div className="px-6 md:px-80 mt-10">
      <div
        className="grid grid-cols-1 md:grid-cols-2 gap-8 
        bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl 
        transition-shadow duration-300 cursor-pointer"
        onClick={() => navigate(`/blog-detail/${post.id}`)}
      >
        {/* Image Section */}
        <div className="relative h-64 md:h-full">
          <img
            src={post.coverImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 left-4">
            <span className="bg-red-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              {post.tag}
            </span>
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 md:p-8 flex flex-col justify-center">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 leading-tight">
            {post.title}
          </h2>
          <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6 line-clamp-3">
            {post.desc}
          </p>
          <button
            className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 
            rounded-lg font-medium transition-colors duration-200 self-start
            shadow-md hover:shadow-lg"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/blog-detail/${post.id}`);
            }}
          >
            Read More
          </button>
        </div>
      </div>
    </div>
  );
}

export default IntroPost;

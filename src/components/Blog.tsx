/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from "react";
import { BLOG_POSTS } from "../data";
import { Clock, Calendar, ChevronRight, X, BookOpen, Share2 } from "lucide-react";
import { BlogPost } from "../types";

export default function Blog() {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);

  return (
    <section id="blog-section" className="py-24 bg-white relative overflow-hidden border-t border-gray-150">
      <div className="absolute right-0 bottom-0 w-96 h-96 bg-blue-100/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-16">
          <div>
            <span className="text-xs font-bold font-mono uppercase tracking-[0.2em] text-primary px-3.5 py-1.5 bg-blue-50 border border-blue-100 rounded-full">
              SenWorx intelligence database
            </span>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-extrabold font-display text-gray-905 tracking-tight leading-tight">
              Latest Industry 4.0 Insights
            </h2>
          </div>
          <p className="mt-4 md:mt-0 max-w-sm text-gray-500 text-sm leading-relaxed">
            Stay up to date with deep technical guides, operational engineering standards, and real-time SCADA integration frameworks.
          </p>
        </div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post) => (
            <article 
              key={post.id}
              className="relative bg-white border border-gray-150 rounded-xl overflow-hidden hover:border-primary/20 hover:shadow-md hover:translate-y-[-2px] transition-all duration-300 group flex flex-col justify-between shadow-xs"
            >
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 bg-blue-50 border border-blue-105 text-primary rounded font-bold">
                    {post.category}
                  </span>
                  <div className="flex items-center gap-1 text-[10px] text-gray-400 font-mono font-bold">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{post.readTime}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="text-base sm:text-lg font-bold text-gray-900 group-hover:text-primary transition-colors duration-200 line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed font-sans line-clamp-3">
                    {post.summary}
                  </p>
                </div>
              </div>

              {/* Bottom footer bar info */}
              <div className="p-6 pt-0 border-t border-gray-100 flex items-center justify-between">
                <span className="text-[10px] text-gray-400 font-mono tracking-wider font-semibold">
                  {post.date}
                </span>
                
                <button 
                  onClick={() => setSelectedPost(post)}
                  className="text-xs font-bold text-primary uppercase tracking-wider flex items-center gap-1 group-hover:text-secondary transition-colors cursor-pointer"
                >
                  Read Article <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>

            </article>
          ))}
        </div>

      </div>

      {/* Exquisite Full Post Reader Modal */}
      {selectedPost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-950/40 backdrop-blur-md animate-fade-in">
          <div className="bg-white border border-gray-200 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto industrial-scrollbar shadow-2xl relative p-6 sm:p-8">
            
            {/* Top Close Button */}
            <button 
              onClick={() => setSelectedPost(null)}
              className="absolute top-4 right-4 p-2 bg-gray-50 hover:bg-gray-100 rounded-full text-gray-500 hover:text-gray-900 border border-gray-200 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header info */}
            <div className="space-y-4 text-left">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono tracking-widest uppercase px-2 py-0.5 bg-blue-50 border border-blue-105 text-primary rounded font-bold">
                  {selectedPost.category}
                </span>
                <span className="text-xs text-gray-500">&bull; {selectedPost.readTime}</span>
                <span className="text-xs text-gray-500">&bull; {selectedPost.date}</span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold font-display text-gray-900 leading-tight">
                {selectedPost.title}
              </h3>
            </div>

            {/* Body content */}
            <div className="mt-6 pt-6 border-t border-gray-150 text-gray-700 text-sm leading-relaxed space-y-4 font-sans text-left">
              <p className="font-semibold text-gray-800">
                {selectedPost.summary}
              </p>
              <p className="whitespace-pre-line text-gray-600">
                {selectedPost.content}
              </p>
              
              <div className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-8">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-primary" />
                  <span className="text-xs text-gray-500 font-medium">Want to implement this strategy?</span>
                </div>
                <button 
                  onClick={() => {
                    setSelectedPost(null);
                    const cForm = document.getElementById("contact-section");
                    if (cForm) {
                      cForm.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                  className="px-3.5 py-1.5 bg-blue-50 border border-blue-150 text-[10px] font-bold text-primary uppercase tracking-widest hover:bg-primary hover:text-white rounded transition-all cursor-pointer"
                >
                  Consult an Expert &rarr;
                </button>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}

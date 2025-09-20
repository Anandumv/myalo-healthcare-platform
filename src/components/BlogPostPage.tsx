import React from 'react';
import { Calendar, Clock, User, ArrowLeft, Tag, Share2, BookOpen } from 'lucide-react';
import Button from './Button';
import AnimatedSection from './AnimatedSection';

interface BlogPost {
  id: number;
  title: string;
  content: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
}

interface BlogPostPageProps {
  post: BlogPost;
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ post }) => {
  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-gray-50">
      {/* Back to Blog */}
      <div className="bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 py-4">
          <button
            onClick={() => window.history.back()}
            className="flex items-center text-logo-blue hover:text-blue-600 transition-colors font-medium"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Blog
          </button>
        </div>
      </div>

      {/* Article Header */}
      <AnimatedSection className="py-8 sm:py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            {/* Category Badge */}
            <div className="text-center mb-6">
              <div className="inline-flex items-center px-4 py-2 bg-logo-blue/10 rounded-full">
                <Tag size={16} className="text-logo-blue mr-2" />
                <span className="text-logo-blue text-sm font-semibold uppercase tracking-wide">{post.category}</span>
              </div>
            </div>

            {/* Title */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-8 text-gray-900 leading-tight text-center max-w-4xl mx-auto">
              {post.title}
            </h1>

            {/* Author Info & Meta */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-8 pb-8 border-b border-gray-200">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-logo-blue rounded-full flex items-center justify-center mr-4">
                  <User size={20} className="text-white" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{post.author}</p>
                  <p className="text-sm text-gray-600">Clinical Expert</p>
                </div>
              </div>
              
              <div className="flex items-center gap-6 text-gray-600">
                <div className="flex items-center">
                  <Calendar size={16} className="mr-2 text-logo-purple" />
                  <span className="text-sm">{post.date}</span>
                </div>
                <div className="flex items-center">
                  <Clock size={16} className="mr-2 text-logo-red" />
                  <span className="text-sm">{post.readTime}</span>
                </div>
                <div className="flex items-center">
                  <BookOpen size={16} className="mr-2 text-logo-blue" />
                  <span className="text-sm">Expert Article</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Featured Image */}
      <AnimatedSection className="pb-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-5xl mx-auto">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img 
                src={post.image} 
                alt={post.title}
                className="w-full h-64 sm:h-80 lg:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Article Content */}
      <AnimatedSection className="pb-12 sm:pb-16">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg p-8 sm:p-12">
              {/* Article Body */}
              <div className="prose prose-lg prose-blue max-w-none">
                <div 
                  className="text-gray-800 leading-relaxed article-content"
                  dangerouslySetInnerHTML={{ __html: post.content }}
                />
              </div>

              {/* Article Footer */}
              <div className="mt-12 pt-8 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="flex items-center">
                    <div className="w-10 h-10 bg-logo-blue rounded-full flex items-center justify-center mr-3">
                      <User size={16} className="text-white" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{post.author}</p>
                      <p className="text-sm text-gray-600">Clinical Expert at Myalo Behavioral Health</p>
                    </div>
                  </div>
                  
                  <Button variant="outline" className="border-logo-blue text-logo-blue hover:bg-blue-50">
                    <Share2 size={16} className="mr-2" />
                    Share Article
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Related Articles */}
      <AnimatedSection className="py-12 sm:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h3 className="text-2xl font-bold mb-8 text-gray-800">Continue Your Learning Journey</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-logo-purple/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="text-logo-purple" size={24} />
                </div>
                <h4 className="font-bold text-gray-800 mb-2">Explore All Articles</h4>
                <p className="text-gray-600 text-sm mb-4">Discover more expert insights on mental health topics</p>
                <a href="/blog">
                  <Button variant="outline" className="w-full border-logo-purple text-logo-purple hover:bg-purple-50">
                    View All Articles
                  </Button>
                </a>
              </div>
              
              <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-shadow">
                <div className="w-12 h-12 bg-logo-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <User className="text-logo-red" size={24} />
                </div>
                <h4 className="font-bold text-gray-800 mb-2">Get Expert Care</h4>
                <p className="text-gray-600 text-sm mb-4">Connect with our licensed mental health professionals</p>
                <a href="/screening">
                  <Button className="w-full bg-logo-red text-white hover:bg-red-600">
                    Start Assessment
                  </Button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Custom Styles for Article Content */}
      <style jsx>{`
        .article-content h2 {
          color: #4169e1;
          font-size: 1.875rem;
          font-weight: 700;
          margin-top: 2rem;
          margin-bottom: 1rem;
          border-bottom: 3px solid #4169e1;
          padding-bottom: 0.5rem;
        }
        
        .article-content h3 {
          color: #9e00b5;
          font-size: 1.5rem;
          font-weight: 600;
          margin-top: 1.5rem;
          margin-bottom: 0.75rem;
        }
        
        .article-content h4 {
          color: #ff0000;
          font-size: 1.25rem;
          font-weight: 600;
          margin-top: 1.25rem;
          margin-bottom: 0.5rem;
        }
        
        .article-content p {
          margin-bottom: 1.25rem;
          line-height: 1.75;
          color: #374151;
        }
        
        .article-content ul {
          margin: 1.5rem 0;
          padding-left: 1.5rem;
        }
        
        .article-content li {
          margin-bottom: 0.75rem;
          color: #374151;
          position: relative;
        }
        
        .article-content li::marker {
          color: #4169e1;
          font-weight: bold;
        }
        
        .article-content strong {
          color: #1f2937;
          font-weight: 600;
        }
      `}</style>
    </div>
  );
};

export default BlogPostPage;
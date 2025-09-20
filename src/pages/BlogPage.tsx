import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import Button from '../components/Button';
import { Calendar, Clock, User, ArrowRight, Tag } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  readTime: string;
  image: string;
  category: string;
  featured?: boolean;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Starting ADHD Therapy: Evidence-Based Approaches at Myalo Behavioral Health",
    excerpt: "Attention-Deficit/Hyperactivity Disorder (ADHD) is one of the most commonly diagnosed neurodevelopmental conditions. Learn about our comprehensive, evidence-based approach to ADHD diagnosis and treatment using DSM-5 criteria and multi-modal interventions.",
    author: "Dr. Sarah Thompson",
    date: "March 18, 2024",
    readTime: "10 min read",
    image: "https://images.pexels.com/photos/3771074/pexels-photo-3771074.jpeg",
    category: "ADHD",
    featured: true
  },
  {
    id: 2,
    title: "Understanding ADHD in Adults: Signs, Symptoms, and Solutions",
    excerpt: "Adult ADHD affects millions of Canadians, yet many remain undiagnosed. Learn to recognize the subtle signs that distinguish adult ADHD from everyday stress, and discover evidence-based treatment approaches that can transform your daily life and productivity.",
    author: "Dr. Sarah Thompson",
    date: "March 15, 2024",
    readTime: "8 min read",
    image: "https://images.pexels.com/photos/3771074/pexels-photo-3771074.jpeg",
    category: "ADHD"
  },
  {
    id: 3,
    title: "The Role of AI in Modern Mental Health Care",
    excerpt: "Artificial intelligence is revolutionizing mental health assessments and treatment planning. Explore how AI-powered platforms like Myalo are making mental healthcare more accessible, accurate, and personalized for Canadian patients.",
    author: "Dr. Michael Chen",
    date: "March 12, 2024",
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg",
    category: "Technology"
  },
  {
    id: 4,
    title: "Beginning Therapy for Generalized Anxiety Disorder (GAD): An Evidence-Based Approach at Myalo Behavioral Health",
    excerpt: "Generalized Anxiety Disorder (GAD) is a common yet often misunderstood mental health condition that affects millions of people worldwide. Learn about our structured, evidence-based approach to identify, diagnose, and treat GAD using DSM-5 criteria and proven therapeutic interventions.",
    author: "Dr. Emily Rodriguez",
    date: "March 14, 2024",
    readTime: "9 min read",
    image: "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg",
    category: "Anxiety"
  },
  {
    id: 5,
    title: "Managing Anxiety in the Workplace: A Professional's Guide",
    excerpt: "Workplace anxiety affects 1 in 4 Canadian professionals. Learn practical, evidence-based strategies for managing anxiety symptoms during work hours, creating healthy boundaries, and building resilience in high-pressure environments.",
    author: "Dr. Emily Rodriguez",
    date: "March 8, 2024",
    readTime: "7 min read",
    image: "https://images.pexels.com/photos/3760263/pexels-photo-3760263.jpeg",
    category: "Anxiety"
  },
  {
    id: 6,
    title: "Breaking the Stigma: Mental Health in Canadian Workplaces",
    excerpt: "Despite progress, mental health stigma persists in Canadian workplaces. Discover how progressive companies are creating supportive environments and learn actionable steps to advocate for mental health awareness in your organization.",
    author: "Dr. Jennifer Park",
    date: "March 5, 2024",
    readTime: "5 min read",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
    category: "Workplace"
  },
  {
    id: 7,
    title: "Depression Screening: When to Seek Professional Help",
    excerpt: "Understanding the difference between temporary sadness and clinical depression can be life-changing. Learn about the warning signs, screening tools, and when it's time to reach out for professional mental health support.",
    author: "Dr. Robert Kim",
    date: "March 1, 2024",
    readTime: "6 min read",
    image: "https://images.pexels.com/photos/3807738/pexels-photo-3807738.jpeg",
    category: "Depression"
  },
  {
    id: 8,
    title: "Cognitive Behavioral Therapy: Your Guide to CBT Techniques",
    excerpt: "CBT is one of the most effective treatments for anxiety and depression. Explore practical CBT techniques you can start using today, understand how therapy works, and learn what to expect from your first session.",
    author: "Dr. Lisa Wong",
    date: "February 28, 2024",
    readTime: "9 min read",
    image: "https://images.pexels.com/photos/4101143/pexels-photo-4101143.jpeg",
    category: "Therapy"
  }
];


const BlogPage: React.FC = () => {

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="pt-20 sm:pt-24 pb-12 sm:pb-16 bg-white">
      {/* Hero Section */}
      <AnimatedSection className="bg-white py-12 sm:py-16 lg:py-20">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4 sm:mb-6">
            Myalo Health Blog
          </h1>
          <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto mb-6 sm:mb-8">
            Expert insights, research-backed advice, and practical guidance on ADHD, Depression, Anxiety, Addiction treatment, medication tapering, and the latest in AI-powered healthcare innovation.
          </p>
        </div>
      </AnimatedSection>

      {/* Featured Article */}
      {featuredPost && (
        <AnimatedSection className="py-12 sm:py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="max-w-4xl mx-auto">
              <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="relative">
                    <img 
                      src={featuredPost.image} 
                      alt={featuredPost.title}
                      className="w-full h-64 sm:h-80 lg:h-full object-cover"
                    />
                    <div className="absolute top-4 left-4">
                      <span className="bg-gradient-to-r from-secondary-500 to-primary-500 text-white px-3 py-1 rounded-full text-xs font-medium">
                        Featured
                      </span>
                    </div>
                  </div>
                  <div className="p-6 sm:p-8 flex flex-col justify-center">
                    <div className="flex items-center mb-3">
                      <Tag size={16} className="text-accent-500 mr-2" />
                      <span className="text-accent-500 text-sm font-medium">{featuredPost.category}</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold mb-4 hover:text-secondary-500 transition-colors">
                      <a href={`/blog/${featuredPost.id}`} onClick={(e) => {
                        e.preventDefault();
                        window.location.href = `/blog/${featuredPost.id}`;
                      }}>{featuredPost.title}</a>
                    </h2>
                    <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base leading-relaxed">
                      {featuredPost.excerpt}
                    </p>
                    <div className="flex flex-wrap items-center text-xs sm:text-sm text-gray-500 mb-4 sm:mb-6 gap-3 sm:gap-4">
                      <div className="flex items-center">
                        <User size={14} className="mr-1" />
                        <span>{featuredPost.author}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar size={14} className="mr-1" />
                        <span>{featuredPost.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock size={14} className="mr-1" />
                        <span>{featuredPost.readTime}</span>
                      </div>
                    </div>
                    <Button className="w-full sm:w-auto group">
                      <a href={`/blog/${featuredPost.id}`} onClick={(e) => {
                        e.preventDefault();
                        window.location.href = `/blog/${featuredPost.id}`;
                      }} className="block w-full">
                        Read Full Article
                      </a>
                      <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      )}

      {/* Blog Grid */}
      <AnimatedSection className="pb-12 sm:pb-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {regularPosts.map((post) => (
                <article key={post.id} className="bg-white rounded-xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 overflow-hidden group">
                  <div className="relative overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title}
                      className="w-full h-40 sm:h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3">
                      <span className="bg-white/90 backdrop-blur-sm text-accent-500 px-2 py-1 rounded-full text-xs font-medium">
                        {post.category}
                      </span>
                    </div>
                  </div>
                  <div className="p-4 sm:p-6">
                    <h3 className="text-lg sm:text-xl font-semibold mb-2 sm:mb-3 hover:text-secondary-500 transition-colors line-clamp-2 group-hover:text-secondary-500">
                      <a href={`/blog/${post.id}`} onClick={(e) => {
                        e.preventDefault();
                        window.location.href = `/blog/${post.id}`;
                      }}>{post.title}</a>
                    </h3>
                    <p className="text-gray-600 mb-3 sm:mb-4 text-sm sm:text-base line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap items-center text-xs sm:text-sm text-gray-500 mb-3 sm:mb-4 gap-2 sm:gap-3">
                      <div className="flex items-center">
                        <User size={12} className="mr-1" />
                        <span className="truncate">{post.author}</span>
                      </div>
                      <div className="flex items-center">
                        <Calendar size={12} className="mr-1" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center">
                        <Clock size={12} className="mr-1" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <Button variant="outline" size="sm" className="w-full group">
                      <a href={`/blog/${post.id}`} onClick={(e) => {
                        e.preventDefault();
                        window.location.href = `/blog/${post.id}`;
                      }} className="block w-full">
                        Read More
                      </a>
                      <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Blog Email Subscription */}
      <AnimatedSection className="py-12 sm:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 sm:p-12">
              <div className="text-center mb-8">
                <h2 className="text-2xl sm:text-3xl font-bold mb-4 text-gray-800">
                  📧 Subscribe to Our Blog
                </h2>
                <p className="text-gray-600 text-base sm:text-lg max-w-2xl mx-auto">
                  Stay informed with the latest mental health insights, expert advice, and research updates. 
                  Get new blog posts delivered directly to your inbox.
                </p>
              </div>
              
              <form className="max-w-md mx-auto">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    required
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-logo-blue focus:border-transparent text-sm sm:text-base"
                  />
                  <Button type="submit" className="bg-logo-blue text-white hover:bg-blue-600 sm:px-8">
                    Subscribe
                  </Button>
                </div>
                <div className="mt-4 text-center">
                  <p className="text-xs text-gray-500">
                    ✓ Weekly blog updates • ✓ No spam • ✓ Unsubscribe anytime
                  </p>
                </div>
              </form>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-center">
                  <div className="flex items-center justify-center">
                    <div className="w-8 h-8 bg-logo-blue/10 rounded-full flex items-center justify-center mr-2">
                      <span className="text-logo-blue text-sm">📚</span>
                    </div>
                    <span className="text-sm text-gray-600">Expert Articles</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-8 h-8 bg-logo-red/10 rounded-full flex items-center justify-center mr-2">
                      <span className="text-logo-red text-sm">🔬</span>
                    </div>
                    <span className="text-sm text-gray-600">Latest Research</span>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="w-8 h-8 bg-logo-purple/10 rounded-full flex items-center justify-center mr-2">
                      <span className="text-logo-purple text-sm">💡</span>
                    </div>
                    <span className="text-sm text-gray-600">Practical Tips</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </AnimatedSection>

    </div>
  );
};

export default BlogPage;
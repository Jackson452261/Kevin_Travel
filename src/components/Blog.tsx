import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Calendar, Clock, ArrowRight } from 'lucide-react';
import { ArrowLeft } from 'lucide-react';

// Blog posts data
const blogPosts = [
    {
      id: 1,
      title: "Hidden Gems of Southeast Asia",
      excerpt: "Discover breathtaking destinations off the beaten path that will transform your perspective on travel.",
      image: "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275375/30_bkwntz.png",
      category: "Adventure",
      date: "Dec 15, 2024",
      readTime: "8 min read",
      rating: 4.9
    },
    {
      id: 2,
      title: "European Food Markets: A Culinary Journey",
      excerpt: "From Barcelona's La Boqueria to Istanbul's Grand Bazaar, explore the world's most vibrant food scenes.",
      image: "https://images.pexels.com/photos/1002543/pexels-photo-1002543.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Food & Culture",
      date: "Dec 12, 2024",
      readTime: "6 min read",
      rating: 4.8
    },
    {
      id: 3,
      title: "Solo Travel in Japan: Complete Guide",
      excerpt: "Navigate the Land of the Rising Sun with confidence. Essential tips for first-time solo travelers.",
      image: "https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Solo Travel",
      date: "Dec 10, 2024",
      readTime: "12 min read",
      rating: 5.0
    },
    {
      id: 4,
      title: "Hiking Trails of the Swiss Alps",
      excerpt: "Experience stunning alpine views on these must-visit trails for hikers of all levels.",
      image: "https://images.pexels.com/photos/547114/pexels-photo-547114.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Adventure",
      date: "Nov 28, 2024",
      readTime: "9 min read",
      rating: 4.7
    },
    {
      id: 5,
      title: "Street Food of Bangkok",
      excerpt: "Taste the vibrant flavors of Bangkok's famous street food scene.",
      image: "https://images.pexels.com/photos/302680/pexels-photo-302680.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Food & Culture",
      date: "Nov 20, 2024",
      readTime: "5 min read",
      rating: 4.9
    },
    {
      id: 6,
      title: "Northern Lights in Iceland",
      excerpt: "Tips for catching the magical Aurora Borealis in Iceland.",
      image: "https://images.pexels.com/photos/258154/pexels-photo-258154.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Nature",
      date: "Nov 15, 2024",
      readTime: "7 min read",
      rating: 5.0
    },
    {
      id: 7,
      title: "Wine Tours in Tuscany",
      excerpt: "Savor the best wines and rolling hills of Tuscany, Italy.",
      image: "https://images.pexels.com/photos/302898/pexels-photo-302898.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Food & Culture",
      date: "Nov 10, 2024",
      readTime: "6 min read",
      rating: 4.8
    },
    {
      id: 8,
      title: "Exploring the Great Barrier Reef",
      excerpt: "A diver's guide to the world's largest coral reef system.",
      image: "https://images.pexels.com/photos/189545/pexels-photo-189545.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Adventure",
      date: "Nov 2, 2024",
      readTime: "10 min read",
      rating: 4.9
    },
    {
      id: 9,
      title: "New York City in 48 Hours",
      excerpt: "How to make the most out of a quick trip to the Big Apple.",
      image: "https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "City Guide",
      date: "Oct 28, 2024",
      readTime: "6 min read",
      rating: 4.6
    },
    {
      id: 10,
      title: "Safari in Kenya",
      excerpt: "Experience the thrill of African wildlife in Kenya's national parks.",
      image: "https://images.pexels.com/photos/1601761/pexels-photo-1601761.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Wildlife",
      date: "Oct 20, 2024",
      readTime: "8 min read",
      rating: 5.0
    },
    {
      id: 11,
      title: "Cultural Wonders of Peru",
      excerpt: "From Machu Picchu to local traditions, explore Peru's rich culture.",
      image: "https://images.pexels.com/photos/338504/pexels-photo-338504.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Culture",
      date: "Oct 12, 2024",
      readTime: "9 min read",
      rating: 4.9
    },
    {
      id: 12,
      title: "Ski Resorts in Canada",
      excerpt: "Top ski destinations in Canada for winter lovers.",
      image: "https://images.pexels.com/photos/848599/pexels-photo-848599.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Adventure",
      date: "Oct 5, 2024",
      readTime: "7 min read",
      rating: 4.8
    },
    {
      id: 13,
      title: "Mediterranean Cruise Guide",
      excerpt: "A perfect blend of sea, sun, and culture on a Mediterranean cruise.",
      image: "https://images.pexels.com/photos/185367/pexels-photo-185367.jpeg?auto=compress&cs=tinysrgb&w=800",
      category: "Luxury Travel",
      date: "Sep 28, 2024",
      readTime: "10 min read",
      rating: 4.7
    }
  ];

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

<Link 
  to="/" 
  className="flex items-center space-x-3 group mb-8"
>
  <ArrowLeft className="h-8 w-8 text-sky-600 group-hover:text-sky-800 transition-colors" />
  <h2 className="text-4xl font-bold text-gray-900 mb-0">
    回到首頁
  </h2>
</Link>
     

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts
          .filter((post) =>
            post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
          )
          .map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 overflow-hidden"
            >
              <div className="relative">
                <img
               onContextMenu={(e) => e.preventDefault()}
                  src={post.image}
                  alt={post.title}
                  className="w-full h-64 object-cover"
                />
                <div className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md">
                  <div className="flex items-center">
                    <Star className="h-4 w-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium text-gray-700 ml-1">{post.rating}</span>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <Link to={`/blog/${post.id}`}>
                  <h3 className="text-xl font-bold text-red-600 mb-3 hover:text-sky-600 transition-colors cursor-pointer">
                    {post.title}
                  </h3>
                </Link>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  {post.excerpt}
                </p>

                <div className="flex items-center justify-between text-sm text-gray-500">
                  <div className="flex items-center">
                    <Calendar className="h-4 w-4 mr-1" />
                    {post.date}
                  </div>
                  <div className="flex items-center">
                    <Clock className="h-4 w-4 mr-1" />
                    {post.readTime}
                  </div>
                </div>

                <Link
                  to={`/blog/${post.id}`}
                  className="mt-4 text-sky-600 hover:text-sky-700 font-semibold flex items-center transition-colors"
                >
                  Read More
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </div>
            </article>
          ))}
      </div>
    </div>
  );
};

export default Blog;

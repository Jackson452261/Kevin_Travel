import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  Clock, 
  Star, 
  User, 
  Share2, 
  Heart,
  Bookmark,
  Facebook,
  Twitter,
  Instagram,
  Youtube
} from 'lucide-react';
import { motion, useMotionValue } from 'framer-motion';

// Unsplash carousel images per blog id (for demo)
const blogCarousels = {
  1: [
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1749265985/IMG_5722_11zon_uwzvls.jpg",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1749265975/IMG_5720_11zon_lqnjoq.jpg",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1749265975/IMG_5721_11zon_nrpij0.jpg",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1749265674/IMG_5777_11zon_tc0x5z.jpg",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1749265674/IMG_5776_11zon_qvqtrb.jpg",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1749265674/IMG_5775_11zon_snkgmo.jpg",
    "hhttps://res.cloudinary.com/dtbj43yha/image/upload/v1749265395/IMG_5704_11zon_xx8i6f.jpg",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1749265389/IMG_5703_11zon_aqwyuk.jpg",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1749265388/IMG_5702_11zon_nfhajj.jpg",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275416/6_kshlu2.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275415/7_zxxkm5.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275414/5_z4awqa.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275407/37_iqsazy.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275414/5_z4awqa.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275407/37_iqsazy.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275404/38_eft5eg.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275400/36_alvw5f.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275396/34_e5rrvn.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275388/3_pgvmls.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275387/4_dw4gyr.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275386/2_ugw1n4.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275386/39_lqohrd.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275386/1_n00ymg.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275385/35_wgoj1z.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275380/32_ufdqhd.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275377/33_gm0zxm.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275375/31_qixkga.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275375/30_bkwntz.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275375/29_cgr3ku.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275303/13_sjx6tp.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275303/8_h85kpz.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275302/9_uy2tbg.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275299/10_ogh5nm.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275296/27_fvhgit.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275296/28_w9ucrr.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275295/26_dgc3hf.png",

    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275295/25_gjp2p1.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275294/24_mca8dc.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275294/23_kfnaxb.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275292/22_dkznhn.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275289/18_smcqy9.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275289/17_ckmv9a.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275288/16_vygka0.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275286/15_rjc4ni.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275285/14_zstcwl.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275282/12_tobz9a.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275281/11_mzoy57.png"



  ],
  2: [
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747273622/38_niycxo.png",
 "https://res.cloudinary.com/dtbj43yha/image/upload/v1747273620/39_bxtifz.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747273620/37_t8fp1x.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747273606/35_rfqzaz.png",
  ],
  3: [
    "https://images.unsplash.com/photo-1465101178521-c1a9136a3b99?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80",
    "https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=900&q=80",
  ],

  4: [
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747273622/38_niycxo.png",
 "https://res.cloudinary.com/dtbj43yha/image/upload/v1747273620/39_bxtifz.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747273620/37_t8fp1x.png",
    "https://res.cloudinary.com/dtbj43yha/image/upload/v1747273606/35_rfqzaz.png",
  ],
  // Add more ids as needed
};

const ONE_SECOND = 1000;
const AUTO_DELAY = ONE_SECOND * 10;
const DRAG_BUFFER = 50;
const SPRING_OPTIONS = {
  type: "spring",
  mass: 3,
  stiffness: 400,
  damping: 50,
};

const SwipeCarousel = ({ images }) => {
  const [imgIndex, setImgIndex] = useState(0);
  const dragX = useMotionValue(0);

  useEffect(() => {
    const intervalRef = setInterval(() => {
      const x = dragX.get();
      if (x === 0) {
        setImgIndex((pv) => {
          if (pv === images.length - 1) {
            return 0;
          }
          return pv + 1;
        });
      }
    }, AUTO_DELAY);
    return () => clearInterval(intervalRef);
  }, [images, dragX]);

  const onDragEnd = () => {
    const x = dragX.get();
    if (x <= -DRAG_BUFFER && imgIndex < images.length - 1) {
      setImgIndex((pv) => pv + 1);
    } else if (x >= DRAG_BUFFER && imgIndex > 0) {
      setImgIndex((pv) => pv - 1);
    }
  };

  return (
    <div className="relative overflow-hidden bg-neutral-950 py-8">
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        style={{ x: dragX }}
        animate={{ translateX: `-${imgIndex * 100}%` }}
        transition={SPRING_OPTIONS}
        onDragEnd={onDragEnd}
        className="flex cursor-grab items-center active:cursor-grabbing w-full"
      >
        <Images imgIndex={imgIndex} images={images} />
      </motion.div>
      <Dots imgIndex={imgIndex} setImgIndex={setImgIndex} images={images} />
      <GradientEdges />
    </div>
  );
};

const Images = ({ imgIndex, images }) => {
  return (
    <>
      {images.map((imgSrc, idx) => (
        <motion.div
          key={idx}
          onContextMenu={(e) => e.preventDefault()} // 禁止右鍵
          style={{
            backgroundImage: `url(${imgSrc})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          animate={{ scale: imgIndex === idx ? 0.95 : 0.85 }}
          transition={SPRING_OPTIONS}
          className="aspect-video w-full shrink-0 bg-neutral-800 object-cover"
        />
      ))}
    </>
  );
};

const Dots = ({ imgIndex, setImgIndex, images }) => {
  return (
    <div className="mt-4 flex w-full justify-center gap-2">
      {images.map((_, idx) => (
        <button
          key={idx}
          onClick={() => setImgIndex(idx)}
          className={`h-3 w-3 rounded-full transition-colors ${
            idx === imgIndex ? "bg-neutral-50" : "bg-neutral-500"
          }`}
        />
      ))}
    </div>
  );
};

const GradientEdges = () => {
  return (
    <>
      <div className="pointer-events-none absolute bottom-0 left-0 top-0 w-[10vw] max-w-[100px] bg-gradient-to-r from-neutral-950/50 to-neutral-950/0" />
      <div className="pointer-events-none absolute bottom-0 right-0 top-0 w-[10vw] max-w-[100px] bg-gradient-to-l from-neutral-950/50 to-neutral-950/0" />
    </>
  );
};

const BlogDetail = () => {
  const { id } = useParams();

  // Blog posts data (same as in HomePage)
  const blogPosts = [
    {
      id: 1,
      title: "Hidden Gems of Southeast Asia",
      excerpt: "Discover breathtaking destinations off the beaten path that will transform your perspective on travel.",
      image: "https://res.cloudinary.com/dtbj43yha/image/upload/v1747275375/30_bkwntz.png",
      category: "Adventure",
      date: "Dec 15, 2024",
      readTime: "8 min read",
      rating: 4.9,
      author: "Sarah Johnson",
      authorImage: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
      content: `
        <p>Southeast Asia has always been a magnet for travelers seeking adventure, culture, and natural beauty. While popular destinations like Bangkok, Bali, and Singapore draw millions of visitors each year, there's a whole world of hidden gems waiting to be discovered by those willing to venture off the beaten path.</p>
        
        <h2>The Untouched Beauty of Koh Rong Sanloem, Cambodia</h2>
        <p>Just off the coast of Cambodia lies Koh Rong Sanloem, a pristine island that feels like a slice of paradise. Unlike its more developed neighbor Koh Rong, Sanloem maintains its rustic charm with crystal-clear waters, powdery white sand beaches, and bioluminescent plankton that light up the ocean at night.</p>
        
        <p>The island offers simple bungalow accommodations and fresh seafood caught daily by local fishermen. It's the perfect place to disconnect from the digital world and reconnect with nature.</p>
        
        <h2>Exploring the Mystical Temples of Bagan, Myanmar</h2>
        <p>While Angkor Wat gets all the attention, Bagan in Myanmar offers an equally spectacular temple experience with far fewer crowds. This ancient city is home to over 2,000 Buddhist temples and pagodas scattered across a vast plain.</p>
        
        <p>The best way to experience Bagan is from a hot air balloon at sunrise, watching the mist rise from the Irrawaddy River as the golden temples emerge from the landscape below. It's a spiritual experience that will stay with you forever.</p>
        
        <h2>The Floating Markets of Can Tho, Vietnam</h2>
        <p>Skip the touristy floating markets near Ho Chi Minh City and head to Can Tho in the Mekong Delta. Here, you'll find authentic floating markets where locals have been trading goods from their boats for generations.</p>
        
        <p>Wake up before dawn to catch the markets at their most active, when vendors sell everything from fresh tropical fruits to steaming bowls of pho served right from their boats. It's a glimpse into a way of life that's remained unchanged for centuries.</p>
        
        <h2>Planning Your Off-the-Beaten-Path Adventure</h2>
        <p>When exploring these hidden gems, remember to:</p>
        <ul>
          <li>Respect local customs and traditions</li>
          <li>Support local businesses and communities</li>
          <li>Travel responsibly and leave no trace</li>
          <li>Be flexible with your plans - the best discoveries often happen spontaneously</li>
        </ul>
        
        <p>These hidden gems of Southeast Asia offer experiences that go far beyond the typical tourist trail. They remind us why we travel in the first place - to discover new places, meet incredible people, and create memories that last a lifetime.</p>
      `
    },
    {
      id: 2,
      title: "European Food Markets: A Culinary Journey",
      excerpt: "From Barcelona's La Boqueria to Istanbul's Grand Bazaar, explore the world's most vibrant food scenes.",
      image: "https://images.pexels.com/photos/1002543/pexels-photo-1002543.jpeg?auto=compress&cs=tinysrgb&w=1200",
      category: "Food & Culture",
      date: "Dec 12, 2024",
      readTime: "6 min read",
      rating: 4.8,
      author: "Mike Chen",
      authorImage: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200",
      content: `
        <p>Europe's food markets are more than just places to shop - they're cultural institutions that tell the story of each city's culinary heritage. From the bustling halls of Barcelona's La Boqueria to the aromatic spice stalls of Istanbul's Grand Bazaar, these markets offer an authentic taste of local life.</p>
        
        <h2>La Boqueria, Barcelona: A Feast for the Senses</h2>
        <p>Located just off Las Ramblas, La Boqueria is Barcelona's most famous market and one of the best in Europe. Dating back to the 13th century, this vibrant market is a kaleidoscope of colors, aromas, and flavors.</p>
        
        <p>Don't miss the fresh fruit juices, jamón ibérico, and the famous Bar Pinotxo for traditional Catalan dishes. Arrive early to avoid the crowds and experience the market like a local.</p>
        
        <h2>Borough Market, London: A Foodie's Paradise</h2>
        <p>London's Borough Market is a thousand-year-old market that has evolved into one of the world's great food destinations. Located near London Bridge, it showcases the best of British and international cuisine.</p>
        
        <p>Sample artisanal cheeses, fresh oysters, and gourmet sandwiches while exploring the Victorian-era buildings that house this culinary wonderland.</p>
        
        <h2>Grand Bazaar, Istanbul: Where East Meets West</h2>
        <p>The Grand Bazaar in Istanbul is one of the oldest and largest covered markets in the world. While famous for its carpets and jewelry, the food section offers an incredible array of Turkish delights, spices, and traditional sweets.</p>
        
        <p>Try the Turkish delight, sample different varieties of baklava, and don't leave without buying some authentic Turkish tea and coffee.</p>
      `
    },
    {
      id: 3,
      title: "Solo Travel in Japan: Complete Guide",
      excerpt: "Navigate the Land of the Rising Sun with confidence. Essential tips for first-time solo travelers.",
      image: "https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=1200",
      category: "Solo Travel",
      date: "Dec 10, 2024",
      readTime: "12 min read",
      rating: 5.0,
      author: "Sarah Johnson",
      authorImage: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
      content: `
        <p>Japan is one of the world's best destinations for solo travelers. The combination of safety, efficiency, and unique cultural experiences makes it perfect for those venturing out on their own. Here's everything you need to know for your solo Japanese adventure.</p>
        
        <h2>Why Japan is Perfect for Solo Travel</h2>
        <p>Japan consistently ranks as one of the safest countries in the world. You can walk alone at night, leave your belongings unattended, and trust that people will go out of their way to help you. The efficient public transportation system makes it easy to navigate, even with limited Japanese language skills.</p>
        
        <h2>Essential Preparations</h2>
        <p>Before you go, download these essential apps:</p>
        <ul>
          <li>Google Translate with camera function</li>
          <li>Hyperdia for train schedules</li>
          <li>Tabelog for restaurant recommendations</li>
          <li>IC Card app for easy train payments</li>
        </ul>
        
        <h2>Transportation Made Easy</h2>
        <p>The JR Pass is your ticket to unlimited travel on most trains, including the famous shinkansen (bullet trains). Book your pass before arriving in Japan for the best rates. In cities, IC cards like Suica or Pasmo make local transportation seamless.</p>
        
        <h2>Accommodation Options</h2>
        <p>Solo travelers have excellent accommodation options in Japan:</p>
        <ul>
          <li><strong>Capsule Hotels:</strong> Unique, affordable, and centrally located</li>
          <li><strong>Business Hotels:</strong> Clean, efficient, and perfect for solo travelers</li>
          <li><strong>Ryokans:</strong> Traditional inns for a cultural experience</li>
          <li><strong>Hostels:</strong> Great for meeting other travelers</li>
        </ul>
        
        <h2>Cultural Etiquette</h2>
        <p>Understanding basic Japanese etiquette will enhance your experience:</p>
        <ul>
          <li>Bow slightly when greeting people</li>
          <li>Remove shoes when entering homes or certain restaurants</li>
          <li>Don't eat or drink while walking</li>
          <li>Keep conversations quiet on public transport</li>
          <li>Don't tip - it's not customary in Japan</li>
        </ul>
        
        <h2>Must-Visit Solo-Friendly Destinations</h2>
        <p><strong>Tokyo:</strong> Start in Shibuya for the energy, explore Asakusa for tradition, and visit Harajuku for pop culture.</p>
        <p><strong>Kyoto:</strong> Perfect for temple hopping and experiencing traditional Japan.</p>
        <p><strong>Osaka:</strong> The kitchen of Japan - ideal for food lovers.</p>
        <p><strong>Hiroshima:</strong> A moving historical experience and gateway to Miyajima Island.</p>
        
        <h2>Solo Dining in Japan</h2>
        <p>Don't worry about eating alone - it's completely normal in Japan. Many restaurants have counter seating perfect for solo diners. Try:</p>
        <ul>
          <li>Ramen shops with counter seating</li>
          <li>Sushi bars where you can watch the chef work</li>
          <li>Izakayas (Japanese pubs) for a local experience</li>
          <li>Department store food courts for variety</li>
        </ul>
        
        <p>Solo travel in Japan is an incredibly rewarding experience that will leave you with unforgettable memories and a deep appreciation for Japanese culture. The country's respect for individual space and privacy makes it ideal for solo exploration, while the warmth and helpfulness of the people ensure you'll never feel truly alone.</p>
      `
    },
    {
      id: 4,
      title: "Solo Travel in Japan: Complete Guide",
      excerpt: "Navigate the Land of the Rising Sun with confidence. Essential tips for first-time solo travelers.",
      image: "https://images.pexels.com/photos/2070033/pexels-photo-2070033.jpeg?auto=compress&cs=tinysrgb&w=1200",
      category: "Solo Travel",
      date: "Dec 10, 2024",
      readTime: "12 min read",
      rating: 5.0,
      author: "Sarah Johnson",
      authorImage: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200",
      content: `
        <p>Japan is one of the world's best destinations for solo travelers. The combination of safety, efficiency, and unique cultural experiences makes it perfect for those venturing out on their own. Here's everything you need to know for your solo Japanese adventure.</p>
        
        <h2>Why Japan is Perfect for Solo Travel</h2>
        <p>Japan consistently ranks as one of the safest countries in the world. You can walk alone at night, leave your belongings unattended, and trust that people will go out of their way to help you. The efficient public transportation system makes it easy to navigate, even with limited Japanese language skills.</p>
        
        <h2>Essential Preparations</h2>
        <p>Before you go, download these essential apps:</p>
        <ul>
          <li>Google Translate with camera function</li>
          <li>Hyperdia for train schedules</li>
          <li>Tabelog for restaurant recommendations</li>
          <li>IC Card app for easy train payments</li>
        </ul>
        
        <h2>Transportation Made Easy</h2>
        <p>The JR Pass is your ticket to unlimited travel on most trains, including the famous shinkansen (bullet trains). Book your pass before arriving in Japan for the best rates. In cities, IC cards like Suica or Pasmo make local transportation seamless.</p>
        
        <h2>Accommodation Options</h2>
        <p>Solo travelers have excellent accommodation options in Japan:</p>
        <ul>
          <li><strong>Capsule Hotels:</strong> Unique, affordable, and centrally located</li>
          <li><strong>Business Hotels:</strong> Clean, efficient, and perfect for solo travelers</li>
          <li><strong>Ryokans:</strong> Traditional inns for a cultural experience</li>
          <li><strong>Hostels:</strong> Great for meeting other travelers</li>
        </ul>
        
        <h2>Cultural Etiquette</h2>
        <p>Understanding basic Japanese etiquette will enhance your experience:</p>
        <ul>
          <li>Bow slightly when greeting people</li>
          <li>Remove shoes when entering homes or certain restaurants</li>
          <li>Don't eat or drink while walking</li>
          <li>Keep conversations quiet on public transport</li>
          <li>Don't tip - it's not customary in Japan</li>
        </ul>
        
        <h2>Must-Visit Solo-Friendly Destinations</h2>
        <p><strong>Tokyo:</strong> Start in Shibuya for the energy, explore Asakusa for tradition, and visit Harajuku for pop culture.</p>
        <p><strong>Kyoto:</strong> Perfect for temple hopping and experiencing traditional Japan.</p>
        <p><strong>Osaka:</strong> The kitchen of Japan - ideal for food lovers.</p>
        <p><strong>Hiroshima:</strong> A moving historical experience and gateway to Miyajima Island.</p>
        
        <h2>Solo Dining in Japan</h2>
        <p>Don't worry about eating alone - it's completely normal in Japan. Many restaurants have counter seating perfect for solo diners. Try:</p>
        <ul>
          <li>Ramen shops with counter seating</li>
          <li>Sushi bars where you can watch the chef work</li>
          <li>Izakayas (Japanese pubs) for a local experience</li>
          <li>Department store food courts for variety</li>
        </ul>
        
        <p>Solo travel in Japan is an incredibly rewarding experience that will leave you with unforgettable memories and a deep appreciation for Japanese culture. The country's respect for individual space and privacy makes it ideal for solo exploration, while the warmth and helpfulness of the people ensure you'll never feel truly alone.</p>
      `
    }
  ];

  const post = blogPosts.find(p => p.id === parseInt(id || '1'));

  if (!post) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Post Not Found</h1>
          <Link to="/" className="text-sky-600 hover:text-sky-700 font-semibold">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm fixed w-full top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-sky-600">Wanderlust</Link>
            </div>
            <div className="flex items-center space-x-4">
              <Link 
                to="/" 
                className="flex items-center text-gray-600 hover:text-sky-600 transition-colors"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Carousel Section */}
      <SwipeCarousel images={blogCarousels[id] || blogCarousels[1]} />
      {/* Hero Section */}
      <section className="relative h-96 mt-16">
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${post.image})` }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        </div>
        
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
            <div className="mb-4">
              <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                {post.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              {post.title}
            </h1>
            <p className="text-xl text-gray-200 mb-6">
              {post.excerpt}
            </p>
            
            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2" />
                {post.date}
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2" />
                {post.readTime}
              </div>
              <div className="flex items-center">
                <Star className="h-4 w-4 mr-2 text-yellow-400 fill-current" />
                {post.rating}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Author Info */}
            <div className="flex items-center mb-8 p-6 bg-gray-50 rounded-lg">
              <img 
                src={post.authorImage} 
                alt={post.author}
                className="w-16 h-16 rounded-full object-cover mr-4"
              />
              <div>
                <h3 className="font-semibold text-gray-900">{post.author}</h3>
                <p className="text-gray-600">Travel Writer & Photographer</p>
                <p className="text-sm text-gray-500 mt-1">Published on {post.date}</p>
              </div>
            </div>

            {/* Article Body */}
            <div 
              className="prose prose-lg max-w-none"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />

            {/* Social Share */}
            <div className="mt-12 pt-8 border-t border-gray-200">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Share this article</h3>
              <div className="flex space-x-4">
                <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                  <Facebook className="h-4 w-4 mr-2" />
                  Facebook
                </button>
                <button className="flex items-center px-4 py-2 bg-sky-500 text-white rounded-lg hover:bg-sky-600 transition-colors">
                  <Twitter className="h-4 w-4 mr-2" />
                  Twitter
                </button>
                <button className="flex items-center px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors">
                  <Share2 className="h-4 w-4 mr-2" />
                  Copy Link
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Action Buttons */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-semibold text-gray-900 mb-4">Quick Actions</h3>
                <div className="space-y-3">
                  <button className="w-full flex items-center justify-center px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors">
                    <Heart className="h-4 w-4 mr-2" />
                    Like Article
                  </button>
                  <button className="w-full flex items-center justify-center px-4 py-2 bg-sky-50 text-sky-600 rounded-lg hover:bg-sky-100 transition-colors">
                    <Bookmark className="h-4 w-4 mr-2" />
                    Save for Later
                  </button>
                </div>
              </div>

              {/* Related Posts */}
              <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="font-semibold text-gray-900 mb-4">Related Posts</h3>
                <div className="space-y-4">
                  {blogPosts
                    .filter(p => p.id !== post.id && p.category === post.category)
                    .slice(0, 2)
                    .map(relatedPost => (
                      <Link 
                        key={relatedPost.id}
                        to={`/blog/${relatedPost.id}`}
                        className="block group"
                      >
                        <div className="flex space-x-3">
                          <img 
                            src={relatedPost.image} 
                            alt={relatedPost.title}
                            className="w-16 h-16 object-cover rounded-lg"
                          />
                          <div className="flex-1">
                            <h4 className="text-sm font-medium text-gray-900 group-hover:text-sky-600 transition-colors line-clamp-2">
                              {relatedPost.title}
                            </h4>
                            <p className="text-xs text-gray-500 mt-1">{relatedPost.date}</p>
                          </div>
                        </div>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <h3 className="text-2xl font-bold text-sky-400 mb-4">Wanderlust</h3>
              <p className="text-gray-300 mb-6">
                Your guide to extraordinary adventures around the world. Travel with purpose, explore with passion.
              </p>
              <div className="flex space-x-4">
                <Facebook className="h-6 w-6 text-gray-400 hover:text-sky-400 cursor-pointer transition-colors" />
                <Twitter className="h-6 w-6 text-gray-400 hover:text-sky-400 cursor-pointer transition-colors" />
                <Instagram className="h-6 w-6 text-gray-400 hover:text-sky-400 cursor-pointer transition-colors" />
                <Youtube className="h-6 w-6 text-gray-400 hover:text-sky-400 cursor-pointer transition-colors" />
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2">
                <li><Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Destinations</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Travel Tips</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">About Us</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Categories</h4>
              <ul className="space-y-2">
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Adventure Travel</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Food & Culture</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Solo Travel</a></li>
                <li><a href="#" className="text-gray-300 hover:text-white transition-colors">Photography</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-gray-300 mb-2">hello@wanderlustblog.com</p>
              <p className="text-gray-300 mb-4">+1 (555) 123-4567</p>
              <p className="text-gray-300">San Francisco, CA</p>
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-12 pt-8 text-center">
            <p className="text-gray-400">
              © 2024 Wanderlust Blog. All rights reserved. Made with ❤️ for travelers.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default BlogDetail;
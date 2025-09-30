import React, { useState } from 'react'
import { X, ChevronLeft, MoreHorizontal, Heart, MessageCircle, Share, Bookmark, User, Users, Grid3x3 } from 'lucide-react'

const SweatShare = ({ isOpen, onClose }) => {
  const [likedPosts, setLikedPosts] = useState(new Set())
  const [savedPosts, setSavedPosts] = useState(new Set())
  const [selectedProfile, setSelectedProfile] = useState(null)

  // Demo posts data
  const postsData = {
    posts: [
      {
        id: 1,
        handle: "@maya.moves",
        name: "Maya R.",
        avatar: "https://images.unsplash.com/photo-1544348817-5f2cf14b88c8?w=150&h=150&fit=crop&crop=face",
        time: "2h",
        media: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=400&fit=crop",
        caption: "New PR! 3×10 deep squats — form felt tight. Coach corrected my knee alignment and I hit depth safely. #Progress #SquatCheck",
        likes: "1.2k",
        comments: "48"
      },
      {
        id: 2,
        handle: "@om_fitness",
        name: "Om Singh",
        avatar: "https://images.unsplash.com/photo-1566753323558-f4e0952af115?w=150&h=150&fit=crop&crop=face",
        time: "1d",
        media: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400&h=400&fit=crop",
        isVideo: true,
        caption: "60s plank today — AI flagged a hip-drop at 30s. Fixed with cue and held strong. Little wins. 🔥",
        likes: "840",
        comments: "21"
      },
      {
        id: 3,
        handle: "@lina_lifts",
        name: "Lina K.",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
        time: "3d",
        media: "https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400&h=400&fit=crop",
        caption: "8 weeks—same shirt, slightly different me. Swipe to see technique notes from the app. #TransformationTuesday",
        likes: "2.4k",
        comments: "152"
      }
    ]
  }

  const currentUser = {
    handle: "@rajvi_fit",
    name: "Rajvi",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    bio: "💪 Fitness enthusiast | 🤖 AI-guided workouts | ✨ SehatSarthi member | 🧘‍♀️ Yoga lover",
    posts: "42",
    followers: "1,234", 
    following: "567",
    isVerified: true
  }

  const handleLike = (postId) => {
    setLikedPosts(prev => {
      const newSet = new Set(prev)
      if (newSet.has(postId)) {
        newSet.delete(postId)
      } else {
        newSet.add(postId)
      }
      return newSet
    })
  }

  const handleSave = (postId) => {
    setSavedPosts(prev => {
      const newSet = new Set(prev)
      if (newSet.has(postId)) {
        newSet.delete(postId)
      } else {
        newSet.add(postId)
      }
      return newSet
    })
  }

  const handleAvatarClick = (user) => {
    setSelectedProfile({
      ...user,
      posts: "24",
      followers: Math.floor(Math.random() * 5000) + "+" ,
      following: Math.floor(Math.random() * 1000) + "+"
    })
  }

  const ProfileDrawer = ({ profile, onClose }) => (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl animate-scale-up">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900">{profile.name}</h3>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex items-center space-x-4 mb-4">
          <img src={profile.avatar} alt={profile.name} className="w-16 h-16 rounded-full object-cover" />
          <div>
            <p className="font-semibold text-gray-900">{profile.handle}</p>
            <p className="text-gray-600 text-sm">Fitness enthusiast</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-4 text-center">
          <div>
            <p className="font-bold text-gray-900">{profile.posts}</p>
            <p className="text-gray-600 text-sm">Posts</p>
          </div>
          <div>
            <p className="font-bold text-gray-900">{profile.followers}</p>
            <p className="text-gray-600 text-sm">Followers</p>
          </div>
          <div>
            <p className="font-bold text-gray-900">{profile.following}</p>
            <p className="text-gray-600 text-sm">Following</p>
          </div>
        </div>

        <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
          Follow
        </button>

        <div className="mt-4">
          <p className="text-gray-600 text-sm font-medium mb-2">Recent Posts</p>
          <div className="grid grid-cols-3 gap-1">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="aspect-square bg-gray-200 rounded-lg"></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-white z-40 overflow-hidden">
      {/* Top Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center space-x-3">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Go back"
          >
            <ChevronLeft className="w-6 h-6 text-gray-700" />
          </button>
          <h1 className="text-xl font-bold text-gray-900">SweatShare</h1>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <MoreHorizontal className="w-6 h-6 text-gray-700" />
        </button>
      </div>

      <div className="flex h-full overflow-hidden">
        {/* Left Sidebar - Profile Card */}
        <div className="hidden lg:flex lg:w-80 bg-gray-50 border-r border-gray-200 p-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 h-fit w-full">
            <div className="flex items-center space-x-4 mb-4">
              <div className="relative">
                <div className="relative">
                  <img 
                    src={currentUser.avatar} 
                    alt={currentUser.name}
                    className="w-16 h-16 rounded-full object-cover border-3 border-gradient-to-r from-purple-400 to-pink-400 shadow-lg"
                  />
                  <div className="absolute inset-0 w-16 h-16 rounded-full bg-gradient-to-r from-purple-400/15 to-pink-400/15 animate-pulse"></div>
                  
                  {/* Verified Badge */}
                  {currentUser.isVerified && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-blue-500 rounded-full border-2 border-white flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                  
                  {/* Online Status */}
                  <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 rounded-full border-2 border-white animate-pulse"></div>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-gray-900 animate-pulse">{currentUser.name}</h3>
                <p className="text-gray-600">{currentUser.handle}</p>
              </div>
            </div>
            
            <p className="text-gray-700 text-sm mb-4">{currentUser.bio}</p>
            
            <div className="grid grid-cols-3 gap-4 mb-4 text-center">
              <div>
                <p className="font-bold text-gray-900">{currentUser.posts}</p>
                <p className="text-gray-600 text-xs">Posts</p>
              </div>
              <div>
                <p className="font-bold text-gray-900">{currentUser.followers}</p>
                <p className="text-gray-600 text-xs">Followers</p>
              </div>
              <div>
                <p className="font-bold text-gray-900">{currentUser.following}</p>
                <p className="text-gray-600 text-xs">Following</p>
              </div>
            </div>
            
            <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-xl font-semibold hover:shadow-lg transition-all duration-300">
              Edit Profile
            </button>
          </div>
        </div>

        {/* Main Feed */}
        <div className="flex-1 overflow-y-auto">
          <div className="max-w-2xl mx-auto py-6 px-4">
            {/* Mobile Profile Card */}
            <div className="lg:hidden bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-6">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <img 
                    src={currentUser.avatar} 
                    alt={currentUser.name}
                    className="w-12 h-12 rounded-full object-cover animate-pulse border-2 border-purple-300"
                  />
                  <div className="absolute inset-0 w-12 h-12 rounded-full bg-gradient-to-r from-purple-400/15 to-pink-400/15 animate-ping"></div>
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-bounce"></div>
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 animate-pulse">{currentUser.name}</h3>
                  <p className="text-gray-600 text-sm">{currentUser.handle}</p>
                </div>
                <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white py-1 px-3 rounded-lg text-sm font-medium hover:scale-105 transition-transform animate-pulse">
                  Edit
                </button>
              </div>
            </div>

            {/* Posts Feed */}
            <div className="space-y-6">
              {postsData.posts.map((post) => (
                <div key={post.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 group">
                  {/* Post Header */}
                  <div className="flex items-center justify-between p-4">
                    <div className="flex items-center space-x-3">
                      <button 
                        onClick={() => handleAvatarClick(post)}
                        className="hover:scale-105 transition-transform duration-200"
                      >
                        <img 
                          src={post.avatar} 
                          alt={`${post.name}'s avatar`}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                      </button>
                      <div>
                        <button 
                          onClick={() => handleAvatarClick(post)}
                          className="font-semibold text-gray-900 hover:text-blue-600 transition-colors"
                        >
                          {post.name}
                        </button>
                        <p className="text-gray-600 text-sm">{post.handle} • {post.time}</p>
                      </div>
                    </div>
                    <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                      <MoreHorizontal className="w-5 h-5 text-gray-600" />
                    </button>
                  </div>

                  {/* Post Media */}
                  <div className="relative">
                    <img 
                      src={post.media} 
                      alt={`${post.name}'s workout post`}
                      className="w-full h-80 object-cover"
                    />
                    {post.isVideo && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-black/50 rounded-full p-3">
                          <div className="w-0 h-0 border-l-[12px] border-l-white border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1"></div>
                        </div>
                      </div>
                    )}
                    <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <span className="bg-black/70 text-white text-xs px-2 py-1 rounded-full">
                        View details
                      </span>
                    </div>
                  </div>

                  {/* Post Actions */}
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-4">
                        <button 
                          onClick={() => handleLike(post.id)}
                          className={`transition-all duration-200 hover:scale-110 ${
                            likedPosts.has(post.id) ? 'text-red-500' : 'text-gray-700'
                          }`}
                          aria-label={`${likedPosts.has(post.id) ? 'Unlike' : 'Like'} post`}
                        >
                          <Heart className={`w-6 h-6 ${likedPosts.has(post.id) ? 'fill-current' : ''}`} />
                        </button>
                        <button 
                          className="text-gray-700 hover:scale-110 transition-transform duration-200"
                          aria-label="Comment on post"
                        >
                          <MessageCircle className="w-6 h-6" />
                        </button>
                        <button 
                          className="text-gray-700 hover:scale-110 transition-transform duration-200"
                          aria-label="Share post"
                        >
                          <Share className="w-6 h-6" />
                        </button>
                      </div>
                      <button 
                        onClick={() => handleSave(post.id)}
                        className={`transition-all duration-200 hover:scale-110 ${
                          savedPosts.has(post.id) ? 'text-blue-600' : 'text-gray-700'
                        }`}
                        aria-label={`${savedPosts.has(post.id) ? 'Unsave' : 'Save'} post`}
                      >
                        <Bookmark className={`w-6 h-6 ${savedPosts.has(post.id) ? 'fill-current' : ''}`} />
                      </button>
                    </div>

                    {/* Post Stats */}
                    <div className="flex items-center space-x-4 text-sm text-gray-600 mb-2">
                      <span className="font-medium">{post.likes} likes</span>
                      <span>{post.comments} comments</span>
                    </div>

                    {/* Post Caption */}
                    <div className="text-gray-900">
                      <span className="font-semibold">{post.handle}</span>
                      <span className="ml-2">{post.caption}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Demo Disclaimer */}
            <div className="mt-8 text-center">
              <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span>Demo preview — not a live social feed</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Drawer */}
      {selectedProfile && (
        <ProfileDrawer 
          profile={selectedProfile} 
          onClose={() => setSelectedProfile(null)} 
        />
      )}
    </div>
  )
}

export default SweatShare

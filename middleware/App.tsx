import { useState, useEffect } from 'react';
import { LogIn, UserPlus, Home, PlusSquare, User as UserIcon, LogOut, Heart, MessageCircle, Bookmark, Upload, Image as ImageIcon, Grid, ArrowLeft, Users, Compass } from 'lucide-react';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

// Types
export interface PostType {
  id: string;
  username: string;
  imageUrl: string;
  caption: string;
  likes: number;
  comments: CommentType[];
  likedBy: string[];
  timestamp: Date;
}

export interface CommentType {
  id: string;
  username: string;
  text: string;
  timestamp: Date;
}

export interface UserProfile {
  username: string;
  bio: string;
  followers: string[];
  following: string[];
  posts: PostType[];
}

type Page = 'login' | 'signup' | 'home' | 'create' | string;

// Login Component
function Login({ onLogin, onSwitchToSignup }: { onLogin: (username: string, password: string) => void; onSwitchToSignup: () => void }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && password) {
      onLogin(username, password);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md">
        <div className="bg-white border border-gray-300 rounded-lg p-8">
          <div className="flex justify-center mb-8">
            <h1 className="text-4xl">Instacopy</h1>
          </div>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded"
            />
            <button
              type="submit"
              className="w-full py-3 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center justify-center gap-2"
            >
              <LogIn size={20} />
              Log In
            </button>
          </form>

          <div className="mt-6 text-center text-sm text-gray-500">
            Demo accounts: johndoe, janedoe, alexchen (any password)
          </div>
        </div>

        <div className="bg-white border border-gray-300 rounded-lg p-6 mt-4 text-center">
          <p className="text-sm">
            Don't have an account?{' '}
            <button
              onClick={onSwitchToSignup}
              className="text-blue-500 hover:underline"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

// Signup Component
function Signup({ onSignup, onSwitchToLogin }: { onSignup: (username: string, email: string, password: string) => void; onSwitchToLogin: () => void }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username && email && password) {
      onSignup(username, email, password);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md">
        <div className="bg-white border border-gray-300 rounded-lg p-8">
          <div className="flex justify-center mb-8">
            <h1 className="text-4xl">Instacopy</h1>
          </div>
          
          <p className="text-center text-gray-500 mb-6">
            Sign up to see photos and videos from your friends.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded"
            />
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded"
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded"
            />
            <button
              type="submit"
              className="w-full py-3 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center justify-center gap-2"
            >
              <UserPlus size={20} />
              Sign Up
            </button>
          </form>
        </div>

        <div className="bg-white border border-gray-300 rounded-lg p-6 mt-4 text-center">
          <p className="text-sm">
            Have an account?{' '}
            <button
              onClick={onSwitchToLogin}
              className="text-blue-500 hover:underline"
            >
              Log in
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}

// Navbar Component
function Navbar({ currentUser, onNavigate, onLogout, currentPage }: { currentUser: string; onNavigate: (page: string) => void; onLogout: () => void; currentPage: string }) {
  return (
    <nav className="bg-white border-b border-gray-300 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <button
          onClick={() => onNavigate('home')}
          className="text-2xl hover:opacity-70"
        >
          Instacopy
        </button>

        <div className="flex items-center gap-6">
          <button
            onClick={() => onNavigate('home')}
            className={`hover:opacity-70 ${currentPage === 'home' ? 'opacity-100' : 'opacity-50'}`}
          >
            <Home size={28} />
          </button>
          <button
            onClick={() => onNavigate('create')}
            className={`hover:opacity-70 ${currentPage === 'create' ? 'opacity-100' : 'opacity-50'}`}
          >
            <PlusSquare size={28} />
          </button>
          <button
            onClick={() => onNavigate(`profile-${currentUser}`)}
            className={`hover:opacity-70 ${currentPage.startsWith('profile') ? 'opacity-100' : 'opacity-50'}`}
          >
            <UserIcon size={28} />
          </button>
          <button
            onClick={onLogout}
            className="hover:opacity-70 opacity-50"
          >
            <LogOut size={28} />
          </button>
        </div>
      </div>
    </nav>
  );
}

// Post Component
function Post({ post, currentUser, onLike, onComment, onNavigateToProfile, onNavigateToPost, showAllComments = false }: {
  post: PostType;
  currentUser: string;
  onLike: (postId: string) => void;
  onComment: (postId: string, text: string) => void;
  onNavigateToProfile: (username: string) => void;
  onNavigateToPost: (postId: string) => void;
  showAllComments?: boolean;
}) {
  const isLiked = post.likedBy.includes(currentUser);
  const displayedComments = showAllComments ? post.comments : post.comments.slice(0, 2);

  const handleCommentSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const input = form.elements.namedItem('comment') as HTMLInputElement;
    if (input.value.trim()) {
      onComment(post.id, input.value);
      input.value = '';
    }
  };

  const getTimeAgo = (date: Date) => {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    const days = Math.floor(hours / 24);
    return `${days}d ago`;
  };

  return (
    <article className="bg-white border border-gray-300 rounded-lg mb-6">
      {/* Header */}
      <div className="flex items-center gap-3 p-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white">
          {post.username[0].toUpperCase()}
        </div>
        <button
          onClick={() => onNavigateToProfile(post.username)}
          className="hover:opacity-70"
        >
          {post.username}
        </button>
      </div>

      {/* Image */}
      <div
        className="w-full aspect-square bg-gray-100 cursor-pointer"
        onClick={() => onNavigateToPost(post.id)}
      >
        <ImageWithFallback
          src={post.imageUrl}
          alt={post.caption}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Actions */}
      <div className="p-4">
        <div className="flex items-center gap-4 mb-3">
          <button
            onClick={() => onLike(post.id)}
            className="hover:opacity-70"
          >
            <Heart
              size={28}
              className={isLiked ? 'fill-red-500 text-red-500' : ''}
            />
          </button>
          <button
            onClick={() => onNavigateToPost(post.id)}
            className="hover:opacity-70"
          >
            <MessageCircle size={28} />
          </button>
          <button className="hover:opacity-70 ml-auto">
            <Bookmark size={28} />
          </button>
        </div>

        {/* Likes */}
        <div className="mb-2">
          {post.likes} {post.likes === 1 ? 'like' : 'likes'}
        </div>

        {/* Caption */}
        <div className="mb-2">
          <button
            onClick={() => onNavigateToProfile(post.username)}
            className="hover:opacity-70 mr-2"
          >
            {post.username}
          </button>
          <span className="text-gray-700">{post.caption}</span>
        </div>

        {/* Comments */}
        {post.comments.length > 2 && !showAllComments && (
          <button
            onClick={() => onNavigateToPost(post.id)}
            className="text-gray-500 mb-2 hover:opacity-70"
          >
            View all {post.comments.length} comments
          </button>
        )}

        <div className="space-y-1">
          {displayedComments.map((comment) => (
            <div key={comment.id}>
              <button
                onClick={() => onNavigateToProfile(comment.username)}
                className="hover:opacity-70 mr-2"
              >
                {comment.username}
              </button>
              <span className="text-gray-700">{comment.text}</span>
            </div>
          ))}
        </div>

        {/* Timestamp */}
        <div className="text-xs text-gray-400 mt-2">
          {getTimeAgo(post.timestamp)}
        </div>
      </div>

      {/* Add Comment */}
      <form onSubmit={handleCommentSubmit} className="border-t border-gray-300 p-4">
        <input
          type="text"
          name="comment"
          placeholder="Add a comment..."
          className="w-full outline-none"
        />
      </form>
    </article>
  );
}

// HomeFeed Component
function HomeFeed({ posts, allPosts, currentUser, onLike, onComment, onNavigateToProfile, onNavigateToPost }: {
  posts: PostType[];
  allPosts: PostType[];
  currentUser: string;
  onLike: (postId: string) => void;
  onComment: (postId: string, text: string) => void;
  onNavigateToProfile: (username: string) => void;
  onNavigateToPost: (postId: string) => void;
}) {
  const [feedType, setFeedType] = useState<'following' | 'explore'>('following');

  const displayPosts = feedType === 'following' ? posts : allPosts;

  return (
    <div className="max-w-xl mx-auto py-8 px-4">
      {/* Feed Toggle */}
      <div className="flex gap-2 mb-6 bg-white border border-gray-300 rounded-lg p-1">
        <button
          onClick={() => setFeedType('following')}
          className={`flex-1 py-3 rounded-md flex items-center justify-center gap-2 transition-colors ${
            feedType === 'following'
              ? 'bg-blue-500 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Users size={20} />
          Following
        </button>
        <button
          onClick={() => setFeedType('explore')}
          className={`flex-1 py-3 rounded-md flex items-center justify-center gap-2 transition-colors ${
            feedType === 'explore'
              ? 'bg-blue-500 text-white'
              : 'text-gray-600 hover:bg-gray-100'
          }`}
        >
          <Compass size={20} />
          Explore
        </button>
      </div>

      {/* Posts */}
      {displayPosts.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          <p>
            {feedType === 'following'
              ? 'No posts yet. Follow some users or create your first post!'
              : 'No posts available.'}
          </p>
        </div>
      ) : (
        displayPosts.map((post) => (
          <Post
            key={post.id}
            post={post}
            currentUser={currentUser}
            onLike={onLike}
            onComment={onComment}
            onNavigateToProfile={onNavigateToProfile}
            onNavigateToPost={onNavigateToPost}
          />
        ))
      )}
    </div>
  );
}

// CreatePost Component
function CreatePost({ onCreatePost, onNavigate }: { onCreatePost: (imageUrl: string, caption: string) => void; onNavigate: (page: string) => void }) {
  const [imageUrl, setImageUrl] = useState('');
  const [caption, setCaption] = useState('');
  const [showPreview, setShowPreview] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (imageUrl && caption) {
      onCreatePost(imageUrl, caption);
      setImageUrl('');
      setCaption('');
      setShowPreview(false);
      onNavigate('home');
    }
  };

  const handlePreview = () => {
    if (imageUrl) {
      setShowPreview(true);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8 px-4">
      <div className="bg-white border border-gray-300 rounded-lg p-8">
        <h2 className="text-2xl mb-6">Create New Post</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Image URL Input */}
          <div>
            <label className="block text-sm mb-2 text-gray-700">
              Image URL
            </label>
            <div className="flex gap-2">
              <input
                type="url"
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                onBlur={handlePreview}
                placeholder="https://example.com/image.jpg"
                className="flex-1 px-4 py-3 bg-gray-50 border border-gray-300 rounded outline-none focus:border-blue-500"
                required
              />
              <button
                type="button"
                onClick={handlePreview}
                className="px-4 py-3 bg-gray-100 border border-gray-300 rounded hover:bg-gray-200"
              >
                <ImageIcon size={20} />
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1">
              Enter a direct URL to an image (supports .jpg, .png, .gif)
            </p>
          </div>

          {/* Image Preview */}
          {showPreview && imageUrl && (
            <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden border border-gray-300">
              <ImageWithFallback
                src={imageUrl}
                alt="Preview"
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {/* Caption Input */}
          <div>
            <label className="block text-sm mb-2 text-gray-700">
              Caption
            </label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Write a caption..."
              rows={4}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-300 rounded outline-none focus:border-blue-500 resize-none"
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              {caption.length}/2200 characters
            </p>
          </div>

          {/* Submit Button */}
          <div className="flex gap-3">
            <button
              type="submit"
              className="flex-1 py-3 bg-blue-500 text-white rounded hover:bg-blue-600 flex items-center justify-center gap-2"
            >
              <Upload size={20} />
              Share Post
            </button>
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="px-6 py-3 bg-gray-100 rounded hover:bg-gray-200"
            >
              Cancel
            </button>
          </div>
        </form>

        <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-gray-700">
            💡 <span className="font-semibold">Tip:</span> You can use free stock images from services like Unsplash or Pexels.
          </p>
          <p className="text-xs text-gray-600 mt-2">
            Example: https://images.unsplash.com/photo-1234567890
          </p>
        </div>
      </div>
    </div>
  );
}

// Profile Component
function Profile({ profile, currentUser, onFollow, onUnfollow, onNavigateToPost }: {
  profile: UserProfile;
  currentUser: string;
  onFollow: (username: string) => void;
  onUnfollow: (username: string) => void;
  onNavigateToPost: (postId: string) => void;
}) {
  const isOwnProfile = profile.username === currentUser;
  const isFollowing = profile.followers.includes(currentUser);

  return (
    <div className="max-w-4xl mx-auto py-8 px-4">
      {/* Profile Header */}
      <div className="flex gap-8 mb-12">
        {/* Avatar */}
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white text-4xl flex-shrink-0">
          {profile.username[0].toUpperCase()}
        </div>

        {/* Info */}
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-6">
            <h1 className="text-2xl">{profile.username}</h1>
            {!isOwnProfile && (
              <button
                onClick={() => isFollowing ? onUnfollow(profile.username) : onFollow(profile.username)}
                className={`px-6 py-2 rounded ${
                  isFollowing
                    ? 'bg-gray-200 hover:bg-gray-300'
                    : 'bg-blue-500 text-white hover:bg-blue-600'
                }`}
              >
                {isFollowing ? 'Unfollow' : 'Follow'}
              </button>
            )}
          </div>

          {/* Stats */}
          <div className="flex gap-8 mb-6">
            <div>
              <span className="font-semibold">{profile.posts.length}</span> posts
            </div>
            <div>
              <span className="font-semibold">{profile.followers.length}</span> followers
            </div>
            <div>
              <span className="font-semibold">{profile.following.length}</span> following
            </div>
          </div>

          {/* Bio */}
          {profile.bio && (
            <div className="text-gray-700">{profile.bio}</div>
          )}
        </div>
      </div>

      {/* Posts Grid */}
      <div className="border-t border-gray-300 pt-4">
        <div className="flex items-center justify-center gap-2 mb-8 text-gray-700">
          <Grid size={16} />
          <span className="text-sm tracking-wider">POSTS</span>
        </div>

        {profile.posts.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 rounded-full border-2 border-gray-300 flex items-center justify-center mx-auto mb-4">
              <UserIcon size={32} className="text-gray-300" />
            </div>
            <p className="text-2xl mb-2">No Posts Yet</p>
            {isOwnProfile && (
              <p className="text-gray-500">Share your first photo!</p>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-1 sm:gap-4">
            {profile.posts.map((post) => (
              <button
                key={post.id}
                onClick={() => onNavigateToPost(post.id)}
                className="aspect-square bg-gray-100 overflow-hidden hover:opacity-75 transition-opacity"
              >
                <ImageWithFallback
                  src={post.imageUrl}
                  alt={post.caption}
                  className="w-full h-full object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// PostDetail Component
function PostDetail({ post, currentUser, onLike, onComment, onNavigateToProfile, onNavigateBack }: {
  post: PostType | null;
  currentUser: string;
  onLike: (postId: string) => void;
  onComment: (postId: string, text: string) => void;
  onNavigateToProfile: (username: string) => void;
  onNavigateBack: () => void;
}) {
  if (!post) {
    return (
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="text-center py-12">
          <p className="text-2xl text-gray-500">Post not found</p>
          <button
            onClick={onNavigateBack}
            className="mt-4 px-6 py-3 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-300 sticky top-16 z-40">
        <div className="max-w-4xl mx-auto px-4 h-14 flex items-center">
          <button
            onClick={onNavigateBack}
            className="flex items-center gap-2 hover:opacity-70"
          >
            <ArrowLeft size={24} />
            <span>Back</span>
          </button>
        </div>
      </div>

      {/* Post Detail */}
      <div className="max-w-4xl mx-auto py-8 px-4">
        <div className="bg-white border border-gray-300 rounded-lg overflow-hidden">
          <div className="lg:flex">
            {/* Image Section - takes more space on desktop */}
            <div className="lg:flex-1 lg:max-w-2xl">
              <Post
                post={post}
                currentUser={currentUser}
                onLike={onLike}
                onComment={onComment}
                onNavigateToProfile={onNavigateToProfile}
                onNavigateToPost={() => {}}
                showAllComments={true}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Main App Component
function App() {
  const [currentPage, setCurrentPage] = useState<Page>('login');
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [posts, setPosts] = useState<PostType[]>([]);
  const [users, setUsers] = useState<Map<string, UserProfile>>(new Map());

  // Initialize mock data
  useEffect(() => {
    initializeMockData();
  }, []);

  const initializeMockData = () => {
    const now = new Date();
    
    // Create mock users
    const mockUsers: UserProfile[] = [
      {
        username: 'johndoe',
        bio: 'Photography enthusiast 📸 | Travel lover ✈️',
        followers: ['janedoe'],
        following: ['janedoe', 'alexchen'],
        posts: []
      },
      {
        username: 'janedoe',
        bio: 'Food blogger & chef 🍕 | Sharing delicious recipes',
        followers: ['johndoe', 'alexchen'],
        following: ['johndoe'],
        posts: []
      },
      {
        username: 'alexchen',
        bio: 'Urban explorer 🏙️ | Architecture & design',
        followers: ['janedoe'],
        following: ['johndoe', 'janedoe'],
        posts: []
      }
    ];

    // Create mock posts
    const mockPosts: PostType[] = [
      {
        id: '1',
        username: 'johndoe',
        imageUrl: 'https://images.unsplash.com/photo-1617634667039-8e4cb277ab46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsYW5kc2NhcGUlMjBuYXR1cmV8ZW58MXx8fHwxNzY1NzA4MDc0fDA&ixlib=rb-4.1.0&q=80&w=1080',
        caption: 'Beautiful mountain landscape at sunset 🌄',
        likes: 42,
        comments: [
          { id: 'c1', username: 'janedoe', text: 'Absolutely stunning!', timestamp: new Date(now.getTime() - 2 * 60 * 60 * 1000) },
          { id: 'c2', username: 'alexchen', text: 'Where is this?', timestamp: new Date(now.getTime() - 1 * 60 * 60 * 1000) }
        ],
        likedBy: ['janedoe', 'alexchen'],
        timestamp: new Date(now.getTime() - 3 * 60 * 60 * 1000)
      },
      {
        id: '2',
        username: 'janedoe',
        imageUrl: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcGhvdG9ncmFwaHl8ZW58MXx8fHwxNzY1NjYxMjUwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        caption: 'Homemade burger night! Recipe coming soon 🍔',
        likes: 67,
        comments: [
          { id: 'c3', username: 'johndoe', text: 'Looks delicious! 😋', timestamp: new Date(now.getTime() - 30 * 60 * 1000) }
        ],
        likedBy: ['johndoe', 'alexchen'],
        timestamp: new Date(now.getTime() - 5 * 60 * 60 * 1000)
      },
      {
        id: '3',
        username: 'alexchen',
        imageUrl: 'https://images.unsplash.com/photo-1617381519460-d87050ddeb92?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXR5JTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc2NTY2MDExMnww&ixlib=rb-4.1.0&q=80&w=1080',
        caption: 'Modern architecture in the city center 🏢',
        likes: 53,
        comments: [
          { id: 'c4', username: 'janedoe', text: 'Love the composition!', timestamp: new Date(now.getTime() - 45 * 60 * 1000) },
          { id: 'c5', username: 'johndoe', text: 'Great shot!', timestamp: new Date(now.getTime() - 20 * 60 * 1000) },
          { id: 'c6', username: 'janedoe', text: 'The lighting is perfect', timestamp: new Date(now.getTime() - 10 * 60 * 1000) }
        ],
        likedBy: ['johndoe', 'janedoe'],
        timestamp: new Date(now.getTime() - 8 * 60 * 60 * 1000)
      },
      {
        id: '4',
        username: 'johndoe',
        imageUrl: 'https://images.unsplash.com/photo-1518757944516-6f13049afe50?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2ZmZWUlMjBsaWZlc3R5bGV8ZW58MXx8fHwxNzY1Njc3MDA5fDA&ixlib=rb-4.1.0&q=80&w=1080',
        caption: 'Morning coffee routine ☕️',
        likes: 38,
        comments: [],
        likedBy: ['janedoe'],
        timestamp: new Date(now.getTime() - 12 * 60 * 60 * 1000)
      },
      {
        id: '5',
        username: 'janedoe',
        imageUrl: 'https://images.unsplash.com/photo-1647962431451-d0fdaf1cf21c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHN1bnNldHxlbnwxfHx8fDE3NjU2Mjg4NTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
        caption: 'Beach vibes and sunset skies 🌅',
        likes: 89,
        comments: [
          { id: 'c7', username: 'alexchen', text: 'Paradise! 🏖️', timestamp: new Date(now.getTime() - 60 * 60 * 1000) }
        ],
        likedBy: ['johndoe', 'alexchen'],
        timestamp: new Date(now.getTime() - 24 * 60 * 60 * 1000)
      },
      {
        id: '6',
        username: 'alexchen',
        imageUrl: 'https://images.unsplash.com/photo-1571513722275-4b41940f54b8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXNoaW9uJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzY1NjA4MjYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
        caption: 'Street style inspiration 👔',
        likes: 71,
        comments: [
          { id: 'c8', username: 'johndoe', text: 'Clean look!', timestamp: new Date(now.getTime() - 90 * 60 * 1000) }
        ],
        likedBy: ['johndoe', 'janedoe'],
        timestamp: new Date(now.getTime() - 48 * 60 * 60 * 1000)
      }
    ];

    // Assign posts to users
    mockUsers.forEach(user => {
      user.posts = mockPosts.filter(post => post.username === user.username);
    });

    const userMap = new Map(mockUsers.map(user => [user.username, user]));
    setUsers(userMap);
    setPosts(mockPosts);
  };

  // Load auth state from localStorage
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const username = localStorage.getItem('username');
    if (token && username) {
      setCurrentUser(username);
      setCurrentPage('home');
    }
  }, []);

  const handleLogin = (username: string, password: string) => {
    // Mock authentication - accept any password
    const token = `token_${username}_${Date.now()}`;
    localStorage.setItem('authToken', token);
    localStorage.setItem('username', username);
    
    // Create user if doesn't exist
    if (!users.has(username)) {
      const newUser: UserProfile = {
        username,
        bio: '',
        followers: [],
        following: [],
        posts: []
      };
      setUsers(new Map(users).set(username, newUser));
    }
    
    setCurrentUser(username);
    setCurrentPage('home');
  };

  const handleSignup = (username: string, email: string, password: string) => {
    // Mock signup
    const token = `token_${username}_${Date.now()}`;
    localStorage.setItem('authToken', token);
    localStorage.setItem('username', username);
    
    const newUser: UserProfile = {
      username,
      bio: '',
      followers: [],
      following: [],
      posts: []
    };
    setUsers(new Map(users).set(username, newUser));
    setCurrentUser(username);
    setCurrentPage('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('username');
    setCurrentUser(null);
    setCurrentPage('login');
  };

  const handleCreatePost = (imageUrl: string, caption: string) => {
    if (!currentUser) return;

    const newPost: PostType = {
      id: `post_${Date.now()}`,
      username: currentUser,
      imageUrl,
      caption,
      likes: 0,
      comments: [],
      likedBy: [],
      timestamp: new Date()
    };

    setPosts([newPost, ...posts]);

    // Update user's posts
    const user = users.get(currentUser);
    if (user) {
      user.posts.unshift(newPost);
      setUsers(new Map(users).set(currentUser, user));
    }
  };

  const handleLike = (postId: string) => {
    if (!currentUser) return;

    setPosts(posts.map(post => {
      if (post.id === postId) {
        const isLiked = post.likedBy.includes(currentUser);
        return {
          ...post,
          likes: isLiked ? post.likes - 1 : post.likes + 1,
          likedBy: isLiked
            ? post.likedBy.filter(u => u !== currentUser)
            : [...post.likedBy, currentUser]
        };
      }
      return post;
    }));

    // Update user posts too
    const updatedUsers = new Map(users);
    updatedUsers.forEach((user, username) => {
      user.posts = user.posts.map(post => {
        if (post.id === postId) {
          const isLiked = post.likedBy.includes(currentUser);
          return {
            ...post,
            likes: isLiked ? post.likes - 1 : post.likes + 1,
            likedBy: isLiked
              ? post.likedBy.filter(u => u !== currentUser)
              : [...post.likedBy, currentUser]
          };
        }
        return post;
      });
    });
    setUsers(updatedUsers);
  };

  const handleComment = (postId: string, text: string) => {
    if (!currentUser) return;

    const newComment: CommentType = {
      id: `comment_${Date.now()}`,
      username: currentUser,
      text,
      timestamp: new Date()
    };

    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    }));

    // Update user posts too
    const updatedUsers = new Map(users);
    updatedUsers.forEach((user, username) => {
      user.posts = user.posts.map(post => {
        if (post.id === postId) {
          return {
            ...post,
            comments: [...post.comments, newComment]
          };
        }
        return post;
      });
    });
    setUsers(updatedUsers);
  };

  const handleFollow = (username: string) => {
    if (!currentUser) return;

    const updatedUsers = new Map(users);
    
    // Add to target user's followers
    const targetUser = updatedUsers.get(username);
    if (targetUser && !targetUser.followers.includes(currentUser)) {
      targetUser.followers.push(currentUser);
      updatedUsers.set(username, targetUser);
    }

    // Add to current user's following
    const currentUserProfile = updatedUsers.get(currentUser);
    if (currentUserProfile && !currentUserProfile.following.includes(username)) {
      currentUserProfile.following.push(username);
      updatedUsers.set(currentUser, currentUserProfile);
    }

    setUsers(updatedUsers);
  };

  const handleUnfollow = (username: string) => {
    if (!currentUser) return;

    const updatedUsers = new Map(users);
    
    // Remove from target user's followers
    const targetUser = updatedUsers.get(username);
    if (targetUser) {
      targetUser.followers = targetUser.followers.filter(u => u !== currentUser);
      updatedUsers.set(username, targetUser);
    }

    // Remove from current user's following
    const currentUserProfile = updatedUsers.get(currentUser);
    if (currentUserProfile) {
      currentUserProfile.following = currentUserProfile.following.filter(u => u !== username);
      updatedUsers.set(currentUser, currentUserProfile);
    }

    setUsers(updatedUsers);
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page);
  };

  // Render different pages based on currentPage
  if (!currentUser) {
    if (currentPage === 'signup') {
      return (
        <Signup
          onSignup={handleSignup}
          onSwitchToLogin={() => setCurrentPage('login')}
        />
      );
    }
    return (
      <Login
        onLogin={handleLogin}
        onSwitchToSignup={() => setCurrentPage('signup')}
      />
    );
  }

  // Get posts for home feed (from users the current user follows)
  const currentUserProfile = users.get(currentUser);
  const followingUsernames = currentUserProfile?.following || [];
  const feedPosts = posts.filter(
    post => followingUsernames.includes(post.username) || post.username === currentUser
  ).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  // Get all posts sorted by timestamp for explore feed
  const allPosts = [...posts].sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar
        currentUser={currentUser}
        onNavigate={handleNavigate}
        onLogout={handleLogout}
        currentPage={currentPage}
      />

      {currentPage === 'home' && (
        <HomeFeed
          posts={feedPosts}
          allPosts={allPosts}
          currentUser={currentUser}
          onLike={handleLike}
          onComment={handleComment}
          onNavigateToProfile={(username) => handleNavigate(`profile-${username}`)}
          onNavigateToPost={(postId) => handleNavigate(`post-${postId}`)}
        />
      )}

      {currentPage === 'create' && (
        <CreatePost
          onCreatePost={handleCreatePost}
          onNavigate={handleNavigate}
        />
      )}

      {currentPage.startsWith('profile-') && (
        <Profile
          profile={users.get(currentPage.replace('profile-', '')) || {
            username: currentPage.replace('profile-', ''),
            bio: '',
            followers: [],
            following: [],
            posts: []
          }}
          currentUser={currentUser}
          onFollow={handleFollow}
          onUnfollow={handleUnfollow}
          onNavigateToPost={(postId) => handleNavigate(`post-${postId}`)}
        />
      )}

      {currentPage.startsWith('post-') && (
        <PostDetail
          post={posts.find(p => p.id === currentPage.replace('post-', '')) || null}
          currentUser={currentUser}
          onLike={handleLike}
          onComment={handleComment}
          onNavigateToProfile={(username) => handleNavigate(`profile-${username}`)}
          onNavigateBack={() => handleNavigate('home')}
        />
      )}
    </div>
  );
}

export default App;

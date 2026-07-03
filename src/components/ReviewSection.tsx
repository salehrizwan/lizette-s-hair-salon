import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, ShieldCheck, PenTool, Check, Filter, X } from 'lucide-react';
import { REVIEWS } from '../data';
import { Review } from '../types';

export default function ReviewSection() {
  const [reviewsList, setReviewsList] = useState<Review[]>([]);
  const [activeFilter, setActiveFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'recent' | 'highest' | 'lowest'>('recent');
  
  // Review writing state
  const [showWriteModal, setShowWriteModal] = useState(false);
  const [newAuthor, setNewAuthor] = useState('');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [successMessage, setSuccessMessage] = useState(false);

  // Load reviews on mount
  useEffect(() => {
    const saved = localStorage.getItem('lizette_reviews');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Review[];
        setReviewsList([...parsed, ...REVIEWS]);
      } catch (e) {
        setReviewsList(REVIEWS);
      }
    } else {
      setReviewsList(REVIEWS);
    }
  }, []);

  const handleWriteReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor || !newComment) return;

    const newRev: Review = {
      id: 'rev-user-' + Math.random().toString(36).substr(2, 9),
      author: newAuthor,
      rating: newRating,
      comment: newComment,
      relativeTime: 'Just now',
      source: 'User',
      isLocal: true
    };

    const updated = [newRev, ...reviewsList.filter(r => r.isLocal)];
    localStorage.setItem('lizette_reviews', JSON.stringify(updated));
    setReviewsList([newRev, ...reviewsList]);
    
    // Reset form
    setNewAuthor('');
    setNewRating(5);
    setNewComment('');
    setSuccessMessage(true);
    setTimeout(() => {
      setSuccessMessage(false);
      setShowWriteModal(false);
    }, 2000);
  };

  // Keywords from prompt review summary
  const KEYWORD_TAGS = [
    { label: 'All Reviews', value: 'all' },
    { label: 'Haircut (6)', value: 'haircut' },
    { label: 'Cleanliness (2)', value: 'cleanliness' },
    { label: 'Kind Owner (2)', value: 'kind owner' },
    { label: 'Nice People (2)', value: 'nice' },
    { label: 'Crying (2)', value: 'crying' },
    { label: 'Work (2)', value: 'work' }
  ];

  // Filtering reviews list
  const filteredReviews = reviewsList.filter(rev => {
    if (activeFilter === 'all') return true;
    const commentLower = rev.comment.toLowerCase();
    
    if (activeFilter === 'haircut') {
      return commentLower.includes('haircut') || commentLower.includes('cut') || commentLower.includes('fade');
    }
    if (activeFilter === 'cleanliness') {
      return commentLower.includes('clean') || commentLower.includes('environment') || commentLower.includes('tidy');
    }
    if (activeFilter === 'kind owner') {
      return commentLower.includes('owner') || commentLower.includes('polite') || commentLower.includes('kind') || commentLower.includes('lizette');
    }
    if (activeFilter === 'nice') {
      return commentLower.includes('nice') || commentLower.includes('friendly') || commentLower.includes('people') || commentLower.includes('welcome');
    }
    if (activeFilter === 'crying') {
      return commentLower.includes('crying') || commentLower.includes('disappointed') || commentLower.includes('sobbed');
    }
    if (activeFilter === 'work') {
      return commentLower.includes('work') || commentLower.includes('service') || commentLower.includes('professional');
    }
    return true;
  });

  // Sorting
  const sortedReviews = [...filteredReviews].sort((a, b) => {
    if (sortBy === 'highest') return b.rating - a.rating;
    if (sortBy === 'lowest') return a.rating - b.rating;
    // 'recent' sorts user reviews first, then by id order
    return (b.source === 'User' ? 1 : 0) - (a.source === 'User' ? 1 : 0);
  });

  return (
    <section id="reviews-section" className="py-20 bg-stone-50 border-y border-stone-200/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="font-display tracking-widest text-xs uppercase text-brand-pink-600 font-bold bg-brand-pink-50 px-3 py-1 rounded-full inline-block mb-3">
            Real Customer Reviews
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-stone-950 font-medium tracking-tight">
            Loved by Haltom City Locals
          </h2>
          <p className="mt-4 text-stone-600 font-sans text-sm md:text-base">
            See why our regular clients rate us 4.5 out of 5 stars based on 98 reviews. We believe in transparency and continuous improvement!
          </p>
        </div>

        {/* Reviews Dashboard Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-stretch">
          
          {/* Summary Box (3 Cols equivalent) */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-8 border border-stone-200/60 shadow-sm flex flex-col justify-between">
            <div>
              <h3 className="text-lg font-serif font-semibold text-stone-900 mb-6">Review Summary</h3>
              
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl font-serif font-black text-brand-charcoal">4.5</span>
                <div>
                  <div className="flex text-amber-400 gap-0.5 mb-1">
                    {[1, 2, 3, 4].map(n => <Star key={n} size={18} fill="currentColor" className="text-amber-400" />)}
                    <Star size={18} fill="currentColor" className="text-amber-400 opacity-50" />
                  </div>
                  <span className="text-xs font-semibold text-stone-500 font-sans uppercase tracking-wider">
                    98 Google Reviews
                  </span>
                </div>
              </div>

              {/* Progress bars */}
              <div className="space-y-2.5">
                {[
                  { star: 5, percent: 78, count: 76 },
                  { star: 4, percent: 14, count: 14 },
                  { star: 3, percent: 4, count: 4 },
                  { star: 2, percent: 2, count: 2 },
                  { star: 1, percent: 2, count: 2 },
                ].map((row) => (
                  <div key={row.star} className="flex items-center gap-3 text-xs">
                    <span className="w-3 text-stone-600 font-medium">{row.star}</span>
                    <div className="flex-1 h-2 bg-stone-100 rounded-full overflow-hidden">
                      <div className="h-full bg-brand-pink-500 rounded-full" style={{ width: `${row.percent}%` }} />
                    </div>
                    <span className="w-8 text-right text-stone-400 font-medium">{row.count}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-8 border-t border-stone-100 mt-8 flex flex-col gap-3">
              <button
                id="btn-write-review-trigger"
                onClick={() => setShowWriteModal(true)}
                className="w-full py-3 bg-brand-charcoal hover:bg-brand-pink-600 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-2 shadow-sm"
              >
                <PenTool size={14} />
                Write a Review
              </button>
              <div className="text-[10px] text-center text-stone-400 flex items-center justify-center gap-1.5 font-sans">
                <ShieldCheck size={12} className="text-brand-pink-600" /> Verified Haltom City Location Reviews
              </div>
            </div>
          </div>

          {/* List and Filters Box (8 Cols equivalent) */}
          <div className="lg:col-span-8 flex flex-col">
            
            {/* Filter tags panel */}
            <div className="bg-white rounded-2xl p-4 border border-stone-200/60 shadow-sm mb-6">
              <div className="flex items-center gap-2 mb-3">
                <Filter size={14} className="text-brand-pink-600" />
                <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">Filter Reviews by Keywords:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {KEYWORD_TAGS.map((tag) => (
                  <button
                    key={tag.value}
                    id={`tag-filter-${tag.value.replace(' ', '_')}`}
                    onClick={() => setActiveFilter(tag.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      activeFilter === tag.value
                        ? 'bg-brand-pink-600 text-white font-bold'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200/60'
                    }`}
                  >
                    {tag.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sort & List header */}
            <div className="flex justify-between items-center mb-4 px-2">
              <span className="text-xs text-stone-500 font-semibold font-sans">
                Showing {sortedReviews.length} of {reviewsList.length} reviews
              </span>
              <div className="flex items-center gap-1.5">
                <span className="text-xs text-stone-400 font-medium">Sort:</span>
                <select
                  id="review-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-transparent border-0 text-xs font-bold text-stone-700 focus:outline-none focus:ring-0 cursor-pointer"
                >
                  <option value="recent">Most Recent</option>
                  <option value="highest">Highest Star</option>
                  <option value="lowest">Lowest Star</option>
                </select>
              </div>
            </div>

            {/* Reviews Scrolling List */}
            <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {sortedReviews.map((rev) => (
                  <motion.div
                    key={rev.id}
                    layout
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-5 bg-white border border-stone-200/50 rounded-2xl shadow-sm space-y-2.5 relative"
                  >
                    {/* Source label */}
                    <span className="absolute top-5 right-5 text-[9px] font-bold text-stone-400 uppercase tracking-widest bg-stone-50 border border-stone-200/50 px-2 py-0.5 rounded-full">
                      {rev.source} Review
                    </span>

                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-serif font-bold text-stone-950 text-sm md:text-base flex items-center gap-1.5">
                          {rev.author}
                          {rev.rating >= 4 && (
                            <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-bold">
                              ✓
                            </span>
                          )}
                        </h4>
                        <span className="text-[10px] font-semibold text-stone-400 font-mono">
                          {rev.relativeTime}
                        </span>
                      </div>
                    </div>

                    {/* Stars */}
                    <div className="flex text-amber-400 gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star 
                          key={i} 
                          size={14} 
                          fill={i < rev.rating ? "currentColor" : "none"} 
                          className={i < rev.rating ? "text-amber-400" : "text-stone-200"} 
                        />
                      ))}
                    </div>

                    <p className="text-xs md:text-sm text-stone-600 leading-relaxed font-sans italic">
                      "{rev.comment}"
                    </p>
                  </motion.div>
                ))}
              </AnimatePresence>

              {sortedReviews.length === 0 && (
                <div className="text-center py-12 bg-white rounded-2xl border border-stone-200/50">
                  <p className="text-sm text-stone-500">No reviews found matching the filter.</p>
                  <button
                    id="reset-review-filters"
                    onClick={() => setActiveFilter('all')}
                    className="mt-3 text-xs font-semibold text-brand-pink-600 underline"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>

      {/* Write a Review Modal Form */}
      <AnimatePresence>
        {showWriteModal && (
          <div id="review-form-modal-container" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-xl"
            >
              <div className="flex justify-between items-center pb-4 border-b border-stone-100 mb-4">
                <h3 className="text-lg font-serif font-semibold text-stone-900">
                  Write Your Review
                </h3>
                <button
                  id="close-review-form-modal"
                  onClick={() => setShowWriteModal(false)}
                  className="p-1 text-stone-400 hover:text-stone-800 rounded-full"
                >
                  <X size={18} />
                </button>
              </div>

              {successMessage ? (
                <div className="text-center py-10 space-y-3">
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center mx-auto text-emerald-600 border border-emerald-100 mb-2">
                    <Check size={24} />
                  </div>
                  <h4 className="font-serif text-lg font-bold text-stone-900">Review Submitted!</h4>
                  <p className="text-xs text-stone-500">Thank you for your valuable feedback.</p>
                </div>
              ) : (
                <form onSubmit={handleWriteReview} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="review-input-name"
                      required
                      placeholder="Enter your name"
                      value={newAuthor}
                      onChange={(e) => setNewAuthor(e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-pink-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                      Star Rating
                    </label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          id={`star-btn-${star}`}
                          onClick={() => setNewRating(star)}
                          className="text-amber-400 focus:outline-none transform hover:scale-110 transition-transform"
                        >
                          <Star
                            size={28}
                            fill={star <= newRating ? 'currentColor' : 'none'}
                            className={star <= newRating ? 'text-amber-400' : 'text-stone-300'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                      Your Experience
                    </label>
                    <textarea
                      required
                      rows={4}
                      id="review-input-comment"
                      placeholder="Share your hair haircut, color, or overall salon experience..."
                      value={newComment}
                      onChange={(e) => setNewComment(e.target.value)}
                      className="w-full px-3 py-2 border border-stone-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-brand-pink-500"
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-review-button"
                    className="w-full py-3 bg-brand-pink-600 hover:bg-brand-pink-700 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors duration-300 shadow-sm"
                  >
                    Submit Review
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

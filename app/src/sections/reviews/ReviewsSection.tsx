import { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Star, Send, MessageSquare } from 'lucide-react';
import { api } from '../../lib/api';

interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  created_at: string;
  event_id?: number;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          size={14}
          className={star <= rating ? 'text-blood-red fill-blood-red' : 'text-warm-white/20'}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review, index }: { review: Review; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="bg-off-black border border-pure-white/10 p-5 rounded-sm hover:border-blood-red/20 transition-colors duration-300"
    >
      <div className="flex items-center gap-3 mb-3">
        <div className="w-9 h-9 rounded-full bg-blood-red/20 flex items-center justify-center">
          <span className="font-caption text-blood-red text-sm font-bold">
            {review.name.charAt(0).toUpperCase()}
          </span>
        </div>
        <div>
          <p className="font-caption text-pure-white text-sm">{review.name}</p>
          <StarRating rating={review.rating} />
        </div>
      </div>
      <p className="font-body text-warm-white/70 text-sm leading-relaxed">
        {review.comment}
      </p>
    </motion.div>
  );
}

export default function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: '', rating: 5, comment: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    api.getReviews()
      .then((data) => { setReviews(data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.comment.trim()) return;
    setSubmitting(true);
    try {
      await api.createReview({
        name: formData.name.trim(),
        rating: formData.rating,
        comment: formData.comment.trim(),
      });
      setSubmitted(true);
      setFormData({ name: '', rating: 5, comment: '' });
      setTimeout(() => setSubmitted(false), 4000);
    } catch {
      // show error silently
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section ref={sectionRef} className="section-pad bg-true-black" id="reviews">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
        >
          <div>
            <span className="font-caption text-blood-red tracking-[0.2em] text-xs uppercase">
              Testimonials
            </span>
            <h2 className="font-h2 text-pure-white mt-2">What People Say</h2>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="inline-flex items-center gap-2 font-caption text-xs text-pure-white bg-blood-red px-5 py-2.5 hover:bg-blood-red/90 transition-all duration-300"
          >
            <MessageSquare size={14} />
            Write a Review
          </button>
        </motion.div>

        {/* Review Form */}
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-10"
          >
            <div className="max-w-xl bg-off-black border border-pure-white/10 p-6 rounded-sm">
              <h3 className="font-h3 text-pure-white text-base mb-4">Share Your Experience</h3>
              {submitted ? (
                <p className="font-body text-green-400 text-sm">
                  Thank you! Your review has been submitted and will appear after approval.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="font-caption text-warm-white/60 text-xs mb-1.5 block">Name</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-true-black border border-pure-white/10 rounded-sm px-3 py-2 font-body text-sm text-pure-white focus:outline-none focus:border-blood-red/50"
                      placeholder="Your name"
                      required
                    />
                  </div>
                  <div>
                    <label className="font-caption text-warm-white/60 text-xs mb-1.5 block">Rating</label>
                    <div className="flex gap-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setFormData({ ...formData, rating: star })}
                          className="transition-transform hover:scale-110"
                        >
                          <Star
                            size={22}
                            className={star <= formData.rating ? 'text-blood-red fill-blood-red' : 'text-warm-white/20'}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="font-caption text-warm-white/60 text-xs mb-1.5 block">Your Review</label>
                    <textarea
                      value={formData.comment}
                      onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                      className="w-full bg-true-black border border-pure-white/10 rounded-sm px-3 py-2 font-body text-sm text-pure-white focus:outline-none focus:border-blood-red/50 resize-none"
                      rows={4}
                      placeholder="Tell us about your experience..."
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center gap-2 font-caption text-xs text-pure-white bg-blood-red px-5 py-2.5 hover:bg-blood-red/90 transition-all duration-300 disabled:opacity-50"
                  >
                    <Send size={12} />
                    {submitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        )}

        {/* Reviews Grid */}
        {loading ? (
          <p className="font-caption text-pure-white/40 text-center py-12">Loading reviews...</p>
        ) : reviews.length === 0 ? (
          <div className="text-center py-12 border border-pure-white/10 rounded-sm">
            <MessageSquare size={32} className="text-warm-white/20 mx-auto mb-3" />
            <p className="font-body text-warm-white/50 text-sm">No reviews yet. Be the first to share your experience!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.map((review, index) => (
              <ReviewCard key={review.id} review={review} index={index} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

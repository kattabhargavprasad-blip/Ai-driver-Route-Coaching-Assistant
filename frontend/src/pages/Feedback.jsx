import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Send, CheckCircle, MessageSquare, ThumbsUp, Zap } from 'lucide-react';
import toast from 'react-hot-toast';
import { useRoute } from '../context/RouteContext';

const QUALITY_TAGS = [
  'Accurate Route', 'Good Fuel Estimate', 'Great Rest Stops', 'Saved Time', 
  'Avoided Traffic', 'Toll-Free Success', 'Clear Instructions', 'Fast Generation'
];

export default function Feedback() {
  const { history } = useRoute();
  const [rating, setRating] = useState(0);
  const [hovered, setHovered] = useState(0);
  const [comment, setComment] = useState('');
  const [selectedRoute, setSelectedRoute] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const toggleTag = (tag) => {
    setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) { toast.error('Please select a star rating'); return; }
    setSubmitting(true);
    await new Promise(res => setTimeout(res, 1200));
    setSubmitting(false);
    setSubmitted(true);
    toast.success('Thank you for your feedback! 🎉');
  };

  if (submitted) {
    return (
      <div style={{ paddingTop: '70px', minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <motion.div className="glass-card" style={{ padding: '60px 40px', textAlign: 'center', maxWidth: '480px' }}
          initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring' }}>
          <motion.div animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }} transition={{ duration: 0.6 }}>
            <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'linear-gradient(135deg, #10B981, #06D6A0)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
              <CheckCircle size={40} color="white" />
            </div>
          </motion.div>
          <h2 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '1.8rem', fontWeight: 800, color: 'var(--text)', marginBottom: '12px' }}>
            Feedback Submitted!
          </h2>
          <p style={{ color: '#94A3B8', lineHeight: 1.7, marginBottom: '24px' }}>
            Thank you for helping us improve the AI Route Coaching Assistant. Your feedback shapes the future of smart transportation.
          </p>
          <div style={{ display: 'flex', gap: '4px', justifyContent: 'center', marginBottom: '24px' }}>
            {[...Array(5)].map((_, i) => <Star key={i} size={24} fill={i < rating ? '#F59E0B' : 'none'} color="#F59E0B" />)}
          </div>
          <button onClick={() => { setSubmitted(false); setRating(0); setComment(''); setSelectedTags([]); }} className="btn-primary">
            Submit Another Feedback
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ paddingTop: '70px', minHeight: '100vh', background: 'var(--bg)' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '40px 24px' }}>
        
        <motion.div style={{ textAlign: 'center', marginBottom: '40px' }}
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
          <div className="badge badge-blue" style={{ marginBottom: '14px' }}><MessageSquare size={12} /> Driver Feedback</div>
          <h1 style={{ fontFamily: 'Outfit,sans-serif', fontSize: '2.2rem', fontWeight: 900, color: 'var(--text)', marginBottom: '10px' }}>
            Rate Your <span className="gradient-text">Route Experience</span>
          </h1>
          <p style={{ color: '#94A3B8', fontSize: '1rem' }}>
            Your feedback helps our AI improve route recommendations for all drivers
          </p>
        </motion.div>

        <motion.div className="glass-card" style={{ padding: '36px' }}
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            
            {/* Star Rating */}
            <div style={{ textAlign: 'center' }}>
              <label style={{ display: 'block', fontWeight: 700, fontSize: '1rem', color: 'var(--text)', marginBottom: '16px' }}>
                How would you rate this route? *
              </label>
              <div className="star-rating" style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                {[1,2,3,4,5].map(star => (
                  <button key={star} type="button"
                    onMouseEnter={() => setHovered(star)} onMouseLeave={() => setHovered(0)}
                    onClick={() => setRating(star)}>
                    <motion.div whileHover={{ scale: 1.2 }} whileTap={{ scale: 0.9 }}>
                      <Star size={40}
                        fill={star <= (hovered || rating) ? '#F59E0B' : 'none'}
                        color={star <= (hovered || rating) ? '#F59E0B' : '#94A3B8'}
                        style={{ transition: 'all 0.15s' }} />
                    </motion.div>
                  </button>
                ))}
              </div>
              {rating > 0 && (
                <motion.div initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                  style={{ marginTop: '10px', color: '#F59E0B', fontWeight: 600, fontSize: '0.9rem' }}>
                  {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent!'][rating]}
                </motion.div>
              )}
            </div>

            {/* Select Route */}
            {history.length > 0 && (
              <div>
                <label style={{ display: 'block', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text)', marginBottom: '8px' }}>
                  Which route are you rating?
                </label>
                <select className="input-field" value={selectedRoute} onChange={e => setSelectedRoute(e.target.value)}>
                  <option value="">General feedback</option>
                  {history.slice(0, 10).map(r => (
                    <option key={r.id} value={r.id}>{r.source} → {r.destination} ({r.vehicleType})</option>
                  ))}
                </select>
              </div>
            )}

            {/* Quality Tags */}
            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text)', marginBottom: '12px' }}>
                What did you like? (select all that apply)
              </label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                {QUALITY_TAGS.map(tag => (
                  <motion.button key={tag} type="button" onClick={() => toggleTag(tag)}
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    style={{
                      padding: '8px 14px', borderRadius: '100px', fontSize: '0.8rem', fontWeight: 600,
                      border: `1.5px solid ${selectedTags.includes(tag) ? '#2563EB' : 'rgba(99,102,241,0.2)'}`,
                      background: selectedTags.includes(tag) ? 'rgba(37,99,235,0.1)' : 'transparent',
                      color: selectedTags.includes(tag) ? '#2563EB' : '#94A3B8',
                      cursor: 'pointer', transition: 'all 0.2s', fontFamily: 'Inter,sans-serif'
                    }}>
                    {selectedTags.includes(tag) ? '✓ ' : ''}{tag}
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Comment */}
            <div>
              <label style={{ display: 'block', fontWeight: 600, fontSize: '0.875rem', color: 'var(--text)', marginBottom: '8px' }}>
                Additional Comments
              </label>
              <textarea className="input-field" value={comment} onChange={e => setComment(e.target.value)}
                placeholder="Tell us about your experience with this route... Was the AI recommendation accurate? Were the fuel stops helpful?"
                rows={4} style={{ resize: 'vertical', lineHeight: 1.6 }} />
              <div style={{ textAlign: 'right', fontSize: '0.75rem', color: '#94A3B8', marginTop: '4px' }}>
                {comment.length}/500
              </div>
            </div>

            {/* Submit */}
            <motion.button type="submit" className="btn-primary" disabled={submitting}
              whileHover={{ scale: submitting ? 1 : 1.02 }}
              style={{ width: '100%', padding: '16px', fontSize: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
              {submitting ? (
                <><div className="loading-dot" /><div className="loading-dot" /><div className="loading-dot" /></>
              ) : (
                <><Send size={18} /> Submit Feedback</>
              )}
            </motion.button>
          </form>
        </motion.div>

        {/* Bottom info */}
        <motion.div style={{ marginTop: '24px', padding: '16px 20px', borderRadius: '12px', background: 'rgba(37,99,235,0.06)', border: '1px solid rgba(37,99,235,0.15)', display: 'flex', gap: '12px', alignItems: 'center' }}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <Zap size={18} color="#2563EB" />
          <div style={{ fontSize: '0.82rem', color: '#94A3B8', lineHeight: 1.6 }}>
            Your feedback directly trains our AI model. Routes rated highly are used as references for future route optimization, improving accuracy for all Manivtha drivers.
          </div>
        </motion.div>
      </div>
    </div>
  );
}

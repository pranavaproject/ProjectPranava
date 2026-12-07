'use client';

import React, { useState, useEffect } from 'react';
import type { SlokaComment } from '@/data/devotional/bhagavad-gita';
import { MessageCircleHeart, ThumbsUp, Send, MapPin, Sparkles } from 'lucide-react';

interface SlokaCommentsProps {
  slokaId: string;
  slokaLabel: string;
  initialComments: SlokaComment[];
}

export default function SlokaComments({
  slokaId,
  slokaLabel,
  initialComments,
}: SlokaCommentsProps) {
  const storageKey = `truhetu-devotional-comments-${slokaId}`;
  const upvoteKey = `truhetu-devotional-upvotes-${slokaId}`;

  const [comments, setComments] = useState<SlokaComment[]>(initialComments);
  const [upvotedIds, setUpvotedIds] = useState<string[]>([]);
  const [author, setAuthor] = useState('');
  const [location, setLocation] = useState('');
  const [reflection, setReflection] = useState('');
  const [submittedNotice, setSubmittedNotice] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setComments([...parsed, ...initialComments]);
        }
      } else {
        setComments(initialComments);
      }

      const savedUpvotes = localStorage.getItem(upvoteKey);
      if (savedUpvotes) {
        setUpvotedIds(JSON.parse(savedUpvotes));
      } else {
        setUpvotedIds([]);
      }
    } catch {
      setComments(initialComments);
    }
  }, [slokaId, initialComments, storageKey, upvoteKey]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!author.trim() || !reflection.trim()) return;

    const newComment: SlokaComment = {
      id: `local-${Date.now()}`,
      author: author.trim(),
      location: location.trim() || 'Seeker',
      postedAt: 'Just now',
      reflection: reflection.trim(),
      upvotes: 1,
    };

    try {
      const existingRaw = localStorage.getItem(storageKey);
      const existingLocal: SlokaComment[] = existingRaw ? JSON.parse(existingRaw) : [];
      const updatedLocal = [newComment, ...existingLocal];
      localStorage.setItem(storageKey, JSON.stringify(updatedLocal));
      setComments([newComment, ...comments]);
    } catch {
      setComments([newComment, ...comments]);
    }

    setAuthor('');
    setLocation('');
    setReflection('');
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 3500);
  };

  const toggleUpvote = (commentId: string) => {
    const already = upvotedIds.includes(commentId);
    const nextUpvoted = already
      ? upvotedIds.filter((id) => id !== commentId)
      : [...upvotedIds, commentId];

    setUpvotedIds(nextUpvoted);
    try {
      localStorage.setItem(upvoteKey, JSON.stringify(nextUpvoted));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      id="comments"
      style={{
        background: '#FFFFFF',
        border: '1px solid #E8DEC9',
        borderRadius: '18px',
        padding: '28px',
        boxShadow: '0 6px 24px rgba(36, 20, 14, 0.04)',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '12px',
          marginBottom: '20px',
          paddingBottom: '16px',
          borderBottom: '1px solid #F1E8D9',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div
            style={{
              width: '38px',
              height: '38px',
              borderRadius: '10px',
              background: '#FDF0E6',
              color: '#B84A14',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <MessageCircleHeart size={19} />
          </div>
          <div>
            <h3
              style={{
                fontFamily: "'Source Serif 4', Georgia, serif",
                fontSize: '21px',
                fontWeight: 700,
                color: '#24140E',
                margin: 0,
              }}
            >
              Satsanga Reflections &amp; Comments
            </h3>
            <p style={{ margin: '2px 0 0', fontSize: '13px', color: '#7C665A' }}>
              Share how <strong>{slokaLabel}</strong> resonates in your life or ask a question about the meaning.
            </p>
          </div>
        </div>
        <span
          style={{
            fontSize: '12.5px',
            fontWeight: 600,
            color: '#8C3308',
            background: '#FDF0E6',
            border: '1px solid #F3D1B8',
            padding: '5px 12px',
            borderRadius: '999px',
          }}
        >
          {comments.length} {comments.length === 1 ? 'Reflection' : 'Reflections'}
        </span>
      </div>

      {/* Add Comment Form */}
      <form
        onSubmit={handleSubmit}
        style={{
          background: '#FBF7F0',
          border: '1px solid #EAE0D0',
          borderRadius: '14px',
          padding: '18px',
          marginBottom: '24px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '12px',
            marginBottom: '12px',
          }}
        >
          <div>
            <label
              htmlFor={`comment-name-${slokaId}`}
              style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#4F3A30', marginBottom: '5px' }}
            >
              Your Name *
            </label>
            <input
              id={`comment-name-${slokaId}`}
              type="text"
              required
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder="e.g., Aarav Sharma"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '9px',
                border: '1px solid #D9CCB6',
                background: '#FFFFFF',
                fontSize: '13.5px',
                color: '#24140E',
                outline: 'none',
              }}
            />
          </div>
          <div>
            <label
              htmlFor={`comment-loc-${slokaId}`}
              style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#4F3A30', marginBottom: '5px' }}
            >
              City / Tradition (Optional)
            </label>
            <input
              id={`comment-loc-${slokaId}`}
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="e.g., Varanasi or Student"
              style={{
                width: '100%',
                padding: '10px 12px',
                borderRadius: '9px',
                border: '1px solid #D9CCB6',
                background: '#FFFFFF',
                fontSize: '13.5px',
                color: '#24140E',
                outline: 'none',
              }}
            />
          </div>
        </div>

        <div style={{ marginBottom: '12px' }}>
          <label
            htmlFor={`comment-text-${slokaId}`}
            style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#4F3A30', marginBottom: '5px' }}
          >
            Your Reflection or Question *
          </label>
          <textarea
            id={`comment-text-${slokaId}`}
            required
            rows={3}
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="Write your insight, real-life example, or question on this sloka..."
            style={{
              width: '100%',
              padding: '11px 12px',
              borderRadius: '9px',
              border: '1px solid #D9CCB6',
              background: '#FFFFFF',
              fontSize: '13.5px',
              lineHeight: 1.6,
              color: '#24140E',
              resize: 'vertical',
              outline: 'none',
            }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
          <span style={{ fontSize: '12px', color: '#7C665A', display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <Sparkles size={13} color="#A97424" /> Keep discussions respectful, devotional, and thoughtful.
          </span>
          <button
            type="submit"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '7px',
              background: '#B84A14',
              color: '#FFFFFF',
              border: 'none',
              borderRadius: '9px',
              padding: '10px 18px',
              fontSize: '13.5px',
              fontWeight: 600,
              cursor: 'pointer',
              boxShadow: '0 4px 12px rgba(184, 74, 20, 0.22)',
            }}
          >
            <Send size={14} /> Post Reflection
          </button>
        </div>

        {submittedNotice && (
          <div
            style={{
              marginTop: '12px',
              padding: '9px 12px',
              borderRadius: '8px',
              background: '#ECFDF5',
              border: '1px solid #A7F3D0',
              color: '#065F46',
              fontSize: '13px',
              fontWeight: 500,
            }}
          >
            Your reflection has been added to this sloka!
          </div>
        )}
      </form>

      {/* Comment List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
        {comments.map((comment) => {
          const isUpvoted = upvotedIds.includes(comment.id);
          const count = comment.upvotes + (isUpvoted ? 1 : 0);
          return (
            <div
              key={comment.id}
              style={{
                background: '#FFFDF9',
                border: '1px solid #EFE5D5',
                borderRadius: '13px',
                padding: '16px 18px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '8px',
                  marginBottom: '8px',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div
                    style={{
                      width: '32px',
                      height: '32px',
                      borderRadius: '50%',
                      background: '#F3E5D0',
                      color: '#6E2A0B',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: '13px',
                    }}
                  >
                    {comment.author.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '14px', color: '#24140E' }}>{comment.author}</div>
                    <div style={{ fontSize: '11.5px', color: '#7C665A', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '3px' }}>
                        <MapPin size={11} /> {comment.location}
                      </span>
                      <span>•</span>
                      <span>{comment.postedAt}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => toggleUpvote(comment.id)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '6px',
                    padding: '5px 11px',
                    borderRadius: '999px',
                    border: isUpvoted ? '1px solid #B84A14' : '1px solid #E5D9C3',
                    background: isUpvoted ? '#FDF0E6' : '#FFFFFF',
                    color: isUpvoted ? '#B84A14' : '#5E493E',
                    fontSize: '12px',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  <ThumbsUp size={12} /> {count}
                </button>
              </div>
              <p style={{ margin: 0, fontSize: '14px', lineHeight: 1.68, color: '#3E2B22' }}>
                {comment.reflection}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

import React, { useState, useEffect } from 'react';
import { ThumbsUp, Send, Trash2, Edit3 } from 'lucide-react';
import { commentService } from '../services/commentService';
import { likeService } from '../services/likeService';
import { useAuth } from '../hooks/useAuth';
import { formatAgo } from '../utils/formatters';

const CommentSection = ({ videoId }) => {
  const { user, isAuthenticated } = useAuth();
  const [comments, setComments] = useState([]);
  const [totalComments, setTotalComments] = useState(0);
  const [newComment, setNewComment] = useState('');
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState('');

  const fetchComments = async () => {
    if (!videoId) return;
    setLoading(true);
    try {
      const res = await commentService.getVideoComments(videoId);
      setComments(res.data?.comments || []);
      setTotalComments(res.data?.totalComments || 0);
    } catch (err) {
      console.error('Failed to fetch comments', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComments();
  }, [videoId]);

  const handleAddComment = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    try {
      await commentService.addComment(videoId, newComment);
      setNewComment('');
      fetchComments();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to post comment');
    }
  };

  const handleUpdateComment = async (commentId) => {
    if (!editContent.trim()) return;
    try {
      await commentService.updateComment(commentId, editContent);
      setEditingId(null);
      fetchComments();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to update comment');
    }
  };

  const handleDeleteComment = async (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    try {
      await commentService.deleteComment(commentId);
      fetchComments();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to delete comment');
    }
  };

  const handleLikeComment = async (commentId) => {
    try {
      await likeService.toggleCommentLike(commentId);
      fetchComments();
    } catch (err) {
      console.error('Failed to like comment', err);
    }
  };

  return (
    <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <h3 style={{ fontSize: '1.1rem', fontWeight: '700' }}>{totalComments} Comments</h3>

      {isAuthenticated && (
        <form onSubmit={handleAddComment} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
          <img
            src={user?.avatar || 'https://via.placeholder.com/150'}
            alt={user?.username}
            className="avatar-img"
          />
          <div style={{ flex: 1, display: 'flex', gap: '0.5rem' }}>
            <input
              type="text"
              className="form-control"
              placeholder="Add a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <button type="submit" className="btn btn-primary btn-sm" disabled={!newComment.trim()}>
              <Send size={16} />
            </button>
          </div>
        </form>
      )}

      {loading ? (
        <p style={{ color: 'var(--text-muted)' }}>Loading comments...</p>
      ) : comments.length === 0 ? (
        <p style={{ color: 'var(--text-muted)' }}>No comments yet. Be the first to comment!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          {comments.map((comment) => {
            const commentOwner = comment.owner || {};
            const isOwner = user?._id === commentOwner._id;

            return (
              <div key={comment._id} style={{ display: 'flex', gap: '1rem', alignItems: 'flex-start' }}>
                <img
                  src={commentOwner.avatar || 'https://via.placeholder.com/150'}
                  alt={commentOwner.username}
                  className="avatar-img"
                />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                    <span style={{ fontWeight: '600', fontSize: '0.85rem' }}>@{commentOwner.username || 'user'}</span>
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>
                      {formatAgo(comment.createdAt)}
                    </span>
                  </div>

                  {editingId === comment._id ? (
                    <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
                      <input
                        type="text"
                        className="form-control"
                        value={editContent}
                        onChange={(e) => setEditContent(e.target.value)}
                      />
                      <button className="btn btn-primary btn-sm" onClick={() => handleUpdateComment(comment._id)}>
                        Save
                      </button>
                      <button className="btn btn-secondary btn-sm" onClick={() => setEditingId(null)}>
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                      {comment.content}
                    </p>
                  )}

                  <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                    <button
                      onClick={() => handleLikeComment(comment._id)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.3rem',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      <ThumbsUp size={14} />
                    </button>

                    {isOwner && editingId !== comment._id && (
                      <>
                        <button
                          onClick={() => {
                            setEditingId(comment._id);
                            setEditContent(comment.content);
                          }}
                          style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}
                        >
                          <Edit3 size={14} />
                        </button>
                        <button
                          onClick={() => handleDeleteComment(comment._id)}
                          style={{ color: '#ef4444', fontSize: '0.8rem' }}
                        >
                          <Trash2 size={14} />
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default CommentSection;

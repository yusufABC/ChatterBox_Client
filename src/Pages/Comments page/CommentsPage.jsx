import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';
import UseAuth from '../../Hooks/UseAuth';

const FEEDBACK_OPTIONS = [
  'Inappropriate language',
  'Spam or advertising',
  'Off-topic or irrelevant',
];

const truncateText = (text, maxLength = 20) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

const CommentsPage = () => {
  const { postId } = useParams();
  const axiosSecure = useAxiosSecure();
  const {user}=UseAuth()

  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  // Track feedback selected and report status per comment
  const [feedbacks, setFeedbacks] = useState({}); // { commentId: feedback }
  const [reported, setReported] = useState({}); // { commentId: true/false }
  const [modalComment, setModalComment] = useState(null);

  useEffect(() => {
    async function fetchComments() {
      try {
        setLoading(true);
        const res = await axiosSecure.get(`/comments/${postId}`);
        setComments(res.data);
      } catch (error) {
        console.error('Failed to load comments', error);
      } finally {
        setLoading(false);
      }
    }
    fetchComments();
  }, [postId, axiosSecure]);

  const handleFeedbackChange = (commentId, value) => {
    setFeedbacks(prev => ({ ...prev, [commentId]: value }));
  };

  const handleReport = async (commentId) => {
    const feedback = feedbacks[commentId];
    if (!feedback) return;



    try {
      // Send report to backend (you'll need to implement this endpoint)
      await axiosSecure.post(`/comments/${commentId}/report`, { feedback, reporterEmail: user?.email || 'Anonymous' });

      setReported(prev => ({ ...prev, [commentId]: true }));
      Swal.fire('Reported!', 'Thank you for your feedback.', 'success');
    } catch (error) {
      console.error('Failed to report comment', error);
      Swal.fire('Error', 'Failed to report comment.', 'error');
    }
  };

  if (loading) return <p className="text-center mt-5">Loading comments...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-base-200 rounded-lg shadow mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-center">Comments</h2>

      {comments.length === 0 ? (
        <p className="text-center text-gray-500">No comments yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr className="bg-base-300">
                <th>Email</th>
                <th>Comment</th>
                <th>Feedback</th>
                <th>Report</th>
              </tr>
            </thead>
            <tbody>
              {comments.map(({ _id, userEmail, text }) => {
                const isReported = reported[_id];
                const selectedFeedback = feedbacks[_id] || '';

                return (
                  <tr key={_id}>
                    <td className="break-all">{userEmail || 'Unknown'}</td>
                    <td>
                      {text.length > 20 ? (
                        <>
                          {truncateText(text)}
                          {' '}
                          <button
                            className="text-blue-600 underline hover:text-blue-800"
                            onClick={() => setModalComment(text)}
                          >
                            Read More
                          </button>
                        </>
                      ) : (
                        text
                      )}
                    </td>
                    <td>
                      <select
                        className="select select-bordered w-full max-w-xs"
                        value={selectedFeedback}
                        onChange={(e) => handleFeedbackChange(_id, e.target.value)}
                        disabled={isReported}
                      >
                        <option value="">Select feedback</option>
                        {FEEDBACK_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td>
                      <button
                        className={`btn btn-sm ${isReported ? 'btn-disabled' : 'btn-error'}`}
                        disabled={!selectedFeedback || isReported}
                        onClick={() => handleReport(_id)}
                      >
                        Report
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {/* Modal */}
      {modalComment && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
          onClick={() => setModalComment(null)}
        >
          <div
            className="bg-white p-6 rounded shadow-lg max-w-lg max-h-[80vh] overflow-auto"
            onClick={e => e.stopPropagation()}
          >
            <h3 className="text-xl font-semibold mb-4">Full Comment</h3>
            <p>{modalComment}</p>
            <button
              className="btn btn-primary mt-6"
              onClick={() => setModalComment(null)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommentsPage;

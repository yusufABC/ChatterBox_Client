import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';

const AdminReportsPage = () => {
  const axiosSecure = useAxiosSecure();
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalComment, setModalComment] = useState(null);

  useEffect(() => {
    async function fetchReports() {
      try {
        setLoading(true);
        const res = await axiosSecure.get('/admin/reports');
        setReports(res.data);
        console.log(res)
      } catch (error) {
        console.error(error);
        Swal.fire('Error', 'Failed to load reports', 'error');
      } finally {
        setLoading(false);
      }
    }
    fetchReports();
  }, [axiosSecure]);

  const handleResolve = async (reportId) => {
    try {
      await axiosSecure.patch(`/admin/reports/${reportId}/resolve`);
      setReports(prev => prev.filter(r => r._id !== reportId));
      Swal.fire('Resolved', 'Report dismissed', 'success');
    } catch (err) {
      Swal.fire('Error', 'Failed to resolve report', err.message);
    }
  };

  const handleDeleteComment = async (commentId, reportId) => {
    try {
      await axiosSecure.delete(`/admin/comments/${commentId}`);
      await handleResolve(reportId);
      Swal.fire('Deleted', 'Comment deleted successfully', 'success');
    } catch (err) {
      Swal.fire('Error', 'Failed to delete comment', err.message);
    }
  };

  if (loading) return <p className="text-center mt-5">Loading reports...</p>;

  if (reports?.length === 0)
    return <p className="text-center mt-5">No reports to review.</p>;

  return (
    <div className="max-w-6xl mx-auto p-6 bg-base-200 rounded-lg shadow mt-6">
      <h2 className="text-3xl font-bold mb-6 text-center">Reported Comments</h2>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead>
            <tr className="bg-base-300">
              <th>Commenter Email</th>
              <th>Comment</th>
              <th>Feedback</th>
              <th>Reported By</th>
              <th>Reported At</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r._id}>
                <td className="break-all">{r.commentUserEmail || 'Unknown'}</td>
                <td>
                  {r.commentText?.length > 50 ? (
                    <>
                      {r.commentText.slice(0, 50)}...
                      <button
                        className="text-blue-600 underline ml-2"
                        onClick={() => setModalComment(r.commentText)}
                      >
                        Read More
                      </button>
                    </>
                  ) : (
                    r.commentText
                  )}
                </td>
                <td>{r.feedback}</td>
                <td>{r.reporterEmail || 'Anonymous'}</td>
                <td>{new Date(r.reportedAt).toLocaleString()}</td>
                <td className="flex gap-2">
                  <button
                    className="btn btn-sm btn-error"
                    onClick={() => handleDeleteComment(r.commentId, r._id)}
                  >
                    Delete Comment
                  </button>
                  <button
                    className="btn btn-sm btn-warning"
                    onClick={() => handleResolve(r._id)}
                  >
                    Dismiss
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal for full comment */}
      {modalComment && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center"
          onClick={() => setModalComment(null)}
        >
          <div
            className="bg-white p-6 rounded shadow-lg max-w-lg max-h-[80vh] overflow-auto"
            onClick={(e) => e.stopPropagation()}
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

export default AdminReportsPage;

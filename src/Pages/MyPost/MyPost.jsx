import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import UseAuth from '../../Hooks/UseAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import { FaTrash, FaComments } from 'react-icons/fa';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router';

const MyPost = () => {
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();
  const navigate=useNavigate()

  // Fetch user's posts
  const { data: posts = [], isLoading } = useQuery({
    queryKey: ['userPosts', user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/posts-user?email=${user?.email}`);
      return res.data;
    },
    enabled: !!user?.email,
  });

  // Delete Post
  const deletePostMutation = useMutation({
    mutationFn: async (id) => {
      return await axiosSecure.delete(`/posts/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries(['userPosts']);
      Swal.fire('Deleted!', 'Your post has been deleted.', 'success');
    },
    onError: () => {
      Swal.fire('Error!', 'Failed to delete post.', 'error');
    },
  });

  const handleDelete = (id) => {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You will not be able to recover this post!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
    }).then((result) => {
      if (result.isConfirmed) {
        deletePostMutation.mutate(id);
      }
    });
  };

  if (isLoading) return <p className="text-center mt-5">Loading posts...</p>;

  return (
    <div className="max-w-5xl mx-auto p-6 bg-base-200 rounded-lg shadow mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-center">My Posts</h2>

      {posts.length === 0 ? (
        <p className="text-center text-gray-500">You have not posted anything yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr className="bg-base-300">
                <th>Post Title</th>
                <th>Votes</th>
                <th>Comments</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post._id}>
                  <td>{post.postTitle}</td>
                  <td>{(post.upVote || 0) - (post.downVote || 0)}</td>
                  <td>
                    <button
                  onClick={() => navigate(`CommentsPage/${post._id}`)}
                      className="btn btn-sm btn-info"
                    >
                      <FaComments />  Comments
                    </button>
                  </td>
                  <td>
                    <button
                      onClick={() => handleDelete(post._id)}
                      className="btn btn-sm btn-error"
                    >
                      <FaTrash /> Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyPost;

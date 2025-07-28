// useVote.js
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';

export const useVote = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ postId, type, userEmail }) => {
      const res = await axios.patch(
        `${import.meta.env.VITE_API_URL}/posts/${postId}/vote`,
        { type, userEmail } // send in body
      );
      return res.data;
    },
    onSuccess: () => {
      // Refetch posts so updated vote counts are shown
      queryClient.invalidateQueries(['posts']);
    },
  });
};

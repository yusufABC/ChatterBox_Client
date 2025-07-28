import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from '../Hooks/useAxiosSecure';

export const useComments = (postId) => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  const { data: comments = [], isLoading } = useQuery({
    queryKey: ['comments', postId],
    enabled: !!postId,
    queryFn: async () => {
      const { data } = await axiosSecure.get(`/comments/${postId}`);
      return data;
    },
  });

  const { mutate: addComment, isLoading: isAdding } = useMutation({
    mutationFn: async (payload) => axiosSecure.post('/comments', payload),
    onSuccess: () => {
      queryClient.invalidateQueries(['comments', postId]);
      // (optional) also refetch posts meta if you show commentCount from /with-meta
      queryClient.invalidateQueries(['posts']);
    },
  });

  return { comments, isLoading, addComment, isAdding };
};

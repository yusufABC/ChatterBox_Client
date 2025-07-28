import { useMutation, useQueryClient } from '@tanstack/react-query';
import useAxiosSecure from '../Hooks/useAxiosSecure';

export const useVote = () => {
  const axiosSecure = useAxiosSecure();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ postId, type }) =>
      axiosSecure.patch(`/posts/${postId}/vote`, { type }),
    // optimistic update for the "recent" list (you can also do for popular if you want)
    onMutate: async ({ postId, type }) => {
      await queryClient.cancelQueries({ queryKey: ['posts'] });

      const keys = queryClient
        .getQueriesData({ queryKey: ['posts'] })
        .map(([key]) => key);

      const prevCache = keys.map(key => ({
        key,
        data: queryClient.getQueryData(key),
      }));

      // update all posts caches we have in memory
      prevCache.forEach(({ key, data }) => {
        if (!data) return;
        const updated = data.map(p =>
          p._id === postId
            ? {
                ...p,
                upVote: type === 'up' ? (p.upVote || 0) + 1 : p.upVote,
                downVote: type === 'down' ? (p.downVote || 0) + 1 : p.downVote,
                voteDifference:
                  (p.upVote || 0) +
                  (type === 'up' ? 1 : 0) -
                  ((p.downVote || 0) + (type === 'down' ? 1 : 0)),
              }
            : p
        );
        queryClient.setQueryData(key, updated);
      });

      return { prevCache };
    },
    onError: (_err, _vars, context) => {
      // rollback on error
      if (context?.prevCache) {
        context.prevCache.forEach(({ key, data }) =>
          queryClient.setQueryData(key, data)
        );
      }
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
};

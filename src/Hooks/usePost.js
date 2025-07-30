import { useQuery } from '@tanstack/react-query';
import useAxios from './useAxios';

export const usePosts = (sortByPopularity, searchTag) => {
  const axios = useAxios();

  return useQuery({
    queryKey: ['posts', sortByPopularity, searchTag],
    queryFn: async () => {
      const res = await axios.get('/posts/search', {
        params: {
          tag: searchTag || '',
          sort: sortByPopularity ? 'popularity' : 'recent',
        },
      });
      return res.data;
    },
  });
};

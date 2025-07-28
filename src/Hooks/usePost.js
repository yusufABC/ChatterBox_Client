import { useQuery } from '@tanstack/react-query';
import useAxiosSecure from '../Hooks/useAxiosSecure';

export const usePosts = (sortByPopularity = false) => {
  const axiosSecure = useAxiosSecure();

  return useQuery({
    queryKey: ['posts', { popular: sortByPopularity }],
    queryFn: async () => {
      const url = sortByPopularity ? '/posts/popular' : '/posts/with-meta';
      const { data } = await axiosSecure.get(url);
      return data;
    },
  });
};

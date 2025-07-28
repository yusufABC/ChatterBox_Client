import UseAuth from './UseAuth'
import useAxiosSecure from './useAxiosSecure'
import { useQuery } from '@tanstack/react-query'

const useRole = () => {
  const { user, loading } = UseAuth()
  const axiosSecure = useAxiosSecure()

  const { data: role, isLoading: isRoleLoading, isError } = useQuery({
    queryKey: ['role', user?.email],
    enabled: !loading && !!user?.email, // only run when user is loaded
    queryFn: async () => {
      const { data } = await axiosSecure(`/users/role/${user?.email}`)
      return data
    },
  })

  return [role?.role, isRoleLoading, isError]
}

export default useRole

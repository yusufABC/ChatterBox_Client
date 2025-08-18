import useAxiosSecure from "../../../Hooks/useAxiosSecure"

const UserDataRow = ({user,refetch}) => {
  const {_id,email,role,created_at,last_log_in}=user
  const axiosSecure=useAxiosSecure()
   const handleMakeAdmin=async ()=>{
     try {
    const res = await axiosSecure.patch(`/users/${_id}`);
    console.log(res.data); // <-- see if modifiedCount > 0
    if (res.data.modifiedCount > 0) {
      alert("User promoted to admin!");
      refetch();
    }
  } catch (err) {
    console.error(err);
  }

    
   }
  return (
        <tr>
      <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
        <p className="text-gray-900">{email}</p>
        <p className="text-gray-500 text-xs">Joined: {new Date(created_at).toLocaleDateString()}</p>
        <p className="text-gray-500 text-xs">Last Login: {new Date(last_log_in).toLocaleDateString()}</p>
      </td>
      <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm capitalize">
        {role}
      </td>
      <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
        {role === "admin" ? (
          <span className="badge badge-success">Admin</span>
        ) : (
          <span className="badge badge-info">User</span>
        )}
      </td>
      <td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
        {role !== "admin" && (
          <button onClick={handleMakeAdmin} className="btn btn-sm btn-outline">
            Make Admin
          </button>
        )}
      </td>
    </tr>
  )
}

export default UserDataRow

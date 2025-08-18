// src/Pages/Admin/AdminProfile.jsx
import React from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import Swal from 'sweetalert2';
import UseAuth from '../../../Hooks/UseAuth';
import useAxiosSecure from '../../../Hooks/useAxiosSecure';

const COLORS = ['#f52100', '#cccccc', '#F59E0B'];

const AdminProfile = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = UseAuth();
  const queryClient = useQueryClient();

  // ===== Stats (sitewide) =====
  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['admin-stats'],
    queryFn: async () => {
      const { data } = await axiosSecure.get('/admin/stats');
      return data; // { totalUsers, totalPosts, totalComments }
    },
  });

  // ===== Tags =====
  const { data: tags = [], isLoading: tagsLoading } = useQuery({
    queryKey: ['tags'],
    queryFn: async () => {
      const { data } = await axiosSecure.get('/tags');
      return data; // [{ _id, name, createdAt }]
    },
  });

  // ===== Add Tag =====
  const { register, handleSubmit, reset } = useForm();
  const createTagMutation = useMutation({
    mutationFn: async ({ name }) => axiosSecure.post('/tags', { name }),
    onSuccess: () => {
      Swal.fire('Added!', 'Tag created successfully', 'success');
      reset();
      queryClient.invalidateQueries(['tags']);
    },
    onError: (e) => {
      Swal.fire('Oops!', e?.response?.data?.message || 'Failed to add tag', 'error');
    },
  });
  const onSubmit = (data) => {
    createTagMutation.mutate({ name: data.tagName.trim() });
  };

  if (statsLoading || tagsLoading) {
    return <div className="py-16 text-center">Loading…</div>;
  }

  const pieData = [
    { name: 'Posts', value: stats.totalPosts },
    { name: 'Comments', value: stats.totalComments },
    { name: 'Users', value: stats.totalUsers },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-8">
      {/* Profile card */}
      <div className="bg-base-200 rounded-lg p-6 shadow flex items-center gap-4">
        <div className="avatar">
          <div className="w-20 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            <img src={user?.photoURL || 'https://i.pravatar.cc/150'} alt="admin" />
          </div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold">{user?.displayName || 'Admin'}</h2>
          <p className="text-sm text-gray-500">{user?.email}</p>

          <div className="mt-4 grid grid-cols-3 gap-4">
            <div className="stat p-3 bg-base-100 rounded">
              <div className="stat-title">Total Posts</div>
              <div className="stat-value text-primary">{stats?.totalPosts}</div>
            </div>
            <div className="stat p-3 bg-base-100 rounded">
              <div className="stat-title">Total Comments</div>
              <div className="stat-value text-gray-400">{stats.totalComments}</div>
            </div>
            <div className="stat p-3 bg-base-100 rounded">
              <div className="stat-title">All Users</div>
              <div className="stat-value text-accent">{stats.totalUsers}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Pie Chart */}
      <div className="bg-base-200 rounded-lg p-6 shadow">
        <h3 className="text-xl font-semibold mb-4">Site Overview</h3>
        <div className="w-full h-72">
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={3}
              >
                {pieData.map((_, idx) => (
                  <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tag Manager */}
      <div className="bg-base-200 rounded-lg p-6 shadow space-y-6">
        <h3 className="text-xl font-semibold">Manage Tags</h3>

        {/* Add Tag Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="flex gap-3 max-w-md">
          <input
            type="text"
            placeholder="New tag name (e.g. react, mongodb)"
            {...register('tagName', { required: true })}
            className="input input-bordered w-full"
          />
          <button
            type="submit"
            className={`btn btn-primary ${createTagMutation.isLoading ? 'loading' : ''}`}
          >
            Add
          </button>
        </form>

        {/* Current tags list */}
        <div className="overflow-x-auto">
          <table className="table w-full">
          <thead>
            <tr className="bg-base-300">
              <th>#</th>
              <th>Name</th>
              <th>Created At</th>
            </tr>
          </thead>
          <tbody>
            {tags.map((t, idx) => (
              <tr key={t._id}>
                <td>{idx + 1}</td>
                <td>{t.name}</td>
                <td>{new Date(t.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;

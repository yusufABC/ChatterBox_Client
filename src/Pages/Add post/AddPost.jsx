import React, { useEffect, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select';
import UseAuth from '../../Hooks/UseAuth';
import useAxiosSecure from '../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const tagOptions = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'react', label: 'React' },
  { value: 'nodejs', label: 'Node.js' },
  { value: 'mongodb', label: 'MongoDB' },
  { value: 'discussion', label: 'Discussion' },
  { value: 'fullStack', label: 'FullStack' },
  { value: 'tailwind', label: 'Tailwind' },
  { value: 'ai', label: 'AI' },
];

const AddPost = () => {
  const { user } = UseAuth();
  const axiosSecure = useAxiosSecure();

  const [membership, setMembership] = useState("normal");
  const [used, setUsed] = useState(0);
  const [limit, setLimit] = useState(0);
  const [limitReached, setLimitReached] = useState(false);
  const [loading, setLoading] = useState(true);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      authorImage: '',
      authorName: '',
      authorEmail: '',
    },
  });

  // Prefill author info & fetch post usage
  useEffect(() => {
    if (user) {
      setValue('authorImage', user.photoURL || '');
      setValue('authorName', user.displayName || '');
      setValue('authorEmail', user.email || '');

      const fetchLimitInfo = async () => {
        try {
          setLoading(true);
          const res = await axiosSecure.get(`/users/${user.email}`);
          const data = res.data;

          const userLimit = data.limit ?? Infinity; // Platinum = Infinity
          const postsUsed = data.used ?? 0;

          setMembership(data.membership || "normal");
          setLimit(userLimit);
          setUsed(postsUsed);
          setLimitReached(postsUsed >= userLimit);
        } catch (err) {
          console.error("Failed to fetch limit info:", err);
        } finally {
          setLoading(false);
        }
      };

      fetchLimitInfo();
    }
  }, [user, setValue, axiosSecure]);

  const onSubmit = async (data) => {
    if (limitReached) {
      Swal.fire({
        icon: 'warning',
        title: 'Post Limit Reached',
        text: `Your ${membership} membership allows only ${limit} posts. Upgrade to add more.`,
      });
      return;
    }

    const formData = {
      ...data,
      creation_date: new Date().toISOString(),
    };

    try {
      const res = await axiosSecure.post('/posts', formData);

      if (res.data.insertedId) {
        Swal.fire({
          icon: 'success',
          title: 'Post Added!',
          text: 'Your post has been successfully added.',
          confirmButtonColor: '#3085d6',
        });

        // Reset only post fields, keep author info
        reset({
          postTitle: '',
          postDescription: '',
          tag: null,
          authorImage: data.authorImage,
          authorName: data.authorName,
          authorEmail: data.authorEmail,
        });

        // Refresh usage count
        const limitRes = await axiosSecure.get(`/users/${user.email}`);
        const updatedData = limitRes.data;
        const userLimit = updatedData.limit ?? Infinity;
        const postsUsed = updatedData.used ?? 0;
        setUsed(postsUsed);
        setLimit(userLimit);
        setLimitReached(postsUsed >= userLimit);
      }
    } catch (err) {
      console.error('Failed to submit post:', err);
      Swal.fire({
        icon: 'error',
        title: 'Error',
        text: 'Failed to submit post. Please try again.',
      });
    }
  };

  if (loading) {
    return <p className="text-center">Checking your post limit...</p>;
  }

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-200 rounded-lg shadow mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-center">Add New Post</h2>

      <p className="text-center mb-4">
        Membership: <span className="font-bold">{membership}</span> | 
        Posts used: {used}/{limit === Infinity ? "∞" : limit}
      </p>

      {limitReached ? (
        <div className="text-center">
          <p className="text-red-500 font-semibold mb-4">
            You’ve reached your post limit ({limit === Infinity ? "∞" : limit}).
          </p>
          <button className="btn btn-warning">
            Upgrade Membership
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Author Info */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              type="url"
              placeholder="Author Image URL"
              {...register('authorImage')}
              className="input input-bordered w-full"
              readOnly
            />
            <input
              type="text"
              placeholder="Author Name"
              {...register('authorName')}
              className="input input-bordered w-full"
              readOnly
            />
            <input
              type="email"
              placeholder="Author Email"
              {...register('authorEmail')}
              className="input input-bordered w-full"
              readOnly
            />
          </div>

          {/* Post Title */}
          <input
            type="text"
            placeholder="Post Title"
            {...register('postTitle', { required: true })}
            className="input input-bordered w-full"
          />

          {/* Post Description */}
          <textarea
            placeholder="Post Description"
            {...register('postDescription', { required: true })}
            className="textarea textarea-bordered w-full h-32"
          />

          {/* Tag */}
          <div>
            <label className="label">Tag</label>
            <Controller
              name="tag"
              control={control}
              rules={{ required: true }}
              render={({ field }) => (
                <Select
                  {...field}
                  options={tagOptions}
                  placeholder="Select a tag..."
                  className="text-black"
                />
              )}
            />
          </div>

          <button type="submit" className="btn btn-primary w-full">
            Submit Post
          </button>
        </form>
      )}
    </div>
  );
};

export default AddPost;

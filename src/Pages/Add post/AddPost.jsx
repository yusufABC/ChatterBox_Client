import React, { useEffect } from 'react';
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
];

const AddPost = () => {
  const { user } = UseAuth();
  const axiosSecure=useAxiosSecure()

  const {
    register,
    handleSubmit,
    control,
    setValue,
    
    formState: { errors },
  } = useForm({
    defaultValues: {
      authorImage: '',
      authorName: '',
      authorEmail: '',
      upVote: 0,
      downVote: 0,
    },
  });

  useEffect(() => {
    if (user) {
      setValue('authorImage', user.photoURL || '');
      setValue('authorName', user.displayName || '');
      setValue('authorEmail', user.email || '');
    }
  }, [user, setValue]);

  const onSubmit = async (data) => {
    console.log('Form Data:', data);
    // submit to database or API


    const formData={
        ...data,
        creation_date: new Date().toISOString(),
    }

  try {
    const res = await axiosSecure.post('/posts', formData);

      if (res.data.insertedId) {
        Swal.fire({
          icon: 'success',
          title: 'Post Added!',
          text: 'Your post has been successfully added.',
          confirmButtonColor: '#3085d6',
        });

         // ✅ Reset the form after success
      }
  } catch (err) {
    console.error('Failed to submit post:', err);
  }


  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-base-200 rounded-lg shadow mt-6">
      <h2 className="text-2xl font-semibold mb-4 text-center">Add New Post</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

        {/* Author Info (Pre-filled & Read-Only) */}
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

        {/* Upvote & Downvote */}
        <div className="grid grid-cols-2 gap-4">
          <input
            type="number"
            {...register('upVote')}
            className="input input-bordered w-full"
            readOnly
          />
          <input
            type="number"
            {...register('downVote')}
            className="input input-bordered w-full"
            readOnly
          />
        </div>

        {/* Submit */}
        <button type="submit" className="btn btn-primary w-full">
          Submit Post
        </button>
      </form>
    </div>
  );
};

export default AddPost;

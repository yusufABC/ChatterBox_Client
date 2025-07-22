import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import useAxiosSecure from '../../../../Hooks/useAxiosSecure';
import Swal from 'sweetalert2';

const AnnouncementForm = () => {
    const { register, handleSubmit } = useForm()
    const [announcement, setAnnouncement] = useState([])
    const axiosSecure = useAxiosSecure()

    const onsubmit = (data) => {
     
        axiosSecure.post('/announcements', data)
            .then(res => {
                console.log(res.data)
                if (res.data.insertedId) {
                    Swal.fire({
                        title: "Drag me!",
                        icon: "success",
                        draggable: true
                    });
                     setAnnouncement([...announcement, data]);
                }
            })
    }



    return (
        <div className='max-w-4xl mx-auto p-4 border rounded-2xl shadow-md'>
            <form onSubmit={handleSubmit(onsubmit)} className='space-y-4' >
                <input {...register('authorImage')} placeholder="Author Image URL" type="url" className="input input-bordered w-full" required />
                <input {...register('authorName')} type='text' placeholder="Author Name" className="input input-bordered w-full" required />
                <input {...register('title')} placeholder='Title' type="text" className="input input-bordered w-full" required />
                <input {...register('description')} placeholder='Description' type="text" className="textarea textarea-bordered w-full" required />
                <button className="btn btn-primary w-full">Post Announcement</button>
            </form>
        </div>
    );
};

export default AnnouncementForm;
import React from 'react';
import ReleventPostCard from './ReleventPostCard';
import RecentPost from '../Recent post/RecentPost';

const ReleventPost = () => {
    return (
        <div>
            <h2 className='text-2xl font-bold my-3'>

            Relevent Post for You
            </h2>
            <p>
                Based on your recent search
            </p>
           <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
             <div className="col-span-2">
                
            <ReleventPostCard/>
                </div>   
            <RecentPost/>
            </div>
        </div>
    );
};

export default ReleventPost;
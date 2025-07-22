import React from 'react';
import AnnouncementForm from '../../../Components/Dashboard/Sidebar/Form/AnnouncementForm';

const MakeAnnouncement = () => {
    return (
        <div>
            <h2 className="text-xl font-semibold mb-4">Make an Announcement</h2>
            <AnnouncementForm/>
        </div>
    );
};

export default MakeAnnouncement;
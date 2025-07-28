import { FaUserCog } from 'react-icons/fa'
import MenuItem from './MenuItem'
import { TfiAnnouncement } from 'react-icons/tfi'

const AdminMenu = () => {
  return (
    <>
      <MenuItem icon={FaUserCog} label='Manage Users' address='manage-users' />

                <MenuItem icon={TfiAnnouncement}label='Make Announcement'address='/dashboard/makeAnnouncement'/>
    </>
  )
}

export default AdminMenu

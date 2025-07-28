import { FaUserCog } from 'react-icons/fa'
import MenuItem from './MenuItem'
import { TfiAnnouncement } from 'react-icons/tfi'
import { MdOutlineReportGmailerrorred } from "react-icons/md";
import { RiAdminLine } from "react-icons/ri";
const AdminMenu = () => {
  return (
    <>
           <MenuItem icon={RiAdminLine}label='Admin Profile'address='/dashboard/AdminProfile'/>
      <MenuItem icon={FaUserCog} label='Manage Users' address='manage-users' />

                <MenuItem icon={TfiAnnouncement}label='Make Announcement'address='/dashboard/makeAnnouncement'/>


                <MenuItem icon={MdOutlineReportGmailerrorred}label='Reported Activities'address='/dashboard/AdminReport'/>
         
    </>
  )
}

export default AdminMenu

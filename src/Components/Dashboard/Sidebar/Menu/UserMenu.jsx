import { FaRegAddressCard } from "react-icons/fa"
import MenuItem from "./MenuItem"
import { FcSettings } from "react-icons/fc"

const UserMenu = () => {
  return (
    <>
        

                      <MenuItem
            icon={FcSettings}
            label='My Profile'
            address='/dashboard/MyProfile'
          />

               <MenuItem
            icon={FaRegAddressCard}
            
            label='Add a Post'
            address='/dashboard/AddPost'
          />
                      <MenuItem
            icon={FcSettings}
            label='My Post'
            address='/dashboard/MyProfile'
          />
    </>
  )
}

export default UserMenu

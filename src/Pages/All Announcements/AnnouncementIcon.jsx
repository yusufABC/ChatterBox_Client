import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import { IoIosNotificationsOutline } from "react-icons/io";
const AnnouncementIcon = () => {
  const axiosSecure = useAxiosSecure();

  const { data: announcements = [] } = useQuery({
    queryKey: ["announcements"],
    queryFn: async () => {
      const res = await axiosSecure.get("/announcements");
      return res.data;
    },
  });

  if (announcements.length === 0) return null; // Hide if no announcements

  return (
    <div className="relative cursor-pointer">
      <IoIosNotificationsOutline  className="text-2xl text-accent" />
      <span className="badge badge-error badge-sm absolute -top-2 -right-2">
        {announcements.length}
      </span>
    </div>
  );
};

export default AnnouncementIcon;

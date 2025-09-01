import { IoSearchOutline } from "react-icons/io5";
import { RiFireLine } from "react-icons/ri";
import React from "react";
import { FiFolderPlus } from "react-icons/fi";
import { MdOutlineUpcoming } from "react-icons/md";
import { MdFavoriteBorder } from "react-icons/md";
import Search from "../../features/search/Search";
import { useState } from "react";

const ListItem = ({
  title,
  icon,
}: {
  title: string;
  icon: React.ReactElement;
}) => {
  return (
    <li>
      <button className="px-3 py-1.5 mb-2 border border-gray-300 flex items-center w-full rounded-md cursor-pointer hover:text-amber-400 hover:bg-theme">
        {icon}
        <span className="ml-3 dark:text-white">{title}</span>
      </button>
    </li>
  );
};

function LeftSidebar() {
  const [isSearchShow, setIsSearchShow] = useState(false);

  // const handleClick = () => {
  //   // setIsSearchShow((prev) => prev == false ? true : false);
  //   setIsSearchShow(!isSearchShow);
  // };

  const isSearchHandler = () => {
    setIsSearchShow(!isSearchShow);
  };

  return (
    <div className="w-[220px] p-2 border-r border-r-gray-300 h-full absolute left-0 top-0">
      <div
        onClick={() => setIsSearchShow(!isSearchShow)}
        className="border-[1.5px] border-theme rounded-md px-2 py-1 relative "
      >
        <IoSearchOutline className="absolute top-1/2 left-[15px] text-3 -translate-1/2 dark:text-white" />
        <span className="pl-[20px]  text-[16px] dark:text-white">
          Search here...
        </span>
      </div>

      <div className="mt-2">
        <ul>
          <ListItem
            title="Trending"
            icon={<RiFireLine className="dark:text-white" />}
          />
          <ListItem
            title="New Releases"
            icon={<FiFolderPlus className="dark:text-white" />}
          />
          <ListItem
            title="Coming Soon"
            icon={<MdOutlineUpcoming className="dark:text-white" />}
          />
          <ListItem
            title="Favorites"
            icon={<MdFavoriteBorder className="dark:text-white" />}
          />
        </ul>
      </div>

      {/* {isSearchShow ? <Search /> : ""} */}
      {/* {isSearchShow ? <Search /> : null} */}
      {isSearchShow && <Search isSearch={isSearchHandler} />}
    </div>
  );
}

export default LeftSidebar;

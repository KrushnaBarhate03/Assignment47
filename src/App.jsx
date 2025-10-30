
import { Cake as CakeIcon, MapPin as MapinIcon } from "lucide-react";
import { useEffect, useState, useMemo } from "react";
import { USERS } from "./config";

function App() {
  const [searchText, setSearchText] = useState("");
  const [filteredUsers, setFilteredUsers] = useState(USERS);
  const [filterCity, setFilterCity] = useState("");
  const [filterAge, setFilterAge] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  
  useEffect(() => {
    if (!searchText) {
      setFilteredUsers(USERS);
      return;
    }

    const tempFilteredUsers = USERS.filter((user) => {
      const lowerSearchText = searchText.toLowerCase();
      return (
        user.name.toLowerCase().includes(lowerSearchText) ||
        user.city.toLowerCase().includes(lowerSearchText) ||
        user.age.toString().includes(lowerSearchText)
      );
    });

    setFilteredUsers(tempFilteredUsers);
  }, [searchText]);

  
  useEffect(() => {
    const tempFilteredUsers = USERS.filter((user) => {
      if (filterCity && filterAge) {
        return user.city === filterCity && user.age === parseInt(filterAge);
      }
      if (filterCity) return user.city === filterCity;
      if (filterAge) return user.age === parseInt(filterAge);
      return true;
    });

    setFilteredUsers(tempFilteredUsers);
  }, [filterCity, filterAge]);

  
  const sortedUsers = useMemo(() => {
    return filteredUsers.sort((a, b) => {
      if (sortOrder === "asc") {
        return a.name.localeCompare(b.name);
      } else {
        return b.name.localeCompare(a.name);
      }
    });
  }, [filteredUsers, sortOrder]);

  return (
    <div className=" min-h-screen">
      
      <h1 className="text-center font-serif font-bold text-2xl py-5">
        <h1 className="font-serif font-bold text-2xl">Assignment No:47</h1>
        Search, Sort, Filter
      </h1>

      <input
        type="text"
        placeholder="Search"
        className="w-2/3 p-2 mt-3 mb-2 block mx-auto bg-white rounded-lg text-2xl focus:outline-none border-2 border-gray-300"
        value={searchText}
        onChange={(e) => setSearchText(e.target.value)}
      />

      {searchText && (
        <p className="text-center mb-1">
          {filteredUsers.length === 0
            ? "Oops! No users found.... Try another search..."
            : `Found ${filteredUsers.length} users for search result...`}
        </p>
      )}

      <div className="flex md:justify-around justify-center flex-wrap">
        <div>
          <span className="font-serif font-bold">Filter By City: </span>
          <select
            className="bg-white text-lg my-2 mx-5 rounded-lg px-5"
            value={filterCity}
            onChange={(e) => setFilterCity(e.target.value)}
          >
            <option value="">All</option>
            {USERS.map((user, index) => (
              <option key={`${user.city}-${index}`} value={user.city}>
                {user.city}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="font-serif font-bold">Filter By Age: </span>
          <select
            className="bg-white text-lg my-2 mx-5 rounded-lg px-5"
            value={filterAge}
            onChange={(e) => setFilterAge(e.target.value)}
          >
            <option value="">All</option>
            {USERS.map((user, index) => (
              <option key={index} value={user.age}>
                {user.age}
              </option>
            ))}
          </select>
        </div>

        <div>
          <span className="font-serif font-bold">Sort By Name: </span>
          <select
            className="bg-white text-lg my-2 mx-5 rounded-lg px-5"
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc" className="font-serif font-bold">Ascending</option>
            <option value="desc" className="font-serif font-bold">Descending</option>
          </select>
        </div>
      </div>

      <div className="flex flex-wrap justify-around">
        {sortedUsers.map((userData) => {
          const { name, city, age, avatar} = userData;
          return (
            <div
              className="bg-white shadow-lg shadow-black border border-black  mt-8 mx-6 px-5 py-2 rounded-lg w-[400px] flex"
              key={name}
            >
              <img
                src={avatar}
                className="h-15 rounded-full mx-4"
                alt={`${name}'s avatar`}
              />
              <div>
                <h1 className="font-bold text-lg border-b border-gray-200 pb-2">
                  {name}
                </h1>
                <div className="flex items-center mt-2">
                  <p className="w-[100px] flex items-center">
                    <CakeIcon className="inline" /> <span className="mx-2">{age}</span>
                  </p>
                  <p className="flex items-center">
                    <MapinIcon className="inline" /> {city}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default App;


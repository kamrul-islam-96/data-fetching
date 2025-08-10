import React, { useEffect, useState } from "react";

const UseEffectAPI = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchUser = async () => {
    try {
      setLoading(true);
      const response = await fetch("https://dummyjson.com/users/");
      if (!response.ok) throw new Error("Failed to Fetch User");

      const data = await response.json();

      if (data.users && data.users.length > 0) {
        const randomUsers = Math.floor(Math.random() * data.users.length);
        setUser(data.users[randomUsers]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUser();
  }, []);

  const LoadingUi = () => <h2>Loading...</h2>;

  const ErrorUi = () => (
    <div>
      <h2>Error: {error}</h2>
      <button onClick={fetchUser}>Retry</button>
    </div>
  );

  const UserCard = () => (
    <section className="flex flex-col items-center justify-center min-h-screen">
      <div className="border-2 border-amber-600 flex flex-col items-center gap-2.5 p-6">
        <h2>Users Detail</h2>
        <h1 className="text-2xl">
          Name: {user?.firstName} {user?.lastName}
        </h1>
        <h3>Age: {user?.age}</h3>
        <h3>Gender: {user?.gender}</h3>
        <img src={user?.image} alt="user image" />
        <p>Email: {user?.email}</p>
        <button onClick={fetchUser} className="border-none bg-gray-500 py-2 px-10 text-white rounded-lg">Refresh</button>
      </div>
    </section>
  );

  return (
    <div>{loading ? <LoadingUi /> : error ? <ErrorUi /> : <UserCard />}</div>
  );
};

export default UseEffectAPI;

import {useEffect, useState } from "react";


function Body() {
    const [user,setUser] = useState ([]);
    const [loading,setLoading] = useState (true);
    const [error,setError] = useState (null);

        const fetchData = async () => {
            const api = await fetch('https://jsonplaceholder.typicode.com/users');
            const res = await api.json();
            setUser(res);
        };
    useEffect(() => {
        fetchData();
    },[]);

    return (
        <div>{
            user?.map((user) => (
                <div key={user?.id}>
                    <h2>{user?.name}</h2>        
                    <p>{user?.email}</p>
                    <p>{user?.city}</p>
                    <p>{user?.compaanyname}</p>

                </div>
            ))}  
       </div>
    );  
}

export default Body;
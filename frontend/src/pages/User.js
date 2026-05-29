import {useEffect, useState} from "react";
import {getAll} from "../api/userApi";


const User = () => {

    const [user,setUser]=useState([])

    useEffect(() => {
      const fetchUsers =async () => {
          try {
              const data = await getAll();
              setUser(data);
              console.log(data)
          } catch (e) {
                console.log(e)
          }
      }
      fetchUsers()

        console.log(user);
    }, []);



    return(
        <div>

                <ol>
                    {user.map((user)=>{
                       return <li key={user.id}>
                           {user.email}
                       </li>
                    })}
                </ol>

        </div>
    )
}

export  default  User;


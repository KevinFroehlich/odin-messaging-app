import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
export default function Home() {

    const [ users, setUsers ] = useState([])
    const [currentUser, setCurrentUser ] = useState({})
    const [ chatPartners, setChatPartners ] = useState([])
    const navigate = useNavigate()

    useEffect(() => {
        fetch("user/me")
        .then((res) =>{
            if(res.ok) {
                return res.json()
            }

            throw new Error("Network response was not ok.");
        })
        .then((res) => setCurrentUser(res))
    }, [])

    useEffect(() => {
        fetch("user/index")
        .then((res) => {
            if(res.ok) {
                return res.json()
            }
            throw new Error("Network response was not ok.");
        })
        .then((res) => setUsers(res))
    }, [])

    useEffect(() => {
        fetch("chats/index")
        .then((res) => {
            if(res.ok) {
                return res.json()
            }
            throw new Error("Network response was not ok.");
        })
        .then((res) => setChatPartners(res))
    }, [])

const handleNewChat = (user) => {
        const url = "chats/create"
        const body = {
            user_id: user.id
        };

    const token = document.querySelector('meta[name="csrf-token"]').content;
    fetch(url, {
      method: "POST",
      headers: {
        "X-CSRF-Token": token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })
      .then((response) => {
        if (response.ok) {
          return response.json();
        }
        throw new Error("Network response was not ok.");
      })
      .then( chat => navigate(`/chat/${ chat.id }`))
};
const handleContinue = (id) => {
    fetch(`chats/${id}`)
    .then((response) => {
        if (response.ok) {
          return response.json();
        }
        throw new Error("Network response was not ok.");
      })
      .then( chat => navigate(`/chat/${ chat.id }`))
  };

 const handleSignOut = () => {
    const csrfToken = document.querySelector(
      'meta[name="csrf-token"]'
    ).content;

     fetch("/users/sign_out", {
      method: "DELETE",
      headers: {
        "X-CSRF-Token": csrfToken,
        "Accept": "application/json"
      },
      credentials: "same-origin"
    })
    .then((res) => {
        if(res.ok) {
            window.location.href = "/";
        }
    })

  };
    return (
        <div id="homepage-container">
            <div className="nav">
                 <button onClick={ handleSignOut }>Sign Out</button>
                 {!currentUser.profile && <Link to="/profile/new">Create new Profile</Link>}
                 {currentUser.profile && <Link to="/profile" className="link">Profile</Link>}
            </div>
            {currentUser.profile &&  <div>
                <img src={ currentUser.profile.pic_url } alt="" height="200px" width="200px" />
                <div> Greetings, {currentUser.profile.name }</div>
                </div> }
            {!currentUser.profile && <div> Greetings, {currentUser.email}</div>}
    
            <ul>
                <h2>All Users:</h2>
                { users.filter((user) => user.id !== currentUser.id).map((user) => {
                    return  (<div className="user-item-container">
                        <li>{user.email} </li>
                        { !chatPartners.some((partner) => partner.id === user.id) && <button onClick={ () => handleNewChat(user) }>Start Chat</button>}
                        { chatPartners.some((partner) => partner.id === user.id) && <button onClick={ () => handleContinue(user.id)}>Continue</button>}
                    </div>)
                })}
            </ul>
        </div>
    )
}
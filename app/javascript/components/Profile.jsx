import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"


function Profile() {
     const [currentUser, setCurrentUser ] = useState({})

     useEffect(() => {
        fetch("/user/me")
        .then((res) =>{
            if(res.ok) {
                return res.json()
            }

            throw new Error("Network response was not ok.");
        })
        .then((res) => setCurrentUser(res))
    }, [])

    return (
        <div className="profile-container">
            <div>Name: { currentUser.profile?.name }</div>
            <div>Age: { currentUser.profile?.age}</div>
            <div>Gender: { currentUser.profile?.gender }</div>
            <div>Location: { currentUser.profile?.location }</div>
            <div>Occupation: { currentUser.profile?.occupation }</div>
            <div>Postal Code: { currentUser.profile?.postalcode }</div>
            <div>email: { currentUser.email }</div>
            <Link className="link" to="/profile/edit">Edit</Link>
            <Link className="link" to="/">Back</Link>
        </div>
    )
}

export { Profile }
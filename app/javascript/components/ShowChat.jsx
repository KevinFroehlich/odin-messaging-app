import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";


function ShowChat() {
   const { id } = useParams()
   const [ messages, setMessages ] = useState([])
   const [ msg, setMsg ] = useState("")
   const [ chatters, setChatters ] = useState([])

    useEffect(() => {
        fetch(`chatters/${id}`)
        .then((res) => {
            if(res.ok) {
                return res.json()
            }
            throw new Error("Network Response was not ok.")
        })
        .then((res) => setChatters(res))
    }, [])

   useEffect(() => {
    fetch(`messages/${id}`)
    .then((res) => {
        if(res.ok) {
            return res.json()
        }
        throw new Error("Network Response was not ok.")
    })
    .then((res) => setMessages(res))
   }, [])

   const handleInput = (e) => {
    setMsg(e.target.value)
   }
   const handleSubmit = () => {

    const url = "messages"
    const body = {
            id: id,
            content: msg
        };
    const token = document.querySelector('meta[name="csrf-token"]').content;

    fetch(url,{
      method: "POST",
      headers: {
        "X-CSRF-Token": token,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    })
    .then((res) => {
        if(res.ok) {
            return res.json()
        }
        throw new Error("Network Response was not ok.")
    })
    .then((res) =>{
        setMessages((prevMsgs) => [...prevMsgs, res]) 
        setMsg("")
    })
   }
   

   return (
    <div className="chat-container">
        <div className="chatters-container">
             <h2>Chatters in this room: </h2>
            <ul>
                { chatters.map((chatter) => {
                    if(chatter.profile) {
                        return <div>{ chatter.profile.name }</div>
                    } else {
                        return <div> { chatter.email }</div>
                    }
                    
                    
                })}
            </ul>
            <Link to="/">Back</Link>
        </div>
        <div className="chat-messages-container">
            <div>
                { messages.map((message) => {
                    return <div>{new Date(message.created_at).toLocaleString("en-GB")} { message.messenger.email }: {message.content}</div>
                })}
            </div>
            <div className="chat-inputs-container">
                <input type="text" value={ msg } onChange={ handleInput } minLength={ 1 } placeholder="Type Message"/>
                <button onClick={ handleSubmit}>Send</button>
            </div>
        </div>
           
    </div>
)}

export { ShowChat }
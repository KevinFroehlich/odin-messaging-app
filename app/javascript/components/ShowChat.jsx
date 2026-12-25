import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";

function ShowChat() {
   const { id } = useParams()
   const [ messages, setMessages ] = useState([])
   const [ msg, setMsg ] = useState("")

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
   console.log(messages)
   

   return (
    <div className="chat-container">
        <div>This is the page for chat { id }</div>
        { messages.map((message) => {
            return <div>{ message.messenger.email }: {message.content}</div>
        })}
        <input type="text" value={ msg } onChange={ handleInput } minLength={ "1" } />
        <button onClick={ handleSubmit}>Send Message</button>
           
    </div>
)}

export { ShowChat }
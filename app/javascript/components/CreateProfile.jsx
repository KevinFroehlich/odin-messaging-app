import React,{ useState } from "react"
import { useNavigate } from "react-router-dom"

function CreateProfile() {

    const [ name, setName ] = useState("")
    const [ gender, setGender ] = useState("")
    const [ location, setLocation ] = useState("")
    const [ postalcode, setPostalcode ] = useState("")
    const [ age, setAge ] = useState("")
    const [ occupation, setOccupation ] = useState("")
    const [ image, setImage ] = useState("")

    const navigate = useNavigate()
    const handleInput = (event, setFunction) => {
        setFunction(event.target.value)
    }

    const handleFile = (event) => {
        setImage(event.target.files[0])
    }

    const handleSubmit = (event) => {
        event.preventDefault()
        const url = "/profile/create"
        const body = new FormData();

            body.append("profile[name]", name);
            body.append("profile[gender]", gender);
            body.append("profile[location]", location);
            body.append("profile[postalcode]", postalcode);
            body.append("profile[age]", age);
            body.append("profile[occupation]", occupation);
            body.append("profile[pic]", image);

        const token = document.querySelector('meta[name="csrf-token"]').content;

        fetch(url, {
        method: "POST",
        headers: {
            "X-CSRF-Token": token
        },
        body: body,
        })
        .then((res) => {
            if(res.ok) {
                return res.json()
            }
            throw new Error("Network Response was not ok.")
        })
        .then((res) => navigate("/"))
    }
    return (
        <form action="">
            <label htmlFor="name">Name:</label>
            <input type="text" value={ name } onChange={ (event) => handleInput(event, setName) } id="name" />
            <label htmlFor="gender">Gender:</label>
            <input type="text" id="gender" value={ gender } onChange={ (event) => handleInput(event, setGender)} />
            <label htmlFor="location">Location:</label>
            <input type="text" id="location" value={ location } onChange={ (event) => handleInput(event, setLocation)}/>
            <label htmlFor="postalcode">Postal Code:</label>
            <input type="text" id="postalcode" value={ postalcode } onChange={ (event) => handleInput(event, setPostalcode)} />
            <label htmlFor="age">Age:</label>
            <input type="text" id="age" value={ age } onChange={ (event) => handleInput(event, setAge )} />
            <label htmlFor="occupation">Occupation:</label>
            <input type="text" id="occupation" value={ occupation } onChange={ (event) => handleInput(event, setOccupation)}/>
            <label htmlFor="img">Profile Picture:</label>
            <input type="file" id="img" onChange={ handleFile }/>
            <button onClick={ handleSubmit }>Submit</button>
        </form>
    )
}

export { CreateProfile }
import { useState } from "react"
export default function UserInputForm() {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [age, setAge] = useState(0);
    const [gender, setGender] = useState('');
    const [city, setCity] = useState('');
    const [diet, setDiet] = useState('')

    function handleSubmit(event) {
        event.preventDefault();
        console.log("Submitting", JSON.stringify({ firstName, lastName, age, gender, city, diet }, null, ''))
        document.getElementById("output").innerHTML = "<h3>User submitted Information: </h3><p>First Name: " + firstName + "</p><p>Last Name: " + lastName + "</p><p>Age :" + age + "</p><p>Gender: " + gender + "</p><p>City: " + city + "</p>Selected Diet: " + diet;
    }

    return (
        <>

            <form onSubmit={handleSubmit}>
                <h3>Basic Information</h3>
                <textarea name="name" value={firstName} onChange={(e) => setFirstName(e.target.value)} placeholder="FirstName" /> <br />
                <textarea name="name" value={lastName} onChange={(e) => setLastName(e.target.value)} placeholder="LastName" /> <br />
                <input type="number" name="Age" value={age} onChange={(e) => setAge(e.target.value)} placeholder="Age" /> <br /> <br />

                <input type="radio" name="Genre" value="male" checked={gender === "male"} onChange={(e) => setGender(e.target.value)} />Male &nbsp;
                <input type="radio" name="Genre" value="female" checked={gender === "female"} onChange={(e) => setGender(e.target.value)} /> Female &nbsp;
                <input type="radio" name="Genre" value="Prefer not to say" checked={gender === "Prefer not to say"} onChange={(e) => setGender(e.target.value)} /> Prefer not to say &nbsp; <br /><br />

                <select name="city" value={city} onChange={(e) => setCity(e.target.value)}>
                    <option selected>Select your city</option>
                    <option>Paris</option>
                    <option>New Dehli</option>
                    <option>NYC</option>
                    <option>Boston</option>
                </select>

                <h3>Pick your diet</h3>
                <input type="radio" name="diet" value="Veg" checked={diet === "Veg"} onChange={(e) => setDiet(e.target.value)} /> Veg &nbsp;
                <input type="radio" name="diet" value="Keto" checked={diet === "Keto"} onChange={(e) => setDiet(e.target.value)} /> Keto  &nbsp;
                <input type="radio" name="diet" value="Paleo" checked={diet === "Paleo"}onChange={(e) => setDiet(e.target.value)} /> Paleo &nbsp;<br /><br />

                <button onClick={handleSubmit}>Submit</button>
            </form>
            <div id="output">

            </div>
        </>
    )

}
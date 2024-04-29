import { useState } from "react"

// examples did not have any tailwind styling

export default function Form() {
    const [firstName, setFirstName] = useState("Mary")
    const [lastName, setLastName] = useState("Poppins")

    function handleFirstNameChange(e) {
        setFirstName(e.target.value)
    }

    function handleLastNameChange(e) {
        setLastName(e.target.value)
    }

    return (
        <>
            <label className="label">
                First name:
                <input
                    value={firstName}
                    onChange={handleFirstNameChange}
                    className="input input-bordered"
                />
            </label>
            <label className="label">
                Last name:
                <input
                    value={lastName}
                    onChange={handleLastNameChange}
                    className="input input-bordered"
                />
            </label>
            <p className="mt-2">
                <b>
                    Good morning, {firstName} {lastName}.
                </b>
            </p>
        </>
    )
}

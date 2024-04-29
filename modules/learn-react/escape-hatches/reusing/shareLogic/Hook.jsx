import { useFormInput } from "./useFormInput.js"

// examples did not have any tailwind styling

export default function Form() {
    const firstNameProps = useFormInput("Mary")
    const lastNameProps = useFormInput("Poppins")

    return (
        <>
            <label className="label">
                First name:
                <input {...firstNameProps} className="input input-bordered" />
            </label>
            <label className="label">
                Last name:
                <input {...lastNameProps} className="input input-bordered" />
            </label>
            <p className="mt-3">
                <b>
                    Good morning, {firstNameProps.value} {lastNameProps.value}.
                </b>
            </p>
        </>
    )
}

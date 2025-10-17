import { useFormStatus } from "react-dom"

export default function Submit() {
    const { pending } = useFormStatus(); //pending either true or false, depending on whether the form is currently being submitted

    return (
        <p className="actions">
          <button type="submit" disabled={pending} >{pending ? "Submitting..." : "Submit"}</button>
        </p>
    );
}
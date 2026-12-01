import "../assets/form.css"
function Input({
    label,
    type = "text",
    placeholder,
    register,
    error
}) {
    return (
        <div className="form-input">
            <label>
                {label}
                <input
                    type={type}
                    placeholder={placeholder}
                    {...register}
                />
            </label>
            {error && <p id="error-message">{error}</p>}
        </div>
    )
}

export default Input

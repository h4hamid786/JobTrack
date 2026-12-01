import "../assets/form.css"
function Button({text,type,handleClick}) {
  return (
    <div>
      <button onClick={handleClick} type={type}>
        {text}
      </button>
    </div>
  )
}

export default Button

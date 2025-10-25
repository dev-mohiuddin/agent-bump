

function Input({ type = "text", name ="", placeholder = "", value, onChange, className = "" }) {
  return (
    <input
      type={type}
       name={name}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className="w-full mt-1 px-3 py-2 border bg-color4 rounded outline-none border-none"
    />
  );
} 

function Label( {htmlFor, children} ) {
    return (
        <label htmlFor={htmlFor} className="text-sm font-medium mb-2">
            {children}
        </label>
    );
}

function Checkbox({ name, checked, onChange, label }) {
  return (
    <div className="flex items-center">
      <input
      id={name}
        type="checkbox"
        name={name}
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 mr-2  bg-color4"
      />
      <label htmlFor={name} className="text-sm font-medium cursor-pointer">{label}</label>
    </div>
  );
}   
    
    

export { Input, Label, Checkbox };
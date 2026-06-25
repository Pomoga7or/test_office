const Button = ({ 
  children, 
  variant = 'gray', 
  size = 'md', 
  icon = null, 
  status = 'default',
  ...props 
}) => {
  // Базовые стили
  const baseStyle = "flex items-center justify-center px-4 py-2 border text-sm transition-all font-medium rounded-sm";
  
  // Варианты цветов (по фото)
  const variants = {
    gray: "border-gray-300 bg-gray-100 text-gray-700 hover:bg-gray-200",
    red: "border-red-600 bg-white text-red-600 hover:bg-red-50",
    redSolid: "border-red-700 bg-red-700 text-white hover:bg-red-800",
    redDark: "border-red-900 bg-red-900 text-white",
    green: "border-green-700 bg-green-700 text-white hover:bg-green-800",
    lightGreen: "border-green-700 bg-white text-green-700 hover:bg-green-50"
  };

  // Состояния
  const statuses = {
    default: "",
    disabled: "opacity-40 cursor-not-allowed pointer-events-none",
    active: "bg-red-200 border-red-300" // пример для активного состояния
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${statuses[status]}`} 
      {...props}
    >
      {icon && <span className="mr-2">{icon}</span>}
      {children}
    </button>
  );
};

export default Button;
export const LeftViewBoxUtil = ({
  children,
  onClick,
} : {
  children:React.ReactNode,
  onClick: () => void
}) => {
  return (
    <button 
      className="flex-1 py-2 text-body-xs-strong text-coolgray-80"
      onClick={onClick}
    >
      {children}
    </button>
  )
}
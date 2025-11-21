import clsx from "clsx"

const ButtonMapUtil = ({
  children,
  className,
  toggle,
  isDisplay,
  onClick
} : {
  children : React.ReactNode,
  className? : string
  toggle? : boolean
  isDisplay : () => boolean
  onClick? : () => void
}) => {
  return (
    <button 
      className={clsx(
        'h-[40px] inline-flex items-center justify-between w-[76px] px-3 rounded-md bg-[#fff] shadow-xl shadow-coolgray-30', 
        className,
        toggle && 'bg-carsuri-jinblue text-[#fff]',
        !isDisplay() && '!hidden'
      )}
      onClick={onClick}
    >
      {children}
    </button>
  )
}

export default ButtonMapUtil
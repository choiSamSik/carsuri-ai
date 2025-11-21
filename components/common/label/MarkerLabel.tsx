import clsx from "clsx"

const MarkerLabel = ({
  theme,
  txt,
} : {
  theme : string,
  txt : string,
}) => {
  const _style = {
    'geekBlue': 'border-[rgba(173,198,255,1)] text-[rgba(47,84,235,1)] bg-[rgba(240,245,255,1)]',
    'primary': 'border-[rgba(145,213,255,1)] bg-[rgba(230,247,255,1)] text-primary-main',
    'orange': 'border-[rgba(255,187,150,1)] bg-[rgba(255,242,232,1)] text-[rgba(250,84,28,1)]',
    'green': 'border-[rgba(183,235,143,1)] bg-[rgba(236,253,227,1)] text-[rgba(56,158,13,1)]',
    'red': 'border-[rgba(255,163,158,1)] bg-[rgba(255,241,240,1)] text-[rgba(207,19,34,1)]',
    'purple': 'border-[rgba(196,181,253,1)] bg-[rgba(245,243,255,1)] text-[rgba(109,40,217,1)]',
    'yellow': 'border-[rgba(255,236,153,1)] bg-[rgba(255,251,230,1)] text-[rgba(212,130,0,1)]',
    'gray': 'border-[rgba(209,213,219,1)] bg-[rgba(249,250,251,1)] text-[rgba(75,85,99,1)]',
    'pink': 'border-[rgba(252,182,208,1)] bg-[rgba(253,242,248,1)] text-[rgba(190,24,93,1)]',
    'cyan': 'border-[rgba(165,243,252,1)] bg-[rgba(236,254,255,1)] text-[rgba(8,145,178,1)]',
    'strong-red': 'border-[rgba(245,34,45,1)] bg-[#fff] text-[rgba(245,34,45,1)]',
    'trans-black' : 'border-[rgba(0,0,0,1)] bg-[#fff] text-[rgba(0,0,0,1)]'
  }

  return (
    <div className={clsx(
      'inline-flex items-center text-[12px] px-2 rounded-sm border border-solid h-[22px]',
      _style[theme],
    )}>
      {txt}
    </div>
  )
}

export default MarkerLabel
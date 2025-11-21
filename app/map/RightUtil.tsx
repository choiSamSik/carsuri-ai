import { useEffect, useState } from "react"
import ButtonMapUtil from "./ButtonMapUtil"

const RightUtil = ({
  className = '',
  utils,
} : {
  className? : string
  utils : {
    key : string,
    buttonNode : React.ReactNode
    onClick? : (isActive: boolean) => void
    toggleOn? : boolean
    isDisplay : () => boolean 
  }[]
}) => {
  const [activeIndices, setActiveIndices] = useState<Set<string>>(() => {
    const initialSet = new Set<string>()
    utils.forEach(item => {
      if (item.toggleOn) {
        initialSet.add(item.key)
      }
    })
    return initialSet
  })

  // utils의 toggleOn 값이 변경되면 activeIndices도 업데이트
  useEffect(() => {
    const newSet = new Set<string>()
    utils.forEach(item => {
      if (item.toggleOn) {
        newSet.add(item.key)
      }
    })
    setActiveIndices(newSet)
  }, [utils])

  const toggleActive = (key: string) => {
    setActiveIndices(prev => {
      const newSet = new Set(prev)
      if (newSet.has(key)) {
        newSet.delete(key)
      } else {
        newSet.add(key)
      }
      return newSet
    })
  }

  return (
    <div className={className}>
      {
        utils.map((item) => {
          return (
            <ButtonMapUtil 
              key={item.key + 'buttonMapUtil'}
              toggle={activeIndices.has(item.key)}
              isDisplay={item.isDisplay}
              onClick={() => {
                const willBeActive = !activeIndices.has(item.key)
                toggleActive(item.key)
                item.onClick?.(willBeActive)
              }}
            >
              {item.buttonNode}
            </ButtonMapUtil>
          )
        })
      }
    </div>
  )
}

export default RightUtil
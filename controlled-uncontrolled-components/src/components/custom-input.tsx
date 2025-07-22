import { useEffect, useRef, useState } from "react"

interface CalendarProps{
  value?: Date;
  defaultValue?: Date;
  onChange?: (date: Date) => void;
}
function Calendar(props: CalendarProps) {
  
  const {
    value: propsValue,
    defaultValue = new Date(),
    onChange
  } = props;

  const [value, setValue] = useState(propsValue || defaultValue)
  const isFirstRender = useRef(true);

  useEffect(() => {
    if (propsValue === undefined && isFirstRender.current) {
      isFirstRender.current = false
      return
    }
    setValue(propsValue!)
  }, [propsValue])

  const mergeValue = propsValue === undefined ? value : propsValue

  function changeValue(date: Date) {
    if (propsValue === undefined) {
      setValue(date)
    }
    onChange?.(date);
  } 


  return <div style={{ display: 'flex', gap: '10px' }}>
    {mergeValue?.toLocaleDateString()}
    <button onClick={()=> {changeValue(new Date('2024-5-1'))}}>2023-5-1</button>
    <button onClick={()=> {changeValue(new Date('2024-5-2'))}}>2023-5-2</button>
    <button onClick={()=> {changeValue(new Date('2024-5-3'))}}>2023-5-3</button>
  </div>
}

function TestCalendar() {
  const [value, setValue] = useState(new Date('2024-5-1'))

  return (
    <>
      <h3>受控模式</h3>
      <Calendar value={value} onChange={(date) => {
        setValue(date)
      }}/>
      <h3>非受控模式</h3>
      <Calendar defaultValue={new Date('2024-5-1')} onChange={(date) => {
        setValue(date)
      }}/>
    </>
  )
}

export default TestCalendar

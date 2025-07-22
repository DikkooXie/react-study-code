import { useState } from "react"

interface CalendarProps{
  value: Date;
  onChange?: (date: Date) => void;
}
function Calendar(props: CalendarProps) {
  
  const {
    value,
    onChange
  } = props;

  function changeValue(date: Date) {
    onChange?.(date);
  } 


  return <div style={{ display: 'flex', gap: '10px' }}>
    {value.toLocaleDateString()}
    <button onClick={()=> {changeValue(new Date('2024-5-1'))}}>2023-5-1</button>
    <button onClick={()=> {changeValue(new Date('2024-5-2'))}}>2023-5-2</button>
    <button onClick={()=> {changeValue(new Date('2024-5-3'))}}>2023-5-3</button>
  </div>
}

function TestCalendar() {
  const [value, setValue] = useState(new Date('2024-5-1'))

  return <Calendar value={value} onChange={(date) => {
    setValue(date)
  }}/>
}

export default TestCalendar

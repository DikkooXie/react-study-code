import { useState } from "react";

function ControlledInput() {
  console.log('ControlledInput render')
  const [value, setValue] = useState('dikkooxie')
  const [targetValue, setTargetValue] = useState('')
  const [allowUpdate, setAllowUpdate] = useState(true)
  const [upperCase, setUpperCase] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTargetValue(e.target.value)
    if (allowUpdate) {
      if (upperCase) {
        setValue(e.target.value.toUpperCase())
      } else {
        setValue(e.target.value)
      }
    }
  }

  return (
    <>
      <input value={value} onChange={handleChange}/>
      <button onClick={() => setAllowUpdate(!allowUpdate)}>
        {allowUpdate ? 'Allow Update' : 'Disallow Update'}
      </button>
      <button disabled={!allowUpdate} onClick={() => setUpperCase(!upperCase)}>
        {upperCase ? 'Upper Case' : 'None'}
      </button>
      <div>
        change target value: {targetValue}
      </div>
    </>
  )
}

export default ControlledInput
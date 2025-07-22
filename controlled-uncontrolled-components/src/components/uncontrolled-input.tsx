import { useRef, useState } from "react"

function UncontrolledInput() {
  console.log('UncontrolledInput render')
  const inputRef = useRef<HTMLInputElement>(null)
  const [value, setValue] = useState('dikkooxie')
  const [allowUpdate, setAllowUpdate] = useState(true)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (allowUpdate) {
      setValue(e.target.value)
    }
  }

  const handleClick = () => {
    alert(`
      inputRef.current?.value: ${inputRef.current?.value}
      value: ${value}
    `)
  }

  return (
    <>
      <input defaultValue={'dikkooxie'} ref={inputRef} onChange={handleChange}/>
      <button onClick={() => setAllowUpdate(!allowUpdate)}>
        {allowUpdate ? 'Allow Update' : 'Disallow Update'}
      </button>
      <button onClick={handleClick}>Get Value</button>
    </>
  )
}

export default UncontrolledInput
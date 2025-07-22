import ControlledInput from './components/controlled-input'
import UncontrolledInput from './components/uncontrolled-input'

function App() {
  console.log('App render')

  return (
    <>
      <h2>对比 受控模式 与 非受控模式</h2>
      <h3>受控模式</h3>
      <ControlledInput/>
      <h3>非受控模式</h3>
      <UncontrolledInput/>
    </>
  )
}

export default App

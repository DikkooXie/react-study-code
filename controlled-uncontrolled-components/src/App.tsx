import ControlledInput from './components/controlled-input'
import UncontrolledInput from './components/uncontrolled-input'
import CustomInput from './components/custom-input'

function App() {
  console.log('App render')

  return (
    <>
      <h2>对比 受控模式 与 非受控模式</h2>
      <h3>受控模式</h3>
      <ControlledInput/>
      <h3>非受控模式</h3>
      <UncontrolledInput/>
      <h2>自定义组件</h2>
      <CustomInput/>
    </>
  )
}

export default App

import {CVProvider} from './context/CVContext';
import FormPanel from './components/FormPanel';
import PreviewPanel from './components/PreviewPanel';


function App() {

  return (
    <>
      <CVProvider>
        <div>
          <FormPanel />
        </div>

        <div>
          <PreviewPanel />
        </div>
      </CVProvider>
    </>
  )
}

export default App

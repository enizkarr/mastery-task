import { useRef, useState } from 'react';
import './App.css';
import { parseExcel } from './Services/excelParser';

const App = () => {

  const [document, setDocument] = useState(null) 

  const fileInputRef=useRef(null);

  const handleFileChange = async (event) => {
    const file = event.target.files[0];
     if (file) {
      console.log("Selected file:", file.name);
     }

     const data = await parseExcel(file);
     setDocument(data);
     console.log(document)
  }

  const handleButtonClick = () => {
    fileInputRef.current.click();
  }

 

  return (
    <div className="App">
     <button onClick={handleButtonClick} className='custom-upload-btn'>
        Upload file
     </button>
     <input 
      type='file'
      ref={fileInputRef}
      onChange={handleFileChange}
      style={{display:'none'}}
     />
    </div>
  );
};

export default App;

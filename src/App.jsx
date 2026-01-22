
import './App.css'
import { useCallback, useState ,useEffect} from 'react'

function App() {
  const [length, SetLength] = useState(6)
  const [NumberAllowed, SetNumberAllowed] = useState(false)
  const [CharAllowed, SetCharAllowed] = useState(false)
  const [Password, SetPassword] = useState("")

  const PasswordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFDHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"

    if (NumberAllowed) str += "0123456789"
    if (CharAllowed) str += "!@#$%^&*-_+=[]{}~"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length )
      pass += str.charAt(char)

    }
    SetPassword(pass)

  }, [length, NumberAllowed, CharAllowed])

  useEffect(() => {
    PasswordGenerator()
  }, [length, NumberAllowed, CharAllowed, PasswordGenerator])

  const copyPasswordToClipboard=()=>{
    window.navigator.clipboard.writeText(Password)
  }
    
 return (
  <div className="container">
    <div className="card">

      <h1>Password Generator</h1>

      <div className="password-box">
        <input
          type="text"
          value={Password}
          readOnly
        />
        <button onClick={copyPasswordToClipboard}>Copy</button>
      </div>

      <div className="controls">
        <div className="range">
          <label>Length: {length}</label>
          <input
            type="range"
            min={6}
            max={50}
            value={length}
            onChange={(e) => SetLength(e.target.value)}
          />
        </div>

        <div className="options">
          <label>
            <input
              type="checkbox"
              checked={NumberAllowed}
              onChange={() => SetNumberAllowed(p => !p)}
            />
            Numbers
          </label>

          <label>
            <input
              type="checkbox"
              checked={CharAllowed}
              onChange={() => SetCharAllowed(p => !p)}
            />
            Symbols
          </label>
        </div>
      </div>

    </div>
  </div>
)

}

export default App

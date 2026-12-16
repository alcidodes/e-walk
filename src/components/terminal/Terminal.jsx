import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { pageRegex, rootDir, initText, commandList, houseLines } from './terminalConstants'
import blogData from '../../data/blogData'
import pageData from '../../data/pageData'
import styles from './Terminal.module.css'
import HeightResizable from '../resizable/HeightResizable'

const Terminal = () => {
  const [currDir, setCurrDir] = useState('/')
  const [currFile, setCurrFile] = useState(blogData[0])

  const [terminalInput, setTerminalInput] = useState('')
  const [terminalOutput, setTerminalOutput] = useState(initText)

  const [inputHistory, setInputHistory] = useState([])
  const [inputCursor, setInputCursor] = useState(-1)
  const [lastInput, setLastInput] = useState('')

  useEffect(() => {
    // update terminal input value when input cursor updates
    if (inputCursor < 0) {
      setTerminalInput(lastInput)
    } else {
      setTerminalInput(inputHistory.toReversed()[inputCursor])
    }
  }, [inputCursor])

  useEffect(() => {
    // scroll terminal input into view when terminal output updates
    document.getElementById("input").scrollIntoView()
    // set input cursor back to start and clear last input
    setInputCursor(-1)
    setLastInput('')
  }, [terminalOutput])

  const appendTerminalOutput = (lines) => {
    setTerminalOutput(terminalOutput => [...terminalOutput, ...lines])
  }

  // terminal input funcs

  const handleTerminalChange = (e) => {
    e.preventDefault()
    setTerminalInput(e.target.value)
  }

  const handleTerminalKeyDown = (e) => {
    // traverse input history on arrow up or arrow down
    switch (e.key) {
      case "ArrowUp":
        e.preventDefault()
        if (inputCursor < 0) {
          setLastInput(terminalInput)
        }
        if (inputCursor + 1 < inputHistory.length) {
          setInputCursor(inputCursor => inputCursor + 1)
        }
        break
      case "ArrowDown":
        e.preventDefault()
        if (inputCursor >= 0) {
          setInputCursor(inputCursor => inputCursor - 1)
        }
        break
      default:
        break
    }
  }

  const handleTerminalSubmit = (e) => {
    e.preventDefault()
    const argv = terminalInput.split(' ')
    setInputHistory(inputHistory => [...inputHistory, terminalInput])
    appendTerminalOutput([`e-walk:${rootDir}${currDir}$ ${terminalInput}`])
    setTerminalInput('')
    
    switch (argv[0]) {
      case "open":
        if (argv.length != 2) {
          appendTerminalOutput(["usage: open <file>"])
        } else {
          let newFile = open(currDir, argv[1])
          if (newFile) setCurrFile(newFile)
          else appendTerminalOutput(["error: no such file"])
        }
        break
      case "cd":
        if (argv.length != 2) {
          appendTerminalOutput(["usage: cd <dir>"])
        } else {
          let newDir = cd(currDir, argv[1])
          if (newDir) setCurrDir(newDir)
          else appendTerminalOutput(["error: no such directory"])
        }
        break
      case "clear":
        setTerminalOutput([])
        break
      case "help":
        appendTerminalOutput(commandList)
        break
      case "ls":
        appendTerminalOutput(ls(currDir))
        break
      case "house":
        appendTerminalOutput(houseLines)
        break
      default:
        appendTerminalOutput(["error: command not recognised"])
        break
    }
  }

  return (
    <div className={styles.ide}>
      <aside>
        <nav className={styles.explorer}>
          <details open={true}>
            <summary>e-walk</summary>
            <ul>
              <li><Link to="/">home</Link></li>
              {
                pageData
                  .filter(page => !(pageRegex.test(page.path)))
                  .map(page => TerminalNavLink(page))
              }
            </ul>
            <details open={true}>
              <summary>shrines</summary>
              <ul>
                {
                  pageData
                    .filter(page => (pageRegex.test(page.path)))
                    .map(page => TerminalNavLink(page))
                }
              </ul>
            </details>
          </details>
        </nav>
      </aside>
      <main id="content">
        <HeightResizable defaultHeight={400} minHeight={100} maxHeight={600}>
          <section className={styles.editor}>
            <h2>{currFile.filename}</h2>
            <ol>
              {currFile.content.split('\n').map((line, ind) => <li key={ind}>{line}</li>)}
            </ol>
          </section>
        </HeightResizable>
        <section className={styles.terminal}>
            <ul className={styles.output}>
              {terminalOutput.map((line, ind) => <li key={ind}><pre>{line}</pre></li>)}
            </ul>
						<form onSubmit={handleTerminalSubmit}>
							<span className={styles.prompt}>e-walk:{rootDir}{currDir}$</span>
              <input
                id="input"
                type="text"
                value={terminalInput}
                onChange={handleTerminalChange}
                onKeyDown={handleTerminalKeyDown}
                autoFocus={true}
                autoComplete="off"
                aria-label="terminal input line"
              />
						</form>
        </section>
      </main>
    </div>
  )
}

const TerminalNavLink = (page) => {
  const pathName = page.path.replace(/\..*\//, '')
  return (
    <li key={page.name} className={ pathName == "terminal" ? styles.selectedPage : '' }>
      <Link to={`.${page.path}`}>{pathName}</Link>
    </li>
  )
}

// command funcs

const open = (currDir, filename) => {
  // returns new value for currFile or null
  return blogData.find(file => file.dir == currDir && file.filename == filename)
}

const cd = (currDir, dir) => {
  // return new value for currDir or null
  let newDirArr = currDir.split('/').filter(d => d != '')
  dir.split('/').forEach(d => {
    if (d == '..') newDirArr.pop()
    else if (d != '') newDirArr.push(d)
  })
  let newDir = newDirArr.length == 0 ? '/' : `/${newDirArr.join('/')}/`
  return blogData.some(file => file.dir == newDir) ? newDir : null
}

const ls = (currDir) => {
  // returns list of files in currDir
  return [
    ...blogData.filter(file => file.dir == currDir).map(file => file.filename),
    ...new Set(
      blogData
        .filter(file => file.dir.startsWith(currDir))
        .map(file => file.dir.replace(currDir, '').split('/')[0] + '/')
        .filter(dir => dir != '/')
    )
  ].toSorted()
}

export default Terminal

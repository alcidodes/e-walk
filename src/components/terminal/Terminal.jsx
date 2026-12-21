import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { rootDir, initText, commandList, houseLines } from './terminalConstants.js'
import blogData from '../../data/blogData.js'
import pageData from '../../data/pageData.js'
import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import HeightResizable from '../resizable/HeightResizable.jsx'
import * as styles from './Terminal.module.css'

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
    setTerminalInput(inputCursor < 0 ? lastInput : inputHistory.toReversed()[inputCursor])
  }, [inputCursor])

  useEffect(() => {
    // scroll terminal input into view when terminal output updates
    document.getElementById("input").scrollIntoView()
  }, [terminalOutput])

  const handleTerminalChange = (e) => {
    e.preventDefault()
    setTerminalInput(e.target.value)
  }

  const handleTerminalKeyDown = (e) => {
    // traverse input history on arrow up or arrow down
    switch (e.key) {
      case "ArrowUp":
        e.preventDefault()
        if (inputCursor < 0) setLastInput(terminalInput)
        if (inputCursor + 1 < inputHistory.length) setInputCursor(inputCursor => inputCursor + 1)
        break
      case "ArrowDown":
        e.preventDefault()
        if (inputCursor >= 0) setInputCursor(inputCursor => inputCursor - 1)
        break
      default:
        break
    }
  }

  const handleTerminalSubmit = (e) => {
    e.preventDefault()
    let output = [`e-walk:${rootDir}${currDir}$ ${terminalInput}`]
    const argv = terminalInput.split(' ')

    switch (argv[0]) {
      case "open":
        if (argv.length != 2) {
          output.push("usage: open <file>")
        } else {
          let newFile = open(currDir, argv[1])
          if (newFile) setCurrFile(newFile)
          else output.push("error: no such file")
        }
        break
      case "cd":
        if (argv.length != 2) {
          output.push(["usage: cd <dir>"])
        } else {
          let newDir = cd(currDir, argv[1])
          if (newDir) setCurrDir(newDir)
          else output.push("error: no such directory")
        }
        break
      case "clear":
        output = []
        break
      case "help":
        output = [...output, ...commandList]
        break
      case "ls":
        output = [...output, ...ls(currDir)]
        break
      case "house":
        output = [...output, ...houseLines]
        break
      default:
        output.push("error: command not recognised")
        break
    }

    setInputHistory(inputHistory => [...inputHistory, terminalInput])

    setTerminalOutput(output.length > 0 ? terminalOutput => [...terminalOutput, ...output] : [])
    setTerminalInput('')

    setLastInput('')
    setInputCursor(-1)
  }

  return (
    <PageWrapper className={styles.ide} backgroundImg="none">
      <aside>
        <nav className={styles.explorer}>
          <details open={false}>
            <summary>e-walk</summary>
            <ul>
              <li><Link to="/">home</Link></li>
            </ul>
            <details open={true}>
              <summary>info</summary>
              <ul>
                {
                  pageData
                    .filter(page => (page.path.startsWith("/info/")))
                    .map(page => <TerminalNavLink key={page.name} page={page} />)
                }
              </ul>
            </details>
            <details open={true}>
              <summary>things</summary>
              <ul>
                {
                  pageData
                    .filter(page => (page.path.startsWith("/things/")))
                    .map(page => <TerminalNavLink key={page.name} page={page} />)
                }
              </ul>
            </details>
            <details open={true}>
              <summary>media</summary>
              <ul>
                {
                  pageData
                    .filter(page => (page.path.startsWith("/media/")))
                    .map(page => <TerminalNavLink key={page.name} page={page} />)
                }
              </ul>
            </details>
            <details open={true}>
              <summary>shrines</summary>
              <ul>
                {
                  pageData
                    .filter(page => (page.path.startsWith("/shrines/")))
                    .map(page => <TerminalNavLink key={page.name} page={page} />)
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
    </PageWrapper>
  )
}

const TerminalNavLink = ({ page }) => {
  return (
    <li className={ page.name == "terminal" ? styles.selectedPage : '' }>
      <Link to={page.path}>{page.name}</Link>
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

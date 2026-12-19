const shrinePageRegex = /\/.*\/.*/
const rootDir = "~/src/data/blogs"

const initText = [
  "GET /Terminal.jsx .............. [HTTP/1.1 200 OK 4ms]",
  "GET /Terminal.module.css ....... [HTTP/1.1 200 OK 2ms]",
  " _____ _       __ __ _     _   __",
  "|  ___| |     / /   | |   | | / /",
  "|  _| | | _  / / /| | |   | |/ /",
  "| |___| |/ \\/ / __  | |___|  _ \\",
  "|_____|__/\\__/_/  |_|_____|_| \\_\\",
  " ",
  "type 'help' and enter for list of commands"
]

const commandList = [
  "commands:",
  "  open <file> .. open file in editor",
  "  cd <dir> ..... change current directory",
  "  clear ........ clear terminal screen",
  "  help ......... display list of commands",
  "  ls ........... display files in current directory"
]

const houseLines = [
  "                  ~~  ~~",
  "               _~~  ~~",
  "   ___________| |___",
  "  /           |_|   \\",
  " /___________________\\",
  "  |`````````````````|",
  "  | |```| |```|```| |",
  "  | |o  | |___|___| |",
  "  | |   |  ```````` |",
  "vvvvvvvvvvvvvvvvvvvvvvv",
  "```````````````````````"
]

export { shrinePageRegex, rootDir, initText, commandList, houseLines }

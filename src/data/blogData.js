const blogData = [{
  filename: "readme.md",
  dir: "/",
  content: `welcome to the terminal
  here's where i'll be storing my blogs

  you can view the blog files by entering 'ls' in the terminal
  to open a file, enter 'open <file>' where <file> is the filename
  to change directories, enter 'cd <dir>' where <dir> is the directory path relative to the current one
  enter 'cd ..' to move to the parent folder

  there's not much to see right now, but i hope to slowly build up the directory and add more commands to the terminal
  stay tuned...
  `
}, {
  filename: "blog1.txt",
  dir: "/",
  content: `date: 2026-09-10
  feeling cynical about the future.
  `
}, {
  filename: "file1.txt",
  dir: "/folder/",
  content: `try out the new <span style="color:blue">house</span> command on your local terminal today
  `
}]

export default blogData

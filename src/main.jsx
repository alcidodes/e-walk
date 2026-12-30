import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './main.css'

import Home from './components/home/Home.jsx'

import About from './components/about/About.jsx'
import Outgoing from './components/outgoing/Outgoing.jsx'

import MediaLog from './components/medialog/MediaLog.jsx'
import Music from './components/music/Music.jsx'

import Bugs from './components/bugs/Bugs.jsx'
import Chainmail from './components/chainmail/Chainmail.jsx'
import Lists from './components/lists/Lists.jsx'
import Photos from './components/photos/Photos.jsx'
import Recipes from './components/recipes/Recipes.jsx'
import Terminal from './components/terminal/Terminal.jsx'
// import Tutorials from './components/tutorials/Tutorials.jsx'
// import ReactTutorial from './components/tutorials/react/ReactTutorial.jsx'

import Deltarune from './components/deltarune/Deltarune.jsx'
import KGLW from './components/kglw/KGLW.jsx'
import TLT from './components/tlt/TLT.jsx'

import NotFound from './components/notfound/NotFound.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route index element={<Home />} />

      <Route path="info">
        <Route path="about" element={<About />} />
        <Route path="links" element={<Outgoing />} />
      </Route>

      <Route path="media">
        <Route path="media_log" element={<MediaLog />} />
        <Route path="music" element={<Music />} />
      </Route>

      <Route path="things">
        <Route path="bugs" element={<Bugs />} />
        <Route path="chainmail" element={<Chainmail />} />
        <Route path="lists" element={<Lists />} />
        <Route path="photos" element={<Photos />} />
        <Route path="recipes" element={<Recipes />} />
        <Route path="terminal" element={<Terminal />} />
        {/* <Route path="tutorials" element={<Tutorials />}>
          <Route index element={<ReactTutorial />} />
          <Route path="react" element={<ReactTutorial />} />
        </Route> */}
      </Route>
      
      <Route path="shrines">
        <Route path="deltarune" element={<Deltarune />} />
        <Route path="kglw" element={<KGLW />} />
        <Route path="tlt" element={<TLT />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>,
)

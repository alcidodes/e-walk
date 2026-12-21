import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router'
import './main.css'

import Home from './components/home/Home.jsx'
import About from './components/about/About.jsx'
import Bugs from './components/bugs/Bugs.jsx'
import MediaLog from './components/medialog/MediaLog.jsx'
import Music from './components/music/Music.jsx'
import Photos from './components/photos/Photos.jsx'
import Outgoing from './components/outgoing/Outgoing.jsx'
import Recipes from './components/recipes/Recipes.jsx'
import Terminal from './components/terminal/Terminal.jsx'
import Deltarune from './components/deltarune/Deltarune.jsx'
import KGLW from './components/kglw/KGLW.jsx'
import TLT from './components/tlt/TLT.jsx'
import NotFound from './components/notfound/NotFound.jsx'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/info/about" element={<About />} />
      <Route path="/things/bugs" element={<Bugs />} />
      <Route path="/info/links" element={<Outgoing />} />
      <Route path="/media/media_log" element={<MediaLog />} />
      <Route path="/media/music" element={<Music />} />
      <Route path="/things/photos" element={<Photos />} />
      <Route path="/things/recipes" element={<Recipes />} />
      <Route path="/things/terminal" element={<Terminal />} />
      <Route path="/shrines/deltarune" element={<Deltarune />} />
      <Route path="/shrines/kglw" element={<KGLW />} />
      <Route path="/shrines/tlt" element={<TLT />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>,
)

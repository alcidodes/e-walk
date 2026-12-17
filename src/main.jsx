import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route, Links } from 'react-router'
import './main.css'

import Home from './components/home/Home'
import About from './components/about/About'
import Bugs from './components/bugs/Bugs'
import MediaLog from './components/medialog/MediaLog'
import Music from './components/music/Music'
import Photos from './components/photos/Photos'
import Outgoing from './components/outgoing/Outgoing'
import Recipes from './components/recipes/Recipes'
import Terminal from './components/terminal/Terminal'
import Deltarune from './components/shrines/deltarune/Deltarune'
import KGLW from './components/shrines/kglw/KGLW'
import TLT from './components/shrines/tlt/TLT'
import NotFound from './components/notfound/NotFound'

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/bugs" element={<Bugs />} />
      <Route path="/links" element={<Outgoing />} />
      <Route path="/media_log" element={<MediaLog />} />
      <Route path="/music" element={<Music />} />
      <Route path="/photos" element={<Photos />} />
      <Route path="/recipes" element={<Recipes />} />
      <Route path="/terminal" element={<Terminal />} />
      <Route path="/shrines/deltarune" element={<Deltarune />} />
      <Route path="/shrines/kglw" element={<KGLW />} />
      <Route path="/shrines/tlt" element={<TLT />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </BrowserRouter>,
)

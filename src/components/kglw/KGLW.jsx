import { useState } from 'react'
import { albumImgPath } from '../../constants.js'
import musicData from '../../data/musicData.js'
import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import Nav from '../nav/Nav.jsx'
import AsideDetails from '../aside/AsideDetails.jsx'
import Signpost from '../signpost/Signpost.jsx'
import LoadedImage from '../image/LoadedImage.jsx'
import * as styles from './KGLW.module.css'

const kglwData = musicData.filter(album => album.artist == "King Gizzard & The Lizard Wizard").toReversed()
const toAlbumImgPath = (id) => `${albumImgPath}${id}-Cover-Art.jpg`

const KGLW = () => {
  const [selectedAlbum, setSelectedAlbum] = useState(kglwData[0])

  return (
    <PageWrapper className={styles.kglw} backgroundImg="none">
      <aside>
        <Nav />
        <h1>KING GIZZARD & THE LIZARD WIZARD!!!</h1>
        <p>king gizzard and the lizard wizard are my fav band of all time. they mean a lot to me.</p>
        <p>here's a list of their albums with the tracklists and my thoughts. my fav tracks are marked with stars.</p>
        <AsideDetails>
          <p>my first exposure to kg was bloody ripper from 12 bar bruise, recommended to me by a random uquiz i did in like 2023, which is really funny in hindsight. this led me to listen to work this time from oddments, which is the song that really got me into the band.</p>
          <p>i love how versatile kg is, and with the shear amount of albums they've released over the years i don't think i'll ever get bored of them. their jam out songs never get old. i can't tell you how many times i've listened to laminated denim, its divine.</p>
          <p>polygondwanaland is my fav album of all time. the polyrhythms, the layers, the atmosphere, the flow of the tracks all sound like heaven to my ears.</p>
          <p>and as an artist, jason galea (who does pretty much all of kg's album art, posters, and merch) is a huge inspiration for me. he captures the energy and versatility of the band perfectly through his beautifully colourful and crazy detailed work. his talent is mind boggling, so cool.</p>
          <p>if you want to give king gizzard a listen for the first time, i recommend checking out <a href="https://www.getintogizz.com/" target="_blank">getintogizz.com</a>! it provides a great guide through their discography.</p>
        </AsideDetails>
      </aside>
      <main id="content">
        <section className={styles.albumGallery}>
          {kglwData.map(album => <AlbumButton key={album.id} album={album} onClick={() => setSelectedAlbum(album)} />)}
        </section>
        <section className={styles.selectedAlbum}>
          <AlbumInfo album={selectedAlbum} />
        </section>
      </main>
      <Signpost page="kglw" />
    </PageWrapper>
  )
}

const AlbumButton = ({ album, onClick }) => {
  return (
    <div className={styles.albumButton}>
      <button
        onClick={onClick}
      >
        <LoadedImage
          src={toAlbumImgPath(album.id)}
          alt={album.album}
        />
      </button>
      <AlbumInfo album={album} />
    </div>
  )
}

const AlbumInfo = ({ album }) => {
  return (
    <div className={styles.albumInfo}>
      <LoadedImage
        src={toAlbumImgPath(album.id)}
        alt={album.album}
      />
      <div>
        <p>★ {album.album} ({album.year})</p>
        <div>
          <ol>{album.tracks.map((track, ind) => <li key={ind}>{track}</li>)}</ol>
        </div>
        <p>
          listening status:<br/>
          {album.listeningStatus}
        </p>
        <p>
          notes:<br/>
          {album.notes}
        </p>
      </div>
    </div>
  )
}

export default KGLW

import { useState } from 'react'
import { albumImgPath } from '../../../constants'
import kglwData from '../../../data/kglwData'
import Nav from '../../nav/Nav'
import AsideDetails from '../../aside/AsideDetails'
import LoadedImage from '../../image/LoadedImage'
import styles from './KGLW.module.css'

const toAlbumImgPath = (id) => `${albumImgPath}${id}-Cover-Art.jpg`

const KGLW = () => {
  const [selectedAlbum, setSelectedAlbum] = useState(null)

  const AlbumInfo = (album) => {
    return (
      <div className={styles.albumContainer} key={album.id} id={album.id}>
        <button
          onClick={() => {
            setSelectedAlbum(selectedAlbum => selectedAlbum == album.id ? null : album.id)
            document.getElementById(album.id).scrollIntoView()
          }}
        >
          <LoadedImage
            className={styles.albumImg}
            src={toAlbumImgPath(album.id)}
            alt={album.album}
          />
        </button>
        { selectedAlbum == album.id &&
          <div className={styles.albumText}>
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
        }
      </div>
    )
  }
  
  return (
    <div className={styles.kglw}>
      <aside>
        <Nav />
        <h1>KING GIZZARD & THE LIZARD WIZARD!!!</h1>
        <p>king gizzard and the lizard wizard are my fav band of all time. they mean a lot to me.</p>
        <AsideDetails>
          <p>my first exposure to them was bloody ripper from 12 bar bruise, which was recommended to me by a random uquiz i did in like 2023, which is really funny in hindsight. this led me to listen to work this time from oddments, which is the song that really got me into the band.</p>
          <p>i love how versatile kg is, and with the shear amount of albums they've released over the years i don't think i'll ever get bored of them. their jam out songs never get old. i can't tell you how many times i've listened to laminated denim, its divine.</p>
          <p>polygondwanaland is my fav album from them, and my fav album of all time. the polyrhythms, the layers, the atmosphere, the flow of the tracks all sound like heaven to my ears.</p>
          <p>and as an artist, jason galea (who does pretty much all of kg's album art, posters, merch, etc.) is a huge inspiration for me. he captures the energy and versatility of the band perfectly through his beautifully colourful and crazy detailed work. his talent is mind boggling, so cool.</p>
          <p>if you want to give king gizzard a listen for the first time, i recommend checking out <a href="https://www.getintogizz.com/" target="_blank">getintogizz.com</a>! it provides a great guide through their discography</p>
          <p>on this page is a list of all of kg's albums along with their tracklists and my thoughts. click on the albums for info. my fav tracks are marked with stars.</p>
        </AsideDetails>
      </aside>
      <main id="content">
        {kglwData.map(album => AlbumInfo(album))}
      </main>
    </div>
  )
}

export default KGLW

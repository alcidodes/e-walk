import { photoImgPath } from '../../constants.js'
import photoData from '../../data/photoData.js'
import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import Nav from '../nav/Nav.jsx'
import Signpost from '../signpost/Signpost.jsx'
import LoadedImage from '../image/LoadedImage.jsx'
import * as styles from './Photos.module.css'

const Photos = () => {
  return (
    <PageWrapper className={styles.photos} backgroundImg="background-g2.png">
      <aside>
        <Nav />
        <h1>Welcome to the photo gallery</h1>
        <p>these where taken by me using my phone</p>
      </aside>
      <main id="content" className={styles.photoContainer}>
        {photoData.map(photo => <Photo key={photo.id} photo={photo} />)}
      </main>
      <Signpost page="photos" />
    </PageWrapper>
  )
}

const Photo = ({ photo }) => {
  return (
    <figure>
      <LoadedImage
        className={styles.figureImg}
        src={`${photoImgPath}${photo.id}.jpg`}
        alt={`a photo taken on ${photo.id}`}
      />
      <figcaption><i>{photo.id}</i></figcaption>
    </figure>
  )
}

export default Photos

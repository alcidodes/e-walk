import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import Map from './Map.jsx'
import MapAside from './MapAside.jsx'
import MapNav from './MapNav.jsx'
import * as styles from './Home.module.css'

const Home = () => {
  return (
    <PageWrapper className={styles.home}>
      <main id="content" className={styles.mapContainer}>
        <Map />
        <MapNav />
      </main>
      <aside className={styles.mapAside}>
        <MapAside />
      </aside>
    </PageWrapper>
  )
}

export default Home

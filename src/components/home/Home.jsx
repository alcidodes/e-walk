import Map from './Map.jsx'
import MapAside from './MapAside.jsx'
import MapNav from './MapNav.jsx'
import * as styles from './Home.module.css'

const Home = () => {
  return (
    <div className={styles.home}>
      <main id="content" className={styles.mapContainer}>
        <Map />
        <MapNav />
      </main>
      <aside className={styles.mapAside}>
        <MapAside />
      </aside>
    </div>
  )
}

export default Home

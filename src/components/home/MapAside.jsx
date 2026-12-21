import { useEffect } from 'react'
import { Link } from 'react-router'
import { mapImgPath, iconImgPath } from '../../constants.js'
import changelog from '../../data/changelog.js'
import * as styles from './MapAside.module.css'

const webringScripts = [
  "https://cdring.neocities.org/cdring/onionring-variables.js",
  "https://cdring.neocities.org/cdring/onionring-widget.js",
  "https://kglw.neocities.org/onionring-variables.js",
  "https://kglw.neocities.org/onionring-widget.js"
]

const MapAside = () => {
  const LoadExternalScript = (url) => {
    useEffect(() => {
      const script = document.createElement('script')
    
      script.src = url
      script.async = true
    
      document.body.appendChild(script)
        
      return (() => { document.body.removeChild(script) })
    }, [url]);
  }

  webringScripts.forEach(url => LoadExternalScript(url))

  return (
    <div className={styles.mapAside}>
      <h1>Updates</h1>
      <ul className={styles.changelog}>
        {changelog.map((log, ind) => <li key={ind}><b>{log.date}</b>: {log.desc}</li>)}
      </ul>
        
      <div className={styles.corkboard} style={{ backgroundImage: `url(${mapImgPath}noise.png)` }}>
        <Link className={styles.animatedImg} id={styles.left} to="/shrines/kglw"
          style={{ zIndex: 1, alignSelf: "center", rotate: "12deg", boxShadow: "none" }}
        >
          <img src={`${mapImgPath}warning-croc.png`} alt="beware of crocodiles" title="beware of crocodiles" />
        </Link>

        <div className={`${styles.animatedImg} ${styles.note}`} id={styles.right}
          style={{ rotate: "-4deg" }}
        >
          <p style={{ marginRight: "1ch" }}>feeling:</p>
          <a href="https://www.imood.com/users/e_walk" target="_blank">
            <img src="https://moods.imood.com/display/uname-e_walk/trans-1/imood.gif" alt="current mood" />
          </a>
        </div>

        <p className={`${styles.animatedImg} ${styles.note}`} id={styles.left}
          style={{ alignSelf: "flex-end", marginTop: "10px", width: "150px", rotate: "2deg" }}
        >
          scroll down for webrings
        </p>

        <Link className={styles.animatedImg} id={styles.left} to="/info/about"
          style={{ alignSelf: "center", marginTop: "25px", marginLeft: "70px", height: "150px", rotate: "-5deg" }}
        >
          <svg width="90" height="150" aria-label="mini brochure button">
            <defs>
              <linearGradient id="sky">
                <stop offset="0%" stopColor="#9bdea8"/>
                <stop offset="50%" stopColor="#dbefaf"/>
                <stop offset="100%" stopColor="#9bdea8"/>
              </linearGradient>
            </defs>
            <rect width="90" height="150" x="0" y="0" fill="#6dc37a"/>
            <path fill="url(#sky)" d="M 0,75 Q 23,38 45,75 t 45,0 M 90,75 90,0 0,0 0,75"/>
            <rect width="45" height="4" x="10" y="10" fill="black"/>
            <rect width="45" height="4" x="25" y="20" fill="black"/>
          </svg>
        </Link>

        <Link className={`${styles.animatedImg} ${styles.photo}`} id={styles.left} to="/things/photos"
          style={{ zIndex: 1, marginTop: "-60px", rotate: "-8deg" }}
        >
          <img src={`${mapImgPath}photo.png`} alt="nature photo" />
        </Link>

        <img className={styles.animatedImg} id={styles.left}
          src={`${iconImgPath}electronic-trail-badge.png`} alt="electronic trail logo"
          style={{ alignSelf: "flex-end", margin: "10px 0", width: "110px", borderRadius: "60px" }}
        />

        <div className={`${styles.note} ${styles.cdr}`} id="cdr"
          style={{ alignSelf: "center", marginTop: "10px" }}
        >
          <div>
            <div>
              <p>This site is part of the <strong><a href="https://cdring.neocities.org/">CDRing</a></strong></p>
              <div>
                <a href="https://cyanweb.neocities.org">&lt; Prev</a>
                <a href="https://cdring.neocities.org/">
                  <img src="https://cdring.neocities.org/ringcdimages/kgatlw2.jpg" alt="CDRing badge"/>
                </a>
                <a href="https://rawrpawz1.neocities.org">Next &gt;</a>
              </div>
              <p><a href="https://cdring.neocities.org/">Index</a></p>
            </div>
          </div>
        </div>

        <div className={`${styles.note} ${styles.kglw}`} id="kglw-webring"
          style={{ marginTop: "10px" }}
        />

        <div className={styles.note}
          style={{ textAlign: "center", alignSelf: "center", marginTop: "10px" }}
        >
          <a href="https://baccyflap.com/noai/?prv&s=ewa" target="_top">prev</a>
          <div>
            <a href="https://baccyflap.com/noai" target="_blank">no ai webring</a>
            <a href="https://baccyflap.com/noai/?rnd" target="_top" style={{ fontSize: "80%" }}>(random)</a>
          </div>
          <a href="https://baccyflap.com/noai/?nxt&s=ewa" target="_top">next</a>
        </div>
      </div>
    </div>
  )
}

export default MapAside

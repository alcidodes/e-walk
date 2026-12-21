import { useState } from 'react'
import { Link } from 'react-router'
import { aboutImgPath, iconImgPath } from '../../constants.js'
import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import Nav from '../nav/Nav.jsx'
import LoadedImage from '../image/LoadedImage.jsx'
import * as styles from './About.module.css'

const About = () => {
  const [openBrochure, setOpenBrochure] = useState(false)

  return (
    <PageWrapper className={styles.about}>
      <main id="content">
        <Nav />
				<div>
					<div className={styles.brochure} style={{ zIndex: 3 }}>
						<div className={styles.brochurePage} id={styles.first}
              onClick={() => { if (window.innerWidth > 1100) setOpenBrochure(openBrochure => !openBrochure) }}
              style={ openBrochure? { transform: `
								translateX(calc(${-openBrochure} * var(--brochure-width)))
								skewY(calc(${-openBrochure} * var(--brochure-skew)))
								` } : {}
							}
            >
							<svg className={styles.svgBackground} alt="">
								<defs>
									<linearGradient id="sky">
										<stop offset="0%" stopColor="#9bdea8"/>
										<stop offset="50%" stopColor="#dbefaf"/>
										<stop offset="100%" stopColor="#9bdea8"/>
									</linearGradient>
								</defs>
								<path fill="url(#sky)" d="M 0,300 Q 90,150 180,300 t 180,0 M 360,300 360,0 0,0 0,300"/>
								<path fill="#004a2a" d="M 120,270 l 15,40 -30,0"/>
								<path fill="#004a2a" d="M 080,320 l 15,40 -30,0"/>
								<path fill="#004a2a" d="M 160,320 l 15,40 -30,0"/>
								<path fill="#004a2a" d="M 120,370 l 15,40 -30,0"/>
								<path fill="#004a2a" d="M 160,370 l 15,40 -30,0"/>
								<path fill="#004a2a" d="M 080,420 l 15,40 -30,0"/>
								<path fill="#004a2a" d="M 250,420 l 15,40 -30,0"/>
								<path fill="#004a2a" d="M 290,420 l 15,40 -30,0"/>
								<path fill="#004a2a" d="M 330,370 l 15,40 -30,0"/>
								<rect fill="white" width="360" height="65" x="0" y="535"/>
							</svg>
							<div className={`${styles.brochureHeader} ${styles.titleText}`}>
								<h1 style={{ marginBottom: 0 }}>Welcome to the</h1>
								<h1 style={{ marginTop: 0, marginLeft: "2ch" }}>electronic trail</h1>
							</div>
							<div className={styles.brochureFooter}>
								<img className={styles.badge} src={`${iconImgPath}electronic-trail-badge.png`} alt="" />
							</div>
						</div>
					</div>
					<div className={styles.brochure} style={{ zIndex: 2 }}>
						<div className={styles.brochurePage} id={styles.second}
              style={ openBrochure? { transform: `
								skewY(calc(${+openBrochure} * var(--brochure-skew)))
								` } : {}
							}
            >
							<svg className={styles.svgBackground} alt="">
								<defs>
									<linearGradient id="sky2">
										<stop offset="0%" stopColor="#9bdea8" />
										<stop offset="100%" stopColor="#96cca4" />
									</linearGradient>
								</defs>
								<path fill="url(#sky2)" d="M 0,300 Q 180,0 360,300 M 360,300 360,0 0,0 0,300"/>
							</svg>
							<div className={`${styles.brochureHeader} ${styles.photoContainer}`} style={{ display: "grid" }}>
								<LoadedImage
									className={styles.photo}
									src={`${aboutImgPath}brochure-photo1.png`}
									alt="nature photo"
								/>
								<LoadedImage
									className={styles.photo}
									src={`${aboutImgPath}brochure-photo2.png`}
									alt="nature photo"
								/>
							</div>
							<div className={styles.brochureFooter}>
								<h2>About the webmaster</h2>
								<p>my name is el (she/her). i'm an undergrad computer science student who loves art, music, games,
									reading, nature walks, and food.</p>
								<p>when not at uni i'm usually working on this site, listening to <Link to="/shrines/kglw">king gizzard
								  and the lizard wizard</Link>, or overthinking everything.</p>
							</div>
						</div>
					</div>
					<div className={styles.brochure} style={{ zIndex: 1 }}>
						<div className={styles.brochurePage}
              style={ openBrochure? { transform: `
								translateX(calc(${+openBrochure} * var(--brochure-width)))
								skewY(calc(${-openBrochure} * var(--brochure-skew)))
								` } : {}
							}
            >
							<svg className={styles.svgBackground} alt="">
								<defs>
									<radialGradient id="sun">
										<stop offset="0%" stopColor="#d1f8bc"/>
										<stop offset="70%" stopColor="#dbefaf"/>
									</radialGradient>
								</defs>
								<path fill="#9bdea8" d="M 0,300 Q 180,600 360,300 M 360,300 360,0 0,0 0,300"/>
								<circle cx="180" cy="370" r="50" fill="url(#sun)"/>
							</svg>
							<div className={styles.brochureHeader}>
								<h2>About the trail</h2>
								<p>this site is a self-indulgent display of my interests and hobbies, and it will probably forever be a
									work in progress.</p>
								<p>it was made with reactjs using vscode and tested on firefox. i update the site
									via <a href="https://github.com/alcidodes/e-walk">github</a>.
								</p>
								<p>
									i've done my best to make this site accessible by using alt text, high contrast, readable fonts, and
									minimal moving elements, but there's still room for improvement.
								</p>
							</div>
							<div className={styles.brochureFooter}>
								<p>take a walk through here for however long you like, follow the signposts if you get lost, and thanks
									for passing by!</p>
								<p>consider following me on <a href="https://neocities.org/site/e-walk">neocities</a> or signing
								  my <a href="https://e-walk.atabook.org/">guestbook</a> on your way out :-)</p>
							</div>
						</div>
					</div>
				</div>
      </main>
    </PageWrapper>
  )
}

export default About

import { buttonImgPath } from '../../constants.js'
import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import Nav from '../nav/Nav.jsx'
import * as styles from './Outgoing.module.css'

const Outgoing = () => {
  return (
    <PageWrapper>
      <aside>
        <Nav />
        <h1>Links n stuff</h1>
				<section>
					<div className={styles.buttonsContainer}>
						<a href="https://e-walk.neocities.org/" target="_blank"><img src={`${buttonImgPath}e-walk-button.gif`} alt="e-walk" /></a>
						<p style={{ margin: 0, alignSelf: "center" }}>my button!</p>
					</div>
          <h1>Cool sites!</h1>
          <div className={styles.buttonsContainer}>
            <a href="https://altalenae.neocities.org/" target="_blank"><img src={`${buttonImgPath}altalenae-button.png`} alt="altalenae" /></a>
            <a href="https://brachypelmide.neocities.org/" target="_blank"><img src={`${buttonImgPath}brachypelmide-button.gif`} alt="brachypelmide" /></a>
            <a href="https://crotovane.neocities.org/" target="_blank"><img src={`${buttonImgPath}crotovane-button.png`} alt="crotovane" /></a>
            <a href="https://digitalhumus.neocities.org/" target="_blank"><img src={`${buttonImgPath}digitalhumus-button.gif`} alt="digitalhumus" /></a>
            <div style={{ height: "31px", width: "88px" }}>
							<a style={{ backgroundColor: "transparent", color: "black", textDecoration: "none" }} href="https://dir.emptiness.io" target="_blank">
								<div style={{ position: "relative", backgroundColor: "#e7fa19", color: "black", fontFamily: "Verdana", fontSize: "10px", height: "31px", width: "88px", overflow: "hidden", border: "1px black", margin: "0 0 0 0", padding: "0 0 0 0", }}>
									<span style={{ width: "31px", height: "88px", position: "absolute", transform: "rotate(-90deg) translatey(-88px)", transformOrigin: "top right", display: "flex", justifyContent: "flex-end", fontSize: "2px", fontFamily: "monospace", overflowWrap: "anywhere", top: "0", right: "0", }}>this is an 88x31 button made entirely out of text because that is the theme of the website. i am human. we are human. fuck the algorithm. take back the web. this is an 88x31 button made entirely out of text because that is the theme of the website. i am human. we are human. fuck the algorithm. take back the web. this is an 88x31 button made entirely out of text because that is the theme of the website.</span>
									<span style={{ position: "absolute", fontSize: "4px", left: "48px", }}>&#9654;&#9654;&#9654;&#9654;&#9654;</span>
									<span style={{ backgroundColor: "black", height: "3px", width: "44px", position: "absolute", top: "5px", left: "0", }}></span>
									<span style={{ backgroundColor: "black", width: "5px", height: "31px", position: "absolute", top: "0", right: "5px", }}></span>
									<span style={{ backgroundColor: "black", color: "#e7fa19", fontSize: "8px", position: "absolute", right: "0", bottom: "5px", zIndex: "3", }}>$DIR&gt;EMPTINESS</span>
								</div>
							</a>
						</div>
            <a href="https://espy.world/" target="_blank"><img src={`${buttonImgPath}espy-world-button.gif`} alt="espy world" /></a>
            <a href="https://fearofmusic.neocities.org/" target="_blank"><img src={`${buttonImgPath}fearofmusic-button.png`} alt="fearofmusic" /></a>
            <a href="https://gameheart.neocities.org/" target="_blank"><img src={`${buttonImgPath}gameheart-button.gif`} alt="gameheart" /></a>
            <a href="https://ghostingpen.net/" target="_blank"><img src={`${buttonImgPath}ghostingpen-button.png`} alt="ghostingpen" /></a>
						<a href="https://johndavid.neocities.org/" target="_blank"><img src={`${buttonImgPath}john-david-button.webp`} alt="johndavid" /></a>
            <a href="https://karpverse.net/" target="_blank"><img src={`${buttonImgPath}karpverse-button.png`} alt="karpverse" /></a>
            <a href="https://kirb.pet/" target="_blank"><img src={`${buttonImgPath}kirb-button.gif`} alt="kirbeedia" /></a>
						<a href="https://petrapixel.neocities.org/" target="_blank"><img src={`${buttonImgPath}petrapixel-button.png`} alt="petrapixel" /></a>
            <a href="https://polyducks.co.uk/" target="_blank"><img src={`${buttonImgPath}polyducks-button.gif`} alt="polyducks" /></a>
            <a href="https://ribo.zone/" target="_blank"><img src={`${buttonImgPath}ribozone-button.png`} alt="ribozone" /></a>
            <a href="https://scenemime.neocities.org/" target="_blank"><img src={`${buttonImgPath}scenemime-button.gif`} alt="scenemime" /></a>
            <a href="https://snails.town/" target="_blank"><img src={`${buttonImgPath}snails-button.png`} alt="snails" /></a>
            <a href="https://tabf5.com/" target="_blank"><img src={`${buttonImgPath}tab5-button.gif`} alt="tab5" /></a>
            <a href="https://vulpecula.neocities.org/" target="_blank"><img src={`${buttonImgPath}vulpecula-button.gif`} alt="vulpecula" /></a>
            <a href="https://worldwideshen.neocities.org/" target="_blank"><img src={`${buttonImgPath}worldwideshen-button.gif`} alt="worldwideshen" /></a>
            <a href="https://wriorango.neocities.org/" target="_blank"><img src={`${buttonImgPath}wriorango-button.png`} alt="wriorango" /></a>
            <a href="https://zabnikinthevoid.neocities.org/" target="_blank"><img src={`${buttonImgPath}zabnikinthevoid-button.png`} alt="zabnikinthevoid" /></a>
          </div>
        </section>
      </aside>
      <main id="content">
        <section>
					<h1>Credits</h1>
					<p>photos page layout was inspired by <a href="https://ribo.zone/free/snippets/" target="_blank">ribo zone</a></p>
					<p>album gallery layout was inspired by <a href="https://altalenae.neocities.org/" target="_blank">altalenae</a></p>
					<p>album gallery images were retrieved from <a href="https://rateyourmusic.com/" target="_blank">rate your music</a></p>
					<p>lists page layout was inspired by <a href="https://crotovane.neocities.org/" target="_blank">crotovane</a></p>
					{/* <p>media log was inspired by <a href="https://vulpecula.neocities.org/" target="_blank">vulpecula</a></p> */}
				</section>

				<section>
					<h1>Fun stuff</h1>
					<p><a href="https://radio.garden/" target="_blank">radio garden</a> - listen to live radio from anywhere around the world</p>
					<p><a href="https://www.sbnation.com/a/17776-football" target="_blank">17776</a> - multi-media speculative fiction narrative by Jon Bois</p>
					<p><a href="https://www.mysteryfleshpitnationalpark.com/" target="_blank">mystery flesh pit national park</a> - multi-media sci-fi/horror project by Trevor Roberts</p>
					<p><a href="https://wikenigma.org.uk/" target="_blank">wikenigma</a> - encyclopedia of unknowns</p>
					<p><a href="https://libraryofbabel.info/" target="_blank">the library of babel</a> - a library containing every possible combination of characters</p>
					<p><a href="https://www.dragonflycave.com/" target="_blank">the cave of dragonflies</a> - pokémon fan site</p>
				</section>

				<section>
					<h1>Cool artist sites</h1>
					<p><a href="https://jasongalea.com/" target="_blank">jason galea</a> - king gizzard art and visuals</p>
					<p><a href="https://cargocollective.com/felixcolgrave" target="_blank">felix colgrave</a> - cool animations</p>
					<p><a href="https://kingofooo.tumblr.com/" target="_blank">king of ooo</a> - adventure time crew art</p>
				</section>

				<section>
					<h1>Youtube videos</h1>
					<p><a href="https://www.youtube.com/watch?v=5wAo54DHDY0" target="_blank">MyHouse.WAD - Inside Doom's Most Terrifying Mod by Power Pak</a></p>
					<p><a href="https://www.youtube.com/watch?v=KZokQov_aH0" target="_blank">The Witness - A Great Game That You Shouldn't Play by Joseph Anderson</a></p>
					<p><a href="https://www.youtube.com/watch?v=JsNm2YLrk30" target="_blank">Pathologic is Genius, And Here's Why by hbomberguy</a></p>
					<p><a href="https://www.youtube.com/watch?v=yDp3cB5fHXQ" target="_blank">Plagiarism and You(Tube) by hbomberguy</a></p>
					<p><a href="https://www.youtube.com/watch?v=kya_LXa_y1E" target="_blank">string theory lied to us and now science communication is hard by Angela Collier</a></p>
				</section>
      </main>
    </PageWrapper>
  )
}

export default Outgoing

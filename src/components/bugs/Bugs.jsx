import { bugImgPath } from '../../constants.js'
import bugData from '../../data/bugData.js'
import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import Nav from '../nav/Nav.jsx'
import AsideDetails from '../aside/AsideDetails.jsx'
import Signpost from '../signpost/Signpost.jsx'
import LoadedImage from '../image/LoadedImage.jsx'
import * as styles from './Bugs.module.css'

const Bugs = () => {
  return (
    <PageWrapper className={styles.bugs} backgroundImg="background-c2.png">
      <aside>
        <Nav />
        <h1>Welcome to the bug gallery</h1>
        <p>these guys were drawn by me using coloured pencil.</p>
        <AsideDetails>
          <p>
            beetles are insects in the order coleoptera.
            they the largest order of insects and make up 25% of all known animal species.
            they play important roles in their ecosystem as pollinators, decomposers, and food sources.
          </p>
          <p>i love beetles, they vary so widely in form and colour that i never get bored of drawing them.</p>
        </AsideDetails>
      </aside>
      <main id="content" className={styles.bugContainer}>
        {bugData.map(bug => <Bug key={bug.id} bug={bug} />)}
      </main>
      <Signpost page="bugs" />
    </PageWrapper>
  )
}

const Bug = ({ bug }) => {
  return (
    <div className={styles.figureBorder}>
      <figure>
        <LoadedImage
          className={styles.figureImg}
          src={`${bugImgPath}${bug.id}-${bug.name.replace(' ', '-')}.png`}
          alt={bug.name}
        />
        <figcaption><i>{bug.name}</i></figcaption>
      </figure>
    </div>
  )
}

export default Bugs

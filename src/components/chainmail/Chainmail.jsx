import { backgroundImgPath, chainmailImgPath } from '../../constants.js'
import chainmailData from '../../data/chainmailData.js'
import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import Nav from '../nav/Nav.jsx'
import Signpost from '../signpost/Signpost.jsx'
import LoadedImage from '../image/LoadedImage.jsx'
import * as styles from './Chainmail.module.css'

const Chainmail = () => {
  return (
    <PageWrapper className={styles.chainmail} backgroundImg="chainmail-background.png">
      <aside>
        <Nav />
        <h1>Welcome to the chainmail gallery</h1>
        <div className={styles.chainmailBanner} style={{ backgroundImage: `url(${backgroundImgPath}chainmail-background.png)` }} />
        <p>
          i recently picked up chainmail jewelry making as a hobby!
          i've been having a blast with it so far, i find working with my hands in this way very soothing.
        </p>
        <p>my go to site for weaves and tutorials is <a href="https://chainmailbasket.com/" target="_blank">chainmailbasket</a>!</p>
        <p><a href="https://www.mailleartisans.org/" target="_blank">M.A.I.L.</a> also has a great gallery of chainmail pieces for inspo.</p>
        <p>on this page is all the stuff i've made so far.</p>
        <p>note: AR = aspect ratio = inner diameter to wire diameter ratio of a ring</p>
        <div className={styles.chainmailBanner} style={{ backgroundImage: `url(${backgroundImgPath}chainmail-background.png)` }} />
      </aside>
      <main id="content">
        {chainmailData.map(mail => <MailEntry key={mail.id} mail={mail} />)}
      </main>
      <Signpost page="chainmail" />
    </PageWrapper>
  )
}

const MailEntry = ({ mail }) => {
  return (
    <div className={styles.chainmailContainer}>
      <LoadedImage
        className={styles.chainmailImg}
        src={`${chainmailImgPath}${mail.id}.png`}
        alt={`${mail.weaves} ${mail.type}`}
      />
      <div className={styles.chainmailInfo}>
        <table>
          <tbody>
            {Object.entries(mail).slice(1, mail.length).map(info => <MailInfo key={info[0]} info={info} />)}
          </tbody>
        </table>
      </div>
    </div>
  )
}

const MailInfo = ({ info }) => {
  let entryName = info[0];
  let entryValue = info[1];
  if (entryName === "ringCount") entryName = "ring count";
  else if (entryName === "ringType") entryName = "ring type";
  return (
    <tr>
      <th>{entryName}</th>
      <td>{entryValue}</td>
    </tr>
  )
}

export default Chainmail

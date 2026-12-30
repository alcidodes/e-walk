import { backgroundImgPath, listImgPath, toAlbumImgPath } from '../../constants.js'
import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import Nav from '../nav/Nav.jsx'
import Signpost from '../signpost/Signpost.jsx'
import styles from './Lists.module.css'

const Lists = () => {
  return (
    <PageWrapper className={styles.lists}>
      <main id="content">
        <Nav />
        <div className={styles.corkboardBorder} style={{ backgroundImage: `url(${backgroundImgPath}noise.png)` }}>
          <div className={styles.corkboard}>
            <div style={{ marginTop: "20px" }}>
              <h2>website to-do list</h2>
              <ul className={styles.todo}>
                <li>media log rework</li>
                <li>React tutorial</li>
                <li>song of the week</li>
                <li>now page</li>
              </ul>
            </div>
            <div>
              <h2>likes</h2>
              <ul>
                <li>rainforests</li>
                <li>petrichor</li>
                <li>entomology</li>
                <li>roguelikes</li>
                <li>physical media</li>
                <li>trinkets</li>
                <li>silver jewelry</li>
                <li>baggy pants</li>
                <li>mechanical pencils</li>
              </ul>
            </div>
            <div>
              <table>
                <tbody>
                  <tr>
                    <th colSpan={2}>favourite things</th>
                  </tr>
                  <tr>
                    <th>colour</th>
                    <td>green. can you tell?</td>
                  </tr>
                  <tr>
                    <th>vertebrate</th>
                    <td>cat</td>
                  </tr>
                  <tr>
                    <th>invertebrate</th>
                    <td>spiny flower mantis</td>
                  </tr>
                  <tr>
                    <th>tree</th>
                    <td>jacaranda</td>
                  </tr>
                  <tr>
                    <th>tea</th>
                    <td>yorkshire</td>
                  </tr>
                  <tr>
                    <th>pokemon</th>
                    <td>feraligatr</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
              <h2>favourite albums</h2>
              <img src={`${listImgPath}music3x3.png`} alt="top 9 favourite albums" width="190px" height="190px" />
            </div>
            <div style={{ marginTop: "20px" }}>
              <table>
                <tbody>
                  <tr>
                    <th colSpan={2}>favourite media</th>
                  </tr>
                  <tr>
                    <th>books</th>
                    <td>the locked tomb series, house of leaves, the spear cuts through water, entangled life, mdzs, jwqs</td>
                  </tr>
                  <tr>
                    <th>movies</th>
                    <td>spiderman atsv, brokeback mountain, moonlight, princess mononoke</td>
                  </tr>
                  <tr>
                    <th>tv</th>
                    <td>please like me, adventure time, arcane, orange is the new black, banana fish, merlin, the pitt</td>
                  </tr>
                  <tr>
                    <th>games</th>
                    <td>disco elysium, stardew valley, hollow knight, hades, deltarune</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div>
              <h2>used to make this site</h2>
              <ul>
                <li>HTML, CSS, JavaScript</li>
                <li>VSCode</li>
                <li>GitHub</li>
                <li>Neocities</li>
                <li>Clip Studio Paint</li>
                <li>Aseprite</li>
                <li>Lenovo Yoga laptop</li>
              </ul>
            </div>
            <div style={{ marginTop: "20px" }}>
              <h2>languages i've coded in</h2>
              <ul>
                <li>HMTL</li>
                <li>CSS</li>
                <li>JavaScript</li>
                <li>TypeScript</li>
                <li>Java</li>
                <li>Python</li>
                <li>C</li>
                <li>Bash</li>
                <li>GDScript (Godot)</li>
                <li>SQL</li>
                <li>MIPS assembly</li>
                <li>TeX (lol)</li>
              </ul>
            </div>
            <div style={{ width: "160px", marginTop: "30px" }}>
              <h2>languages i've attempted to learn</h2>
              <ul>
                <li>swedish</li>
                <li>german</li>
                <li>japanese</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
      <Signpost page="lists" />
    </PageWrapper>
  )
}

export default Lists

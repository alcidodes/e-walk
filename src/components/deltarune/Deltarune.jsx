import { deltaruneImgPath } from '../../constants.js'
import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import Nav from '../nav/Nav.jsx'
import Signpost from '../signpost/Signpost.jsx'
import * as styles from './Deltarune.module.css'

const Deltarune = () => {
  return (
    <PageWrapper className={styles.deltarune} backgroundImg="background-g1.png">
      <aside>
        <Nav />
        <h1>DELTARUNE SPECULATION</h1>
        <p>here's a collection of tidbits, predictions, and micro theories i have about Deltarune...</p>
        <p>a lot of these aren't fully fleshed out, they are just interesting possibilities.</p>
        <p>last updated: 16-12-26</p>
      </aside>
      <main id="content">
        <section>
          <h1>DESS KNIGHT THEORY</h1>
          <p>
            to me she's the most plausible candidate for the Knight.
            the antlers, the wiffle ball bat, the disappearance, the connection to Carol and Asgore,
            it all quite obviously points towards Dess manifesting as the Knight in some way.
          </p>
          <h1>CATS, EGGS AND HANDS</h1>
          <p>
            it is foreshadowed that Kris may loose their hand at some point.
            this could happen in an attack by IMAGE_FRIEND given Pink's dialogue in chapter 5.
          </p>
          <p>
            this event is somehow tied to Dess given the gacharoom dialogue.
            it is the only room that plays the findher track associated with Dess,
            and is only accessible by inserting 1225 points into the ball machine.
          </p>
          <p>
            Pink's dialogue also seems to imply that Dess went into hiding to escape the cats.
            perhaps the cats lured the Dreemur and Holiday children into the forest one night, and Dess got bitten,
            causing her to become paranoid? and maybe she went so far into hiding that she got lost in the games code?
          </p>
          <p>if Dess is the Knight, could the holes in the Knight's hands be cat bites?</p>
          <p>
            i find the gacharoom dialogue "you couldn't find your hand" extremely interesting in relation to Dess's
            disappearance. could it be that when a cat bites you, part of you disappears? becomes lost in darkness?
            similar to the Cheshire Cat gradually disappearing until only its grin is left?
            until all that's left of you is a shadow? perhaps this is how Dess became the Knight.
          </p>
				</section>

        <section className={styles.pinkDialogueBox} title="Pink's shop, ch5">
          <ul>
            <li>Kris, is your hand okay? It looks like... you've got a cat bite, mew.</li>
            <li>Cats can be nasty creatures, can't they, mew...?</li>
            <li>... I once met someone who REALLY liked cats, mew.</li>
            <li>They liked cats so much, they owned a whole hunting pack of them, mew!</li>
            <li>Of course, cats are fickle creatures, but they were very good at finding protein.</li>
            <li>Kris, if you have any protein, you must keep it hidden, and never let anyone see it.</li>
            <li>The cats are not too smart, but once they find a target, they never stop chasing it until they get bored.</li>
            <li>And when they find you, they bite... very, VERY, hard.</li>
            <li>Some people would do anything to get away from them, even change their appearance, or go into hiding...</li>
            <li>Oh, Kris, it's terrible, mew. It's terrible...</li>
            <li>Please be careful, Kris... promise...</li>
          </ul>
        </section>

        <div className={styles.twoColumns}>
          <section className={styles.dialogueBox} title="glass use">
            <ul>
              <li>You looked through the glass.</li>
              <li>For some strange reason, for just a brief moment...</li>
              <li>You thought you saw through your hand.</li>
            </ul>
          </section>
  
          <section className={styles.dialogueBox} title="gacharoom, ch3">
            <ul>
              <li>You used the machine.</li>
              <li>... The capsule came out.</li>
              <li>Inside was something hard like lacquer.</li>
              <li>It was a small, dark, triangle.</li>
              <li>You tried to take it...</li>
              <li>But, it slipped through your hand</li>
              <li>And you couldn't find it anymore.</li>
              <li>You couldn't find</li>
              <li>your hand.</li>
            </ul>
          </section>

          <section className={styles.dialogueBox} title="Yellow and Blue battle, ch5">
            <div className={styles.leftExpandTwoColumns}>
              <p>It's evidence. You'll know what it was evidence for when it happens.</p>
              <img src={`${deltaruneImgPath}egg.png`} alt="egg" />
            </div>
          </section>
  
          <section className={styles.dialogueBox} title="ROOTS room Organikk, ch4">
            <ul>
              <li>Lost where the forest would grow, the children followed the pointed tail.</li>
              <li>The poor children!</li>
            </ul>
          </section>
  
          <section className={styles.dialogueBox} title="Noelle, ch2">
            <ul>
              <li>... don't you miss exploring, Kris?</li>
              <li>Back when the four of us were kids?</li>
              <li>Gosh, remember that night we explored the forest behind the graveyard?</li>
            </ul>
          </section>
        </div>

        <section>
          <h1>ECHO KNIGHT THEORY</h1>
          <p>
            there's an alternate theory for how Dess is related to the Knight that i find very compelling.
            this theory is by Starays on yt, go watch their video <a href="https://www.youtube.com/watch?v=HaUfnXOV_hk" target="_blank">here</a>.
          </p>
          <p>
            it proposes that the Knight is a physical/darkworld manifestation of memories of Dess, born from darkness
            in a similar way to how the Shadow Crystals were made. that, in a way, the Knight is an echo of the
            collective lost dream/desire/will for Dess to be found.
          </p>
          <p>
            this theory is made very compelling by the chapter 5 unused script presumed to be from Dess.
            it ties up the overall theme of "Don't Forget" quite satisfyingly.
          </p>
          <p>
            another possibility is that the Knight could be a manifestation of Dess's own memories rather than others' memories of her.
            maybe her hope/will/determination to escape the darkness is what created the Knight?
          </p>
        </section>

        <div className={styles.twoColumns}>
          <section className={styles.dialogueBox} title="gml_GlobalScript_UNUSED, ch5">
            <ul>
              <li>I do have one thing, though.</li>
              <li>And that's memories.</li>
              <li>Memories of my life...</li>
              <li>Maybe that's all I am at this point.</li>
              <li>A collection of memory...</li>
              <li>...</li>
              <li>Then all I can do is... not forget, right?</li>
              <li>"Don't forget."</li>
              <li>I just have to keep telling myself that...</li>
            </ul>
          </section>
  
          <section className={styles.dialogueBox} title="Don't Forget, ch1">
            <ul>
              <li>When the light is running low</li>
              <li>And the shadows start to grow</li>
              <li>And the places that you know</li>
              <li>Seem like fantasy</li>
              <li>There's a light inside your soul</li>
              <li>That's still shining in the cold</li>
              <li>With the truth</li>
              <li>The promise in our hearts</li>
              <li>Don't forget</li>
              <li>I'm with you in the dark</li>
            </ul>
          </section>
        </div>

        <section>
          <h1>RETOLD ROUTES THEORY</h1>
          <p>this theory doesn't have much evidence but i think it's fun.</p>
          <p>
            the stories of Lord of the Hammer, Dragon Blazers, and Cat Petters The RPG allude to the 3 routes of Deltarune.
            what? 3 you say? yes, i think there are 3 different routes, the normal route, the weird route and
            a route in between where you forge the twisted sword (i.e. an aborted weird route).
            i think each of these routes will defy the prophecy in a different way.
          </p>
          <p>
            Lord of the Hammer is an interpretation of the prophecy -&gt; normal/pacifist route<br/>
            Dragon Blazers is based on Lord of the Hammer -&gt; weird route<br/>
            Cat Petters The RPG is a ripoff of Dragon Blazers -&gt; aborted weird route with eggs
          </p>
          <h1>QUESTIONS WITHOUT ANSWERS</h1>
          <p>
            who owns the hunting pack of cats?<br/>
            who is the forgotten man?<br/>
            why does the forgotten man have eggs?<br/>
            why does the forgotten man give us eggs?<br/>
            did the forgotten man become forgotten to escape the cats?<br/>
            what did Kris see behind the tree?<br/>
            will the eggs hatch?<br/>
            who is the angel in the prophecy?<br/>
            is Susie actually the girl in the prophecy?<br/>
            what is the missing line of the prophecy?<br/>
            what are the Knight's motivations?<br/>
            what are Carol and Asgore planning?<br/>
            what is Kris planning? what are their motivations? why are they creating dark fountains?<br/>
            what is the twisted sword for?<br/>
            will the pure crystal have a use outside of the twisted sword?
          </p>
        </section>
      </main>
      <Signpost page="deltarune" />
    </PageWrapper>
  )
}

export default Deltarune

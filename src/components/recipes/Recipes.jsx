import recipeData from '../../data/recipeData.js'
import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import Nav from '../nav/Nav.jsx'
import Signpost from '../signpost/Signpost.jsx'
import * as styles from './Recipes.module.css'

const Recipes = () => {
  return (
    <PageWrapper className={styles.recipes} backgroundImg="background-g1.png">
      <aside>
        <Nav />
        <h1>The cookbook</h1>
        <p>here's some recipes</p>
      </aside>
      <main id="content" className={styles.recipeContainer}>
        <RecipePages />
      </main>
      <Signpost page="recipes" />
    </PageWrapper>
  )
}

const RecipePages = () => {
  let [pages, dinnerLinks, lunchLinks, treatLinks] = [[],[],[],[]]
  let recipeLink = ''

  recipeData.forEach(recipe => {
    pages.push(<RecipePageSpread key={recipe.id} recipe={recipe} />)
    recipeLink = <li key={recipe.id}><a href={'#' + recipe.id}>{recipe.name}</a></li>
    switch (recipe.type) {
      case "Lunch":
        lunchLinks.push(recipeLink)
        break
      case "Treat":
        treatLinks.push(recipeLink)
        break
      default:
        dinnerLinks.push(recipeLink)
        break
    }
  })

  return (
    <>
      <div className={`${styles.book} ${styles.start}`} id="start">
        <div className={styles.pageL}>
          <h2>Dinner</h2>
          <ul>{dinnerLinks}</ul>

          <h2>Lunch</h2>
          <ul>{lunchLinks}</ul>
          
          <h2>Treat</h2>
          <ul>{treatLinks}</ul>
        </div>
        <div className={styles.seam} />
        <div className={styles.pageR} />
      </div>
      {pages}
    </>
  )
}

const RecipePageSpread = ({ recipe }) => {
  return (
    <div className={styles.book} id={recipe.id}>
      <div className={styles.pageL}>
        <div className={styles.pageTurn}><a href="#start">&lt;- back</a></div>
        <h1>{recipe.name}</h1>
        <p>Serves: {recipe.serves}</p>
        <h2>Ingredients</h2>
        <ul>{recipe.ingredients.map((ing, ind) => <li key={ind}>{ing}</li>)}</ul>
      </div>
      <div className={styles.seam} />
      <div className={styles.pageR}>
        <h2>Instructions</h2>
        <ol>{recipe.instructions.map((ins, ind) => <li key={ind}>{ins}</li>)}</ol>
      </div>
    </div>
  )
}

export default Recipes

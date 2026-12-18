import { Link } from 'react-router'
import pageData from '../../data/pageData'
import styles from './Signpost.module.css'

const Signpost = ({ page }) => {
  const signpostPages = pageData.filter(p => p.signpost)

  let pageIndex = signpostPages.findIndex(p => p.path.endsWith(page))
  if (pageIndex <= 0) pageIndex = signpostPages.length

  const prevPage = signpostPages[(pageIndex - 1) % signpostPages.length]
  const nextPage = signpostPages[(pageIndex + 1) % signpostPages.length]

  return (
    <div className={styles.container}>
      <div className={styles.signpost}>
        <div className={styles.sign}>
          <Link to={prevPage.path.replace(/^\./, '')}>prev</Link>
          <Link to="/" id={styles.centreLink}>★</Link>
          <Link to={nextPage.path.replace(/^\./, '')}>next</Link>
        </div>
      </div>
    </div>
  )
}

export default Signpost

import { backgroundImgPath } from '../../constants.js'

const PageWrapper = ({ className, backgroundImg, children }) => {
  let backgroundUrl = ''
  if (!backgroundImg) {
    backgroundUrl = `url(${backgroundImgPath}background-c1.png)`
  } else if (backgroundImg != "none") {
    backgroundUrl = `url(${backgroundImgPath}${backgroundImg})`
  }

  return (
    <div className={className} style={{ backgroundImage: backgroundUrl || "none" }}>
      {children}
    </div>
  )
}

export default PageWrapper

import PageWrapper from '../pagewrapper/PageWrapper.jsx'
import Nav from '../nav/Nav.jsx'

const NotFound = () => {
  return (
    <PageWrapper>
      <aside>
        <Nav />
        <h1>Page not found</h1>
      </aside>
      <main id="content">
      </main>
    </PageWrapper>
  )
}

export default NotFound

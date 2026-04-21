import Home from './page/Home'
import About from './page/About'
import Contact from './page/Contact'
import Product from './page/Product'
import PageNotFound from './page/PageNotFound'
import { Route ,Routes} from 'react-router-dom'

function App() {

  return (
    <div>
      <Routes>
        <Route  path='/'   element={<Home />}/>
        <Route  path='/contact'   element={<Contact />}/>
        <Route  path='/about'   element={<About />}/>
        <Route  path='/product'   element={<Product />}/>
        <Route  path='*'   element={<PageNotFound />}/>
      </Routes>
    </div>
  )
}

export default App

import Navbar from "./components/Navbar"
import Category from "./components/category"
import Salesimage from "./components/salesimage"
import Recommend from "./components/Recommend"
import Topics from "./components/topics"
import Popular from "./components/popular"
import Footer from "./components/footer"
function App(){
  return(
    <div>
      <Navbar></Navbar>
      <Category></Category>
      <Salesimage></Salesimage>
      <Recommend></Recommend>
      <Topics></Topics>
      <Popular></Popular>
      <Footer></Footer>
    </div>


  )
  
}
export default App
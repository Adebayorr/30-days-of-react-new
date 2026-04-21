import './App.css'
import css  from './assets/css.jpg'
import html from './assets/html.jpg'
import js from './assets/js.png'


function Form () {

  return (
      <form action="">
        <div className="input-wrapper">
          <input type="text" placeholder='Firstname' />
          <input type="text" placeholder='Lastname' />
          <input type="email" placeholder='E-mail' />
        </div>
    </form>
  )
}
const Button = ({clickEvent}) => (<button onClick={clickEvent} >Subscribe</button>)

const Main = (props) => (
  <main>
      <h1 className='title'>{props.formTitle}</h1>
      <h3 className="subtitle">{props.formSubtitle}</h3>
      <Form />
  </main>
)

const Footer = (props) => {
  return (
    <footer>
      <p>{props.copyright}</p>
    </footer>
  )
}

const AlertBox = () => (
  <div className='alert'>
      <p>This a warning</p>
  </div>
)
function App() {
  const copyright = 'Copyright: Adebayo (2026)'
  const formTitle = 'Subscribe'
  const formSubtitle = 'Sign up with your email address to receive news and update'
  const logSomething = () => {
    console.log('Something logged')
  }

  const alertSomething = () => {
    alert("I'm saying something")
  }

  function showDay () {
    const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
    const date = new Date()

     alert(`Todays is: ${days[date.getDay()]}`)
  }

  return (
    <>
      <Main  formTitle={formTitle} formSubtitle={formSubtitle}/>
      <Footer copyright={copyright}/>
      <AlertBox />
      <Button clickEvent={alertSomething} />
      <Button clickEvent={showDay}/>
    </>
  )
}

export default App

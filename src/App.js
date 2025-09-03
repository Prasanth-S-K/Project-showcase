import {Component} from 'react'
import {ThreeDots} from 'react-loader-spinner'
import Project from './components/Project'
import Header from './components/Header'
import './App.css'

const categoriesList = [
  {id: 'ALL', displayText: 'All'},
  {id: 'STATIC', displayText: 'Static'},
  {id: 'RESPONSIVE', displayText: 'Responsive'},
  {id: 'DYNAMIC', displayText: 'Dynamic'},
  {id: 'REACT', displayText: 'React'},
]

class App extends Component {
  state = {
    category: 'ALL',
    output: 'initial',
    projects: [],
  }

  componentDidMount() {
    this.fetchData()
  }

  fetchData = async () => {
    this.setState({output: 'loader'})

    const {category} = this.state
    const url = `https://apis.ccbp.in/ps/projects?category=${category}`

    const response = await fetch(url)

    if (response.ok) {
      const data = await response.json()
      const updatedData = data.projects.map(each => ({
        id: each.id,
        name: each.name,
        imageUrl: each.image_url,
      }))

      this.setState({
        projects: updatedData,
        output: 'success',
      })
    } else {
      this.setState({output: 'failure'})
    }
  }

  updateCategory = event => {
    this.setState({category: event.target.value}, this.fetchData)
  }

  successView = () => {
    const {projects} = this.state
    return (
      <ul className="projects-container">
        {projects.map(each => (
          <Project key={each.id} details={each} />
        ))}
      </ul>
    )
  }

  failureView = () => (
    <div className="failure">
      <img
        src="https://assets.ccbp.in/frontend/react-js/projects-showcase/failure-img.png"
        alt="failure view"
        className="failure-image"
      />
      <h1 className="failure-heading">Oops! Something Went Wrong</h1>
      <p className="failure-para">
        We cannot seem to find the page you are looking for.
      </p>
      <button className="retry-button" type="button" onClick={this.fetchData}>
        Retry
      </button>
    </div>
  )

  renderOutputContent = () => {
    const {output} = this.state

    switch (output) {
      case 'loader':
        return <div data-testid="loader">Loading...</div>
      case 'success':
        return this.successView()
      case 'failure':
        return this.failureView()
      default:
        return null
    }
  }

  render() {
    const {category} = this.state

    return (
      <div className="background-container">
        <Header />
        <select value={category} onChange={this.updateCategory}>
          {categoriesList.map(each => (
            <option key={each.id} value={each.id}>
              {each.displayText}
            </option>
          ))}
        </select>
        {this.renderOutputContent()}
      </div>
    )
  }
}

export default App

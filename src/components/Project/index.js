import './index.css'

const Project = props => {
  const {details} = props
  const {name, imageUrl} = details

  return (
    <li className="project-container">
      <img src={imageUrl} alt={name} className="project-image" />
      <p className="project-name">{name}</p>
    </li>
  )
}

export default Project

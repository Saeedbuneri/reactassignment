import '../styles/ServiceCard.css'

const ServiceCard = ({ service }) => {
  return (
    <div className="service-card">
      <div className="service-icon">
        {service.icon}
      </div>
      <h3 className="service-title">{service.title}</h3>
      <p className="service-description">{service.description}</p>
      <div className="service-price">
        <span className="price">${service.price}</span>
        <span className="duration">/{service.duration}</span>
      </div>
      <button className="service-button">Learn More</button>
    </div>
  )
}

export default ServiceCard
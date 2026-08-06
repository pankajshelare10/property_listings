import {FaHome, FaKey, FaHandshake, FaBuilding } from 'react-icons/fa'

function Services () {

    const services = [

        {icon: <FaHome size={40}/>, title:"Buy Property", desc:"Find your dream home from 1000+ verified listings."},
        {icon: <FaKey size={40}/>, title:"Rent Property", desc:"Best rental propeties at affordable prices."},
        {icon: <FaHandshake size={40}/>, title:"Sell Property", desc:"Sell your property at best market price."},
        {icon: <FaBuilding size={40}/>, title:"Property Manangement", desc:"Complete management for landlord and tenants."}
    ]

    return (

        <section className="services-section" id='services'>

            <h2>Our Services</h2>
            <p className="subtitle">We provide end-to-end real estate solutions.</p>
            <div className="services-grid">
                {services.map((s,i) => (

                    <div className="service-card" key={i}>
                        <div className="icon">{s.icon}</div>
                        <h3>{s.title}</h3>
                        <p>{s.desc}</p>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Services;
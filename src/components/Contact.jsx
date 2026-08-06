


function Contact () {

    
    return (

        <section id="contact" className="section">
            <h3>Contact Us</h3>
            <br/>

            <div className="contact-info">
                <input type="text" placeholder="Your Name" required /><br/>
                <input type="email" placeholder="Your Email" required/><br/>
                <textarea placeholder="Message"></textarea><br/>
                <button className="btn" type="submit"> Send Message</button>
            </div>
        </section>
    )
}

export default Contact;

function Contact() {
    return (
        <section id="form-section">
            <div className="form-section" id="contact">
                <h2 id="register-heading">Contact Form</h2>
                <form id="contactForm" action="https://formspree.io/f/mrbnyqde" method="POST">
                    <div className="container">
                        <label htmlFor="fname"><b>First Name</b></label>
                        <input type="text" placeholder="Enter First Name" name="fname" id="fname" required />
                        <p id="fnameError" className="field-error"></p>

                        <label htmlFor="lname"><b>Last Name</b></label>
                        <input type="text" placeholder="Enter Last Name" name="lname" id="lname" required />
                        <p id="lnameError" className="field-error"></p>

                        <label htmlFor="email"><b>Email</b></label>
                        <input type="email" placeholder="Enter Email" name="email" id="email" required />
                        <p id="emailError" className="field-error"></p>

                        <label htmlFor="message"><b>Meddelande/Message</b></label>
                        <textarea
                            id="message"
                            name="message"
                            placeholder="Skriv ditt meddelande här..."
                            rows="5"
                            required
                        ></textarea>
                        <p id="messageError" className="field-error"></p>

                        <button type="submit" className="registerbtn">Contact</button>
                    </div>
                </form>
            </div>
        </section>
    );
}

export default Contact;

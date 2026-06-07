function Contact() {
  return (
    <div>
      <h1>Contact Me</h1>

      <p>Email: agofman@my.centennialcollege.ca</p>
      <p>Phone: (647) 920-2959</p>

      <form>
        <input type="text" placeholder="First Name" />
        <br /><br />

        <input type="text" placeholder="Last Name" />
        <br /><br />

        <input type="text" placeholder="Phone Number" />
        <br /><br />

        <input type="email" placeholder="Email Address" />
        <br /><br />

        <textarea placeholder="Message"></textarea>
        <br /><br />

        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
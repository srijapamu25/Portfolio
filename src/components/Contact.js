import React from 'react';

const Contact = () => {
  const contactInfo = [
    {
      icon: "fas fa-map-marker-alt",
      title: "Location",
      info: "St Louis, MO"
    },
    {
      icon: "fas fa-phone",
      title: "Phone",
      info: "+1 636-406-2040"
    },
    {
      icon: "fas fa-envelope",
      title: "Email",
      info: "srisaiweb25@gmail.com"
    },
    {
      icon: "fab fa-linkedin",
      title: "LinkedIn",
      info: "Connect with me on LinkedIn"
    }
  ];

  return (
    <section id="contact" className="contact">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Ready to collaborate on data-driven healthcare solutions</p>
        <div className="contact-content">
          <div className="contact-info">
            {contactInfo.map((contact, index) => (
              <div key={index} className="contact-item" style={{animationDelay: `${index * 0.2}s`}}>
                <i className={contact.icon}></i>
                <div>
                  <h3>{contact.title}</h3>
                  <p>{contact.info}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
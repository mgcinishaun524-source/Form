import React, { useState } from 'react'
import styles from './contactform.module.css'

function ContactForm() {
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    phone: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Replace this with YOUR actual email address!
    const yourEmail = 'mgcinishaun524@gmail.com' 
    
    const form = e.target
    form.action = `https://formsubmit.co/${yourEmail}`
    form.method = 'POST'
    form.submit()
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Get In Touch</h2>
      
      <form className={styles.form} onSubmit={handleSubmit}>
        {/* FormSubmit configuration */}
        <input type="hidden" name="_subject" value="New Contact Form Submission" />
        <input type="hidden" name="_captcha" value="false" />
        
        <div className={styles.fieldGroup}>
          <label htmlFor="name" className={styles.label}>Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="surname" className={styles.label}>Surname</label>
          <input
            type="text"
            id="surname"
            name="surname"
            value={formData.surname}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="phone" className={styles.label}>Phone</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="email" className={styles.label}>Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className={styles.input}
            required
          />
        </div>

        <div className={styles.fieldGroup}>
          <label htmlFor="message" className={styles.label}>Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            className={styles.textarea}
            rows="5"
            required
          />
        </div>

        <button type="submit" className={styles.submitBtn}>Submit</button>
      </form>
    </div>
  )
}

export default ContactForm

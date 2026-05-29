import React, { useState } from 'react';
import styles from './contactform.module.css';

function ContactForm() {
  // 1. Manage form input data
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    phone: '',
    email: '',
    message: ''
  });

  // 2. Track the "Sending..." state
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const dataToSubmit = new FormData();
    dataToSubmit.append("access_key", "3530d940-046d-42c5-8396-b353a26c38ce");
    // Append your state data to the form
    Object.keys(formData).forEach(key => {
      dataToSubmit.append(key, formData[key]);
    });

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: dataToSubmit
      });

      const result = await response.json();

      if (response.ok) {
        alert("Success! Your message has been sent.");
        setFormData({ name: '', surname: '', phone: '', email: '', message: '' });
      } else {
        alert("Error: " + result.message);
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // 3. Build the UI using React.createElement (No JSX)
  return React.createElement('div', { className: styles.container }, [
    React.createElement('h2', { key: 'title', className: styles.title }, 'Get In Touch'),
    
    React.createElement('form', { key: 'contact-form', className: styles.form, onSubmit: handleSubmit }, [
      
      // Name Field
      React.createElement('div', { key: 'f-name', className: styles.fieldGroup }, [
        React.createElement('label', { key: 'l-name', htmlFor: 'name', className: styles.label }, 'Name'),
        React.createElement('input', {
          key: 'i-name',
          type: 'text',
          name: 'name',
          value: formData.name,
          onChange: handleChange,
          className: styles.input,
          required: true
        })
      ]),

      // Surname Field
      React.createElement('div', { key: 'f-surname', className: styles.fieldGroup }, [
        React.createElement('label', { key: 'l-surname', htmlFor: 'surname', className: styles.label }, 'Surname'),
        React.createElement('input', {
          key: 'i-surname',
          type: 'text',
          name: 'surname',
          value: formData.surname,
          onChange: handleChange,
          className: styles.input,
          required: true
        })
      ]),

      // Email Field
      React.createElement('div', { key: 'f-email', className: styles.fieldGroup }, [
        React.createElement('label', { key: 'l-email', htmlFor: 'email', className: styles.label }, 'Email'),
        React.createElement('input', {
          key: 'i-email',
          type: 'email',
          name: 'email',
          value: formData.email,
          onChange: handleChange,
          className: styles.input,
          required: true
        })
      ]),

      // Message Field
      React.createElement('div', { key: 'f-msg', className: styles.fieldGroup }, [
        React.createElement('label', { key: 'l-msg', htmlFor: 'message', className: styles.label }, 'Message'),
        React.createElement('textarea', {
          key: 'i-msg',
          name: 'message',
          value: formData.message,
          onChange: handleChange,
          className: styles.textarea,
          rows: '5',
          required: true
        })
      ]),

      // Submit Button
      React.createElement('button', {
        key: 'submit-btn',
        type: 'submit',
        className: styles.submitBtn,
        disabled: isSubmitting,
        style: { opacity: isSubmitting ? 0.7 : 1 }
      }, isSubmitting ? 'Sending...' : 'Submit')
    ])
  ]);
}

export default ContactForm;
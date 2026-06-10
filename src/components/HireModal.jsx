import React, { useState } from 'react';

const HireModal = ({ isOpen, onClose }) => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    project: '',
    type: 'Branding'
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formState.name && formState.email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setFormState({ name: '', email: '', project: '', type: 'Branding' });
        onClose();
      }, 3000);
    }
  };

  return (
    <div 
      id="hire-modal"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div 
        className="w-full max-w-lg bg-surface border-2 border-primary p-8 relative flex flex-col gap-6"
        style={{ borderRadius: '0px' }} // Sharp brutalist corners
      >
        {/* Close Button */}
        <button 
          id="close-modal-btn"
          onClick={onClose}
          className="absolute top-4 right-4 text-primary hover:text-white transition-colors p-1"
          aria-label="Close Modal"
        >
          <span className="material-symbols-outlined text-3xl font-bold">close</span>
        </button>

        {submitted ? (
          <div className="text-center py-12 flex flex-col items-center gap-4">
            <span className="material-symbols-outlined text-primary text-6xl animate-bounce">
              check_circle
            </span>
            <h3 className="font-headline-lg text-white">Message Received!</h3>
            <p className="text-on-surface-variant font-subheading">
              Thanks for reaching out, {formState.name}! I'll be in touch soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-6">
            <div>
              <h3 className="font-headline-lg text-white mb-2">LET'S WORK!</h3>
              <p className="text-on-surface-variant text-sm font-subheading">
                Tell me about your project and let's craft something amazing together.
              </p>
            </div>

            {/* Input Name */}
            <div className="flex flex-col gap-1">
              <label htmlFor="modal-name" className="text-label-sm text-primary uppercase font-bold">
                Your Name
              </label>
              <input 
                id="modal-name"
                type="text" 
                required
                value={formState.name}
                onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                className="bg-transparent border-b border-outline-variant text-white py-2 font-subheading focus:outline-none focus:border-primary transition-colors placeholder:text-neutral-600"
                placeholder="Niket Dutta"
              />
            </div>

            {/* Input Email */}
            <div className="flex flex-col gap-1">
              <label htmlFor="modal-email" className="text-label-sm text-primary uppercase font-bold">
                Your Email
              </label>
              <input 
                id="modal-email"
                type="email" 
                required
                value={formState.email}
                onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                className="bg-transparent border-b border-outline-variant text-white py-2 font-subheading focus:outline-none focus:border-primary transition-colors placeholder:text-neutral-600"
                placeholder="you@example.com"
              />
            </div>

            {/* Project Type Select */}
            <div className="flex flex-col gap-1">
              <label htmlFor="modal-type" className="text-label-sm text-primary uppercase font-bold">
                Project Type
              </label>
              <select 
                id="modal-type"
                value={formState.type}
                onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                className="bg-surface-container border border-outline-variant text-white py-2 px-3 font-subheading focus:outline-none focus:border-primary transition-colors cursor-pointer"
              >
                <option value="Branding">Branding / Identity</option>
                <option value="Visual Strategist">Visual Strategy</option>
                <option value="Graphic Design">Graphic Design</option>
                <option value="Illustration">Illustration / Doodles</option>
              </select>
            </div>

            {/* Input Project Details */}
            <div className="flex flex-col gap-1">
              <label htmlFor="modal-project" className="text-label-sm text-primary uppercase font-bold">
                Project Description
              </label>
              <textarea 
                id="modal-project"
                value={formState.project}
                onChange={(e) => setFormState({ ...formState, project: e.target.value })}
                rows="3"
                className="bg-transparent border-b border-outline-variant text-white py-2 font-subheading focus:outline-none focus:border-primary transition-colors placeholder:text-neutral-600 resize-none"
                placeholder="What is your vision?"
              />
            </div>

            {/* Submit Button */}
            <button 
              id="submit-hire-form"
              type="submit"
              className="bg-primary text-on-primary font-bold py-3 uppercase tracking-wider font-label-sm active:scale-95 transition-transform hover:bg-primary-container duration-300"
              style={{ borderRadius: '0px' }}
            >
              Send Vision
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default HireModal;

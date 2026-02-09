import { useState } from "react";
import { RevealONScroll } from "../RevealOnScroll"

export const Contact = () => {

    // REPLACE THIS with your actual API Gateway URL from Step 4.4
    const API_URL = 'https://b271qi3gt7.execute-api.us-east-1.amazonaws.com/prod/contact';

    const [formData, setFormData] = useState({
        from_name: "",
        user_email: "",
        message: "",
    })

    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.from_name,
                    email: formData.user_email,
                    message: formData.message
                })
            });

            const data = await response.json();

            if (response.ok) {
                alert("Message Sent!");
                setFormData({from_name: "", user_email: "", message: ""});
            } else {
                alert("Oops! Something went wrong. Please try again.");
            }
        } catch (error) {
            console.error('Error:', error);
            alert("Oops! Something went wrong. Please try again.");
        } finally {
            setIsSubmitting(false);
        }
    };

     return (
        <section id="contact" className="min-h-screen flex items-center justify-center py-20">
            <RevealONScroll>
                <div className="px-4 w-150">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        Get in Touch
                    </h2>
                    <form className="space-y-6" onSubmit={handleSubmit}>
                        <div className="relative">
                             <input type="text" id="name" name="from_name" required
                             value={formData.from_name}
                             className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5" placeholder="Name..."
                             onChange={(e) => setFormData({...formData, from_name: e.target.value})} />
                        </div>
                        <div className="relative">
                             <input type="email" id="email" name="user_email" required 
                             value={formData.user_email}
                             className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5" 
                             placeholder="sample@gmail.com..."
                             onChange={(e) => setFormData({...formData, user_email: e.target.value})} />
                        </div>
                        <div className="relative">
                             <textarea id="message" name="message" required 
                             value={formData.message}
                             rows={5} className="w-full bg-white/5 border border-white/10 rounded px-4 py-3 text-white transition focus:outline-none focus:border-blue-500 focus:bg-blue-500/5" 
                             placeholder="Your Message..."
                             onChange={(e) => setFormData({...formData, message: e.target.value})} />
                        </div>
                        <button 
                            type="submit" 
                            disabled={isSubmitting}
                            className="w-full bg-blue-500 text-white py-3 px-6 rounded font-medium transition relative overflow-hidden hover:-translate-y-0.5 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)] disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? 'Sending...' : 'Send Message'}
                        </button>
                    </form>
                </div>
            </RevealONScroll>
        </section>
    )
}
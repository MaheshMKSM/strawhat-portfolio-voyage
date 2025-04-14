
import { useEffect, useState } from "react";
import { Map, MapPin, Mail, Phone, SendHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import TransponderSnail from "@/components/TransponderSnail";
import AnimatedShip from "@/components/AnimatedShip";

const Contact = () => {
  const [isLoaded, setIsLoaded] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [formStatus, setFormStatus] = useState<null | "success" | "error">(null);

  useEffect(() => {
    // Simulate loading to trigger animations
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setFormStatus("success");
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
      // Reset status after some time
      setTimeout(() => setFormStatus(null), 5000);
    }, 1000);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-16 bg-ocean/10">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-onepiece mb-6 text-strawhat">
              CONTACT ME
            </h1>
            <p className="text-lg text-navy mb-8 max-w-2xl mx-auto">
              Send me a message via Transponder Snail or the contact form below. I'll get back to you
              faster than Luffy can say "Gomu Gomu no"!
            </p>
          </div>
        </div>
      </section>

      {/* Contact Form and Info */}
      <section className="py-16 bg-sand">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`}>
              <div className="p-8 border-4 border-log rounded-lg bg-white h-full">
                <h2 className="text-2xl font-onepiece mb-6 text-navy border-b-2 border-log pb-2">
                  CREW QUARTERS
                </h2>
                
                <div className="space-y-6 mb-8">
                  <div className="flex items-start">
                    <MapPin className="h-6 w-6 text-strawhat mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold text-navy mb-1">Location</h3>
                      <p className="text-navy">East Blue, New York, NY 10001</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Mail className="h-6 w-6 text-strawhat mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold text-navy mb-1">Email</h3>
                      <a href="mailto:captain@strawhats.dev" className="text-navy hover:text-strawhat transition-colors">
                        captain@strawhats.dev
                      </a>
                    </div>
                  </div>
                  
                  <div className="flex items-start">
                    <Phone className="h-6 w-6 text-strawhat mr-4 mt-1" />
                    <div>
                      <h3 className="font-semibold text-navy mb-1">Transponder Snail</h3>
                      <p className="text-navy">(123) 456-7890</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex justify-center mt-12">
                  <TransponderSnail />
                </div>
              </div>
            </div>
            
            {/* Contact Form */}
            <div className={`${isLoaded ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: "200ms" }}>
              <div className="p-8 border-4 border-log rounded-lg bg-white">
                <h2 className="text-2xl font-onepiece mb-6 text-navy border-b-2 border-log pb-2">
                  SEND A MESSAGE
                </h2>
                
                {formStatus === "success" ? (
                  <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded relative mb-6">
                    <strong className="font-bold">Success!</strong>
                    <p>Your message has been sent successfully. I'll get back to you soon!</p>
                  </div>
                ) : formStatus === "error" ? (
                  <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-6">
                    <strong className="font-bold">Error!</strong>
                    <p>There was an issue sending your message. Please try again later.</p>
                  </div>
                ) : null}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-navy mb-1">
                      Your Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Monkey D. Luffy"
                      required
                      className="border-log focus-visible:ring-strawhat"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-navy mb-1">
                      Email Address
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="captain@strawhats.com"
                      required
                      className="border-log focus-visible:ring-strawhat"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-navy mb-1">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="Let's set sail on a new project"
                      required
                      className="border-log focus-visible:ring-strawhat"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-navy mb-1">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or inquiry..."
                      rows={5}
                      required
                      className="border-log focus-visible:ring-strawhat"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    size="lg" 
                    className="w-full bg-strawhat hover:bg-strawhat/90 text-white"
                  >
                    Send Message
                    <SendHorizontal className="ml-2 h-5 w-5" />
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      {/* Map Section */}
      <section className="py-16 relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-onepiece mb-6 text-strawhat text-center">
              TREASURE MAP
            </h2>
            <p className="text-center text-navy mb-8">
              Find me on the Grand Line... or just visit my office in New York.
            </p>
            
            <div className={`relative rounded-lg overflow-hidden border-4 border-log h-80 ${isLoaded ? 'animate-fade-in' : 'opacity-0'}`} style={{ animationDelay: "300ms" }}>
              <div className="absolute inset-0 bg-ocean/20 z-10 flex items-center justify-center">
                <div className="text-center bg-white/90 p-5 rounded-lg shadow-lg">
                  <Map className="h-10 w-10 text-strawhat mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-navy mb-1">Our Location</h3>
                  <p className="text-navy">East Blue, New York, NY 10001</p>
                </div>
              </div>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830894612!2d-74.11976383964463!3d40.69766374865766!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2sca!4v1650000000000!5m2!1sen!2sca" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="z-0"
              ></iframe>
            </div>
          </div>
        </div>
      </section>
      
      {/* Animated Ship */}
      <AnimatedShip speed={1.4} />
    </div>
  );
};

export default Contact;

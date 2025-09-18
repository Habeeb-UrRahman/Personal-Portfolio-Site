import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Send, Mail, Download, Eye } from 'lucide-react';
export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const {
    toast
  } = useToast();
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    const payload = new FormData();
    payload.append('name', formData.name);
    payload.append('email', formData.email);
    payload.append('message', formData.message);
    payload.append('_captcha', 'false');
    payload.append('_subject', `New message from ${formData.name}`);
    try {
      const res = await fetch('https://formsubmit.co/ajax/habeeburrahman2004@gmail.com', {
        method: 'POST',
        body: payload
      });
      const json = await res.json();
      if (json.success === 'true') {
        setSubmitted(true);
        toast({
          title: 'Message received!',
          description: 'Thank you - I will get back to you soon.'
        });
      } else {
        throw new Error('FormSubmit error');
      }
    } catch {
      toast({
        title: 'Oops!',
        description: 'Something went wrong. Please try again later.',
        variant: 'destructive'
      });
    } finally {
      setIsSubmitting(false);
      setFormData({
        name: '',
        email: '',
        message: ''
      });
    }
  };
  return <section id="contact" className="py-20 lg:py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.1)_0%,transparent_50%)]"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16 reveal-up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-foreground to-muted-foreground bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Feel free to reach out for collaborations, opportunities, or just a chat.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* ─── Send Message Form ───────────────────────────────────────────── */}
            <div className="reveal-left">
              <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 border border-border/50 shadow-2xl hover:shadow-3xl transition-all duration-500">
                <h3 className="text-2xl font-bold text-foreground mb-6 flex items-center">
                  <Send className="mr-3 text-primary w-6 h-6" />
                  Send Message
                </h3>

                {submitted ? <div className="text-center py-12">
                    <p className="text-lg font-medium text-foreground">
                      Thank you for your message!
                    </p>
                    <p className="text-muted-foreground mt-2">
                      I will get back to you soon.
                    </p>
                  </div> : <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-2">
                      <label htmlFor="name" className="block text-sm font-medium text-foreground">
                        Name *
                      </label>
                      <Input type="text" id="name" name="name" value={formData.name} onChange={handleChange} required placeholder="Your full name" className="w-full transition-all duration-300 focus:scale-[1.02] focus:shadow-lg" />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="email" className="block text-sm font-medium text-foreground">
                        Email *
                      </label>
                      <Input type="email" id="email" name="email" value={formData.email} onChange={handleChange} required placeholder="your.email@example.com" className="w-full transition-all duration-300 focus:scale-[1.02] focus:shadow-lg" />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="block text-sm font-medium text-foreground">
                        Message *
                      </label>
                      <Textarea id="message" name="message" rows={5} value={formData.message} onChange={handleChange} required placeholder="Tell me about your project or just say hello..." className="w-full resize-none transition-all duration-300 focus:scale-[1.02] focus:shadow-lg" />
                    </div>

                    <div className="pt-2">
                      <Button type="submit" disabled={isSubmitting} className="w-full py-3 text-base font-medium transition-all duration-300 hover:scale-105 hover:shadow-xl disabled:scale-100 disabled:hover:shadow-none">
                        {isSubmitting ? <span className="flex items-center justify-center">
                            <span className="animate-spin mr-2">⏳</span>
                            Sending...
                          </span> : <span className="flex items-center justify-center">
                            <Send className="mr-2 w-5 h-5" />
                            Send Message
                          </span>}
                      </Button>
                    </div>
                  </form>}
              </div>
            </div>

            {/* ─── Contact Info and Resources ─────────────────────────────────── */}
            <div className="reveal-right space-y-6">
              {/* Contact Information */}
              <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 border border-border/50 shadow-2xl hover:shadow-3xl transition-all duration-500">
                <h3 className="text-xl font-bold text-foreground mb-4 flex items-center">
                  <Mail className="mr-3 text-primary w-5 h-5" />
                  Contact Information
                </h3>
                
                <div className="space-y-4">
                  {/* My Email */}
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Mail className="text-primary w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground text-sm">My Email</p>
                      <a href="mailto:rahman.habeeb@outlook.com" className="text-primary hover:text-primary/80 transition-colors duration-300 hover:underline text-sm break-all">
                        rahman.habeeb@outlook.com
                      </a>
                    </div>
                  </div>

                  {/* Collaboration Email */}
                  <div className="flex items-start space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500/20 to-blue-400/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Mail className="text-blue-500 w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground text-sm">Business Email</p>
                      <a href="mailto:rahman@brewnet.one" className="text-blue-500 hover:text-blue-400 transition-colors duration-300 hover:underline text-sm break-all">
                        rahman@brewnet.one
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp */}
                  <div className="flex items-start space-x-3">
                    <a href="https://wa.link/fbvtkm" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-gradient-to-br from-green-500/20 to-green-400/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 hover:scale-105 transition-all duration-300 hover:shadow-lg">
                      <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.785" />
                      </svg>
                    </a>
                    <div className="flex-1">
                      <p className="font-medium text-foreground text-sm">WhatsApp</p>
                      <p className="text-muted-foreground text-xs mt-1">Click the icon to chat</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Resume Section */}
              <div className="bg-gradient-to-br from-primary/10 via-primary/5 to-secondary/10 rounded-2xl p-6 border border-border/50 backdrop-blur-sm hover:shadow-2xl transition-all duration-500">
                <h3 className="text-lg font-bold text-foreground mb-3 flex items-center">
                  📄 Resume
                </h3>
                <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
                  Download or view my latest resume to learn more about my skills and experience.
                </p>
                <div className="flex gap-3">
                  <Button asChild size="sm" className="rounded-full group hover:scale-105 transition-all duration-300 flex-1">
                    <a href="https://drive.google.com/uc?export=download&id=1TKwTkT_PYETEomhfqQB92pjP6LBh01f6" download>
                      <Download className="mr-2 w-4 h-4 group-hover:animate-bounce" />
                      Download
                    </a>
                  </Button>
                  <Button asChild variant="secondary" size="sm" className="rounded-full group hover:scale-105 transition-all duration-300 flex-1">
                    <a href="https://drive.google.com/file/d/1TKwTkT_PYETEomhfqQB92pjP6LBh01f6/view" target="_blank" rel="noopener noreferrer">
                      <Eye className="mr-2 w-4 h-4 group-hover:animate-pulse" />
                      View
                    </a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
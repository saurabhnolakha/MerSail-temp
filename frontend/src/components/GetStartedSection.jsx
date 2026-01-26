import React, { useState } from 'react';
import { Send, Mail, Building2, User, MessageSquare } from 'lucide-react';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';

const GetStartedSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your interest. We'll get back to you soon.",
      });
      setFormData({
        name: '',
        email: '',
        company: '',
        message: ''
      });
      setIsSubmitting(false);
    }, 1000);
  };

  return (
    <section
      id="get-started"
      className="py-24 px-6 lg:px-12"
      style={{ background: '#041635' }}
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h2
                className="text-4xl lg:text-5xl font-bold"
                style={{ color: '#F5F5F5', letterSpacing: '-0.02em' }}
              >
                Get Started
              </h2>
              <p
                className="text-xl"
                style={{ color: 'rgba(245, 245, 245, 0.85)' }}
              >
                Transform your international trade operations with MerSail AI.
              </p>
            </div>

            <div className="space-y-6 pt-8">
              <div className="flex items-start gap-4">
                <div className="bg-[#CF3918] p-3 flex-shrink-0">
                  <Building2 className="w-6 h-6" style={{ color: '#F5F5F5' }} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2" style={{ color: '#F5F5F5' }}>
                    Enterprise Ready
                  </h4>
                  <p style={{ color: 'rgba(245, 245, 245, 0.85)' }}>
                    Built for global enterprises managing complex supply chains
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#CF3918] p-3 flex-shrink-0">
                  <MessageSquare className="w-6 h-6" style={{ color: '#F5F5F5' }} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2" style={{ color: '#F5F5F5' }}>
                    Expert Support
                  </h4>
                  <p style={{ color: 'rgba(245, 245, 245, 0.85)' }}>
                    Dedicated team to ensure seamless integration and success
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-[#CF3918] p-3 flex-shrink-0">
                  <Mail className="w-6 h-6" style={{ color: '#F5F5F5' }} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold mb-2" style={{ color: '#F5F5F5' }}>
                    Quick Response
                  </h4>
                  <p style={{ color: 'rgba(245, 245, 245, 0.85)' }}>
                    Our team will respond to your inquiry within 24 hours
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content - Contact Form */}
          <div
            className="p-8 lg:p-10"
            style={{
              background: '#0a2547',
              border: '1px solid rgba(207, 57, 24, 0.2)'
            }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-medium mb-2"
                  style={{ color: '#F5F5F5' }}
                >
                  Full Name *
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#CF3918' }} />
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="pl-12 bg-[#041635] border-[rgba(207,57,24,0.3)] text-[#F5F5F5] focus:border-[#CF3918] h-12"
                    style={{ borderRadius: '0px' }}
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium mb-2"
                  style={{ color: '#F5F5F5' }}
                >
                  Email Address *
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#CF3918' }} />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="pl-12 bg-[#041635] border-[rgba(207,57,24,0.3)] text-[#F5F5F5] focus:border-[#CF3918] h-12"
                    style={{ borderRadius: '0px' }}
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="block text-sm font-medium mb-2"
                  style={{ color: '#F5F5F5' }}
                >
                  Company Name *
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5" style={{ color: '#CF3918' }} />
                  <Input
                    id="company"
                    name="company"
                    type="text"
                    required
                    value={formData.company}
                    onChange={handleChange}
                    className="pl-12 bg-[#041635] border-[rgba(207,57,24,0.3)] text-[#F5F5F5] focus:border-[#CF3918] h-12"
                    style={{ borderRadius: '0px' }}
                    placeholder="Your Company"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-medium mb-2"
                  style={{ color: '#F5F5F5' }}
                >
                  Message *
                </label>
                <Textarea
                  id="message"
                  name="message"
                  required
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  className="bg-[#041635] border-[rgba(207,57,24,0.3)] text-[#F5F5F5] focus:border-[#CF3918] resize-none"
                  style={{ borderRadius: '0px' }}
                  placeholder="Tell us about your needs..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#CF3918] text-[#F5F5F5] px-8 py-4 text-lg font-medium hover:bg-[#e04520] transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed hover:shadow-lg"
                style={{ borderRadius: '0px' }}
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default GetStartedSection;
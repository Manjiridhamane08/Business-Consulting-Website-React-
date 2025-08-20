import { useState } from "react";
import { ArrowRight, Check, Star, Users, Target, Award, Phone, Mail, MapPin, X, Calendar, Download, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import Layout from "@/components/Layout";

const services = [
  {
    icon: <Target className="h-8 w-8 text-brand-600" />,
    title: "Strategic Consulting",
    description: "Drive growth with data-driven strategies tailored to your business goals.",
    features: ["Market Analysis", "Growth Planning", "ROI Optimization"]
  },
  {
    icon: <Users className="h-8 w-8 text-brand-600" />,
    title: "Team Development",
    description: "Build high-performing teams that deliver exceptional results.",
    features: ["Leadership Training", "Team Building", "Performance Coaching"]
  },
  {
    icon: <Award className="h-8 w-8 text-brand-600" />,
    title: "Digital Transformation",
    description: "Modernize your operations with cutting-edge technology solutions.",
    features: ["Process Automation", "Digital Strategy", "Technology Integration"]
  }
];

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart",
    content: "Working with this team transformed our business. Revenue increased by 150% in just 6 months.",
    rating: 5,
    avatar: "SJ"
  },
  {
    name: "Michael Chen",
    role: "Founder, InnovateCorp",
    content: "Their strategic insights and hands-on approach made all the difference. Highly recommended!",
    rating: 5,
    avatar: "MC"
  },
  {
    name: "Emily Davis",
    role: "COO, GrowthCo",
    content: "Professional, knowledgeable, and results-driven. They exceeded our expectations.",
    rating: 5,
    avatar: "ED"
  }
];

const stats = [
  { number: "500+", label: "Clients Served" },
  { number: "95%", label: "Success Rate" },
  { number: "10+", label: "Years Experience" },
  { number: "50+", label: "Team Members" }
];

const caseStudies = [
  {
    title: "TechStart: 150% Revenue Growth",
    industry: "Technology",
    challenge: "Struggling to scale operations and increase market share",
    solution: "Implemented strategic growth framework and optimized sales processes",
    result: "150% revenue increase in 6 months, expanded to 3 new markets"
  },
  {
    title: "RetailCorp: Digital Transformation",
    industry: "Retail",
    challenge: "Legacy systems hampering customer experience and efficiency",
    solution: "Complete digital overhaul with modern POS and inventory systems",
    result: "40% increase in customer satisfaction, 25% reduction in operational costs"
  },
  {
    title: "ManufacturePro: Operational Excellence",
    industry: "Manufacturing",
    challenge: "High production costs and quality control issues",
    solution: "Lean manufacturing implementation and quality management systems",
    result: "30% cost reduction, 99.5% quality score achievement"
  }
];

export default function Index() {
  const [email, setEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<"idle" | "subscribing" | "success">("idle");
  const [showJourneyModal, setShowJourneyModal] = useState(false);
  const [showLearnMoreModal, setShowLearnMoreModal] = useState(false);
  const [showCaseStudiesModal, setShowCaseStudiesModal] = useState(false);
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterStatus("subscribing");
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setNewsletterStatus("success");
    setEmail("");
    
    setTimeout(() => {
      setNewsletterStatus("idle");
    }, 3000);
  };

  const handleStartJourney = () => {
    setShowJourneyModal(true);
  };

  const handleLearnMore = () => {
    setShowLearnMoreModal(true);
  };

  const handleGetStarted = () => {
    // Navigate to get started onboarding flow
    window.location.href = "/get-started";
  };

  const handleScheduleConsultation = () => {
    setShowScheduleModal(true);
  };

  const handleViewCaseStudies = () => {
    setShowCaseStudiesModal(true);
  };

  const handleScheduleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Consultation scheduled for ${selectedDate} at ${selectedTime}. We'll send you a confirmation email shortly!`);
    setShowScheduleModal(false);
    setSelectedDate("");
    setSelectedTime("");
  };

  const handleDownloadBrochure = () => {
    // Simulate brochure download
    alert("Brochure download started! Check your downloads folder.");
  };

  return (
    <Layout>
      <div className="min-h-screen bg-white">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-brand-50 to-accent-50 py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <Badge className="mb-4 bg-brand-100 text-brand-800">Trusted by 500+ Companies</Badge>
                <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
                  Transform Your Business with 
                  <span className="text-brand-600"> Expert Consulting</span>
                </h1>
                <p className="text-xl text-gray-600 mb-8">
                  We help businesses achieve breakthrough growth through strategic consulting, 
                  team development, and digital transformation.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button 
                    size="lg" 
                    className="bg-brand-600 hover:bg-brand-700 text-white"
                    onClick={handleStartJourney}
                  >
                    Start Your Journey
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                  <Button 
                    size="lg" 
                    variant="outline" 
                    className="border-brand-600 text-brand-600 hover:bg-brand-50"
                    onClick={handleLearnMore}
                  >
                    <Play className="mr-2 h-5 w-5" />
                    Learn More
                  </Button>
                </div>
              </div>
              <div className="relative">
                {/* Hero Image */}
                <div className="relative overflow-hidden rounded-2xl shadow-2xl">
                  <img
                    src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg"
                    alt="Professional business team collaboration in modern office"
                    className="w-full h-96 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

                  {/* Overlay Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                    <div className="space-y-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-green-500/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <Check className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">150% Revenue Growth</h3>
                          <p className="text-green-100">Average client improvement</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-brand-500/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <Users className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">500+ Clients</h3>
                          <p className="text-brand-100">Successfully transformed</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-accent-500/90 rounded-full flex items-center justify-center backdrop-blur-sm">
                          <Award className="h-6 w-6 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-white">Industry Leader</h3>
                          <p className="text-accent-100">Award-winning solutions</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-white mb-2">{stat.number}</div>
                  <div className="text-gray-300">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                Our Services
              </h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Comprehensive solutions designed to accelerate your business growth and success.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <Card key={index} className="hover:shadow-lg transition-shadow duration-300 border-brand-100">
                  <CardContent className="p-8">
                    <div className="mb-6">{service.icon}</div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                          <Check className="h-4 w-4 text-green-500 mr-2" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                    <Button 
                      className="w-full bg-brand-600 hover:bg-brand-700"
                      onClick={handleGetStarted}
                    >
                      Get Started
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
                What Our Clients Say
              </h2>
              <p className="text-xl text-gray-600">
                Real results from real businesses we've helped transform.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-white">
                  <CardContent className="p-8">
                    <div className="flex mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray-600 mb-6 italic">"{testimonial.content}"</p>
                    <div className="flex items-center">
                      <div className="w-12 h-12 bg-brand-600 rounded-full flex items-center justify-center text-white font-semibold mr-4">
                        {testimonial.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                        <p className="text-gray-600 text-sm">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-brand-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-brand-100 mb-8 max-w-2xl mx-auto">
              Join hundreds of successful companies that have accelerated their growth with our expert guidance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-white text-brand-600 hover:bg-gray-100"
                onClick={handleScheduleConsultation}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Schedule Consultation
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white hover:text-brand-600"
                onClick={handleViewCaseStudies}
              >
                View Case Studies
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter Section */}
        <section className="py-16 bg-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">
                Stay Updated with Business Insights
              </h2>
              <p className="text-gray-600 mb-8">
                Get weekly tips, strategies, and industry insights delivered to your inbox.
              </p>
              {newsletterStatus === "success" ? (
                <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                  <Check className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-green-800 font-medium">Successfully subscribed!</p>
                  <p className="text-green-600 text-sm">You'll receive our next newsletter soon.</p>
                </div>
              ) : (
                <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4">
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                    required
                  />
                  <Button 
                    type="submit" 
                    className="bg-brand-600 hover:bg-brand-700"
                    disabled={newsletterStatus === "subscribing"}
                  >
                    {newsletterStatus === "subscribing" ? "Subscribing..." : "Subscribe"}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Start Journey Modal */}
        <Dialog open={showJourneyModal} onOpenChange={setShowJourneyModal}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-brand-600">Start Your Transformation Journey</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <p className="text-gray-600">
                Ready to transform your business? Let's begin with a free consultation to understand your goals and challenges.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>30-minute free consultation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>Custom strategy recommendations</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="h-5 w-5 text-green-500" />
                  <span>No obligation or commitments</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Button 
                  className="flex-1 bg-brand-600 hover:bg-brand-700"
                  onClick={() => {
                    setShowJourneyModal(false);
                    window.location.href = "/contact";
                  }}
                >
                  Book Free Consultation
                </Button>
                <Button 
                  variant="outline" 
                  onClick={() => setShowJourneyModal(false)}
                >
                  Maybe Later
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Learn More Modal */}
        <Dialog open={showLearnMoreModal} onOpenChange={setShowLearnMoreModal}>
          <DialogContent className="sm:max-w-[600px]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-brand-600">Learn More About BusinessPro</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              <div className="aspect-video bg-gradient-to-r from-brand-100 to-accent-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <Play className="h-16 w-16 text-brand-600 mx-auto mb-4" />
                  <p className="text-brand-800 font-medium">Watch Our 3-Minute Overview Video</p>
                  <p className="text-sm text-gray-600">Learn how we've helped 500+ businesses transform</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-brand-600">500+</div>
                  <div className="text-sm text-gray-600">Clients Transformed</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-accent-600">150%</div>
                  <div className="text-sm text-gray-600">Average Growth</div>
                </div>
              </div>
              <div className="flex gap-3">
                <Button 
                  className="flex-1 bg-brand-600 hover:bg-brand-700"
                  onClick={handleDownloadBrochure}
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download Brochure
                </Button>
                <Button 
                  variant="outline"
                  onClick={() => window.location.href = "/about"}
                >
                  Learn More
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Case Studies Modal */}
        <Dialog open={showCaseStudiesModal} onOpenChange={setShowCaseStudiesModal}>
          <DialogContent className="sm:max-w-[700px] max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-brand-600">Success Stories</DialogTitle>
            </DialogHeader>
            <div className="space-y-6">
              {caseStudies.map((study, index) => (
                <Card key={index} className="border-brand-100">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-bold text-gray-900">{study.title}</h3>
                      <Badge className="bg-brand-100 text-brand-800">{study.industry}</Badge>
                    </div>
                    <div className="space-y-3 text-sm">
                      <div>
                        <strong className="text-red-600">Challenge:</strong>
                        <p className="text-gray-600">{study.challenge}</p>
                      </div>
                      <div>
                        <strong className="text-blue-600">Solution:</strong>
                        <p className="text-gray-600">{study.solution}</p>
                      </div>
                      <div>
                        <strong className="text-green-600">Result:</strong>
                        <p className="text-gray-600">{study.result}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
              <div className="text-center">
                <Button 
                  className="bg-brand-600 hover:bg-brand-700"
                  onClick={() => {
                    setShowCaseStudiesModal(false);
                    window.location.href = "/contact";
                  }}
                >
                  Start Your Success Story
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>

        {/* Schedule Consultation Modal */}
        <Dialog open={showScheduleModal} onOpenChange={setShowScheduleModal}>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="text-2xl font-bold text-brand-600">Schedule Free Consultation</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleScheduleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Date
                </label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Preferred Time
                </label>
                <select
                  value={selectedTime}
                  onChange={(e) => setSelectedTime(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                  required
                >
                  <option value="">Select a time</option>
                  <option value="09:00">9:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="14:00">2:00 PM</option>
                  <option value="15:00">3:00 PM</option>
                  <option value="16:00">4:00 PM</option>
                </select>
              </div>
              <div className="bg-brand-50 p-4 rounded-lg">
                <h4 className="font-medium text-brand-800 mb-2">What to Expect:</h4>
                <ul className="text-sm text-brand-700 space-y-1">
                  <li>• 30-minute strategy discussion</li>
                  <li>• Custom recommendations for your business</li>
                  <li>• No sales pressure, just valuable insights</li>
                </ul>
              </div>
              <div className="flex gap-3">
                <Button 
                  type="submit"
                  className="flex-1 bg-brand-600 hover:bg-brand-700"
                >
                  <Calendar className="mr-2 h-4 w-4" />
                  Schedule Meeting
                </Button>
                <Button 
                  type="button"
                  variant="outline"
                  onClick={() => setShowScheduleModal(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>
    </Layout>
  );
}

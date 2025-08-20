import { Check, ArrowRight, Target, Users, Award, TrendingUp, Shield, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const services = [
  {
    icon: <Target className="h-12 w-12 text-blue-600" />,
    title: "Strategic Consulting",
    description: "Transform your business with data-driven strategies and actionable insights.",
    price: "Starting at $5,000",
    duration: "3-6 months",
    features: [
      "Comprehensive business analysis",
      "Market research and competitive intelligence",
      "Growth strategy development",
      "ROI optimization recommendations",
      "Implementation roadmap",
      "Ongoing support and monitoring"
    ],
    popular: true
  },
  {
    icon: <Users className="h-12 w-12 text-green-600" />,
    title: "Team Development",
    description: "Build high-performing teams that drive exceptional results and innovation.",
    price: "Starting at $3,000",
    duration: "2-4 months",
    features: [
      "Leadership training programs",
      "Team building workshops",
      "Performance coaching",
      "Communication skills development",
      "Conflict resolution training",
      "Custom development plans"
    ],
    popular: false
  },
  {
    icon: <Award className="h-12 w-12 text-purple-600" />,
    title: "Digital Transformation",
    description: "Modernize your operations with cutting-edge technology and processes.",
    price: "Starting at $10,000",
    duration: "6-12 months",
    features: [
      "Technology assessment and planning",
      "Process automation implementation",
      "Digital strategy development",
      "System integration",
      "Change management support",
      "Training and adoption programs"
    ],
    popular: false
  },
  {
    icon: <TrendingUp className="h-12 w-12 text-orange-600" />,
    title: "Growth Acceleration",
    description: "Scale your business rapidly with proven growth frameworks and tactics.",
    price: "Starting at $7,500",
    duration: "4-8 months",
    features: [
      "Revenue optimization strategies",
      "Sales process improvement",
      "Marketing automation setup",
      "Customer acquisition programs",
      "Retention strategy development",
      "Performance tracking systems"
    ],
    popular: false
  },
  {
    icon: <Shield className="h-12 w-12 text-red-600" />,
    title: "Risk Management",
    description: "Protect your business with comprehensive risk assessment and mitigation.",
    price: "Starting at $4,000",
    duration: "2-3 months",
    features: [
      "Risk assessment and analysis",
      "Compliance audit and recommendations",
      "Business continuity planning",
      "Crisis management protocols",
      "Insurance optimization",
      "Regular monitoring and updates"
    ],
    popular: false
  },
  {
    icon: <Zap className="h-12 w-12 text-yellow-600" />,
    title: "Operational Excellence",
    description: "Optimize your operations for maximum efficiency and productivity.",
    price: "Starting at $6,000",
    duration: "3-5 months",
    features: [
      "Process mapping and optimization",
      "Workflow automation",
      "Quality management systems",
      "Cost reduction initiatives",
      "Performance metrics development",
      "Continuous improvement programs"
    ],
    popular: false
  }
];

const processSteps = [
  {
    step: "1",
    title: "Discovery & Assessment",
    description: "We begin with a comprehensive analysis of your current business state, challenges, and opportunities."
  },
  {
    step: "2",
    title: "Strategy Development",
    description: "Our team develops a customized strategy tailored to your specific goals and market conditions."
  },
  {
    step: "3",
    title: "Implementation Planning",
    description: "We create a detailed roadmap with clear milestones, timelines, and success metrics."
  },
  {
    step: "4",
    title: "Execution & Support",
    description: "We work alongside your team to implement solutions and provide ongoing guidance."
  },
  {
    step: "5",
    title: "Monitoring & Optimization",
    description: "Continuous monitoring and optimization ensure sustained success and maximum ROI."
  }
];

const industries = [
  "Technology & SaaS",
  "Healthcare & Life Sciences",
  "Financial Services",
  "Manufacturing",
  "Retail & E-commerce",
  "Professional Services",
  "Real Estate",
  "Education",
  "Non-Profit",
  "Startups & Scale-ups"
];

export default function Services() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-gray-900">BusinessPro</h1>
              </div>
            </div>
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <a href="/" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Home</a>
                <a href="/about" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">About</a>
                <a href="/services" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">Services</a>
                <a href="/contact" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Contact</a>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Badge className="mb-4 bg-blue-100 text-blue-800">Our Services</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Comprehensive Solutions for
              <span className="text-blue-600"> Business Growth</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From strategic consulting to digital transformation, we offer the expertise and 
              support you need to achieve breakthrough results.
            </p>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className={`relative hover:shadow-xl transition-all duration-300 ${service.popular ? 'ring-2 ring-blue-500' : ''}`}>
                {service.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <Badge className="bg-blue-600 text-white">Most Popular</Badge>
                  </div>
                )}
                <CardContent className="p-8">
                  <div className="mb-6">{service.icon}</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6">{service.description}</p>
                  
                  <div className="mb-6">
                    <div className="text-3xl font-bold text-gray-900 mb-1">{service.price}</div>
                    <div className="text-gray-500">{service.duration} engagement</div>
                  </div>
                  
                  <ul className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <Check className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <Button className="w-full bg-blue-600 hover:bg-blue-700">
                    Get Started
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Proven Process
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A systematic approach that ensures successful outcomes and lasting results.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={index} className="text-center relative">
                <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
                {index < processSteps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full">
                    <ArrowRight className="h-6 w-6 text-gray-400 mx-auto" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Industries We Serve
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We have deep expertise across a wide range of industries and business types.
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {industries.map((industry, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <h3 className="font-semibold text-gray-900">{industry}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Why Choose BusinessPro?
            </h2>
            <p className="text-xl text-gray-600">
              See how we compare to traditional consulting firms.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <Card className="bg-red-50 border-red-200">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-red-800 mb-6">Traditional Consulting</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <div className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center mr-3 mt-0.5">
                      <span className="text-red-600 text-sm">✕</span>
                    </div>
                    <span className="text-red-700">Long, expensive engagements</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center mr-3 mt-0.5">
                      <span className="text-red-600 text-sm">✕</span>
                    </div>
                    <span className="text-red-700">Generic solutions</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center mr-3 mt-0.5">
                      <span className="text-red-600 text-sm">✕</span>
                    </div>
                    <span className="text-red-700">Limited hands-on support</span>
                  </li>
                  <li className="flex items-start">
                    <div className="w-6 h-6 rounded-full bg-red-200 flex items-center justify-center mr-3 mt-0.5">
                      <span className="text-red-600 text-sm">✕</span>
                    </div>
                    <span className="text-red-700">Slow implementation</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="bg-green-50 border-green-200">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold text-green-800 mb-6">BusinessPro Approach</h3>
                <ul className="space-y-4">
                  <li className="flex items-start">
                    <Check className="h-6 w-6 text-green-600 mr-3 mt-0.5" />
                    <span className="text-green-700">Flexible, value-based pricing</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-6 w-6 text-green-600 mr-3 mt-0.5" />
                    <span className="text-green-700">Customized solutions for your business</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-6 w-6 text-green-600 mr-3 mt-0.5" />
                    <span className="text-green-700">Hands-on implementation support</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-6 w-6 text-green-600 mr-3 mt-0.5" />
                    <span className="text-green-700">Rapid results and quick wins</span>
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Schedule a free consultation to discuss your specific needs and how we can help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              Schedule Free Consultation
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              Download Service Guide
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

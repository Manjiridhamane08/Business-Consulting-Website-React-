import { Users, Target, Award, TrendingUp, Heart, Shield } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const values = [
  {
    icon: <Heart className="h-8 w-8 text-red-500" />,
    title: "Client-Centric",
    description: "Your success is our success. We put your business goals at the center of everything we do."
  },
  {
    icon: <Shield className="h-8 w-8 text-blue-500" />,
    title: "Integrity",
    description: "We operate with complete transparency and honesty in all our business relationships."
  },
  {
    icon: <TrendingUp className="h-8 w-8 text-green-500" />,
    title: "Innovation",
    description: "We stay ahead of industry trends to provide cutting-edge solutions for your business."
  },
  {
    icon: <Users className="h-8 w-8 text-purple-500" />,
    title: "Collaboration",
    description: "We work as an extension of your team, fostering partnership and shared success."
  }
];

const team = [
  {
    name: "Sarah Johnson",
    role: "CEO & Founder",
    bio: "15+ years of strategic consulting experience, former McKinsey partner.",
    avatar: "SJ",
    color: "bg-blue-600"
  },
  {
    name: "Michael Chen",
    role: "CTO",
    bio: "Technology leader with expertise in digital transformation and automation.",
    avatar: "MC",
    color: "bg-green-600"
  },
  {
    name: "Emily Rodriguez",
    role: "Head of Strategy",
    bio: "Growth specialist who has helped 200+ companies scale their operations.",
    avatar: "ER",
    color: "bg-purple-600"
  },
  {
    name: "David Kim",
    role: "Lead Developer",
    bio: "Full-stack engineer passionate about building scalable business solutions.",
    avatar: "DK",
    color: "bg-orange-600"
  }
];

const milestones = [
  { year: "2018", event: "Company Founded", description: "Started with a vision to transform businesses" },
  { year: "2019", event: "First 100 Clients", description: "Reached our first major milestone" },
  { year: "2021", event: "Series A Funding", description: "Raised $10M to expand our services" },
  { year: "2023", event: "500+ Clients", description: "Became a trusted partner for businesses worldwide" },
  { year: "2024", event: "Industry Recognition", description: "Named Top Consulting Firm by Business Weekly" }
];

export default function About() {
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
                <a href="/about" className="text-gray-900 hover:text-blue-600 px-3 py-2 text-sm font-medium">About</a>
                <a href="/services" className="text-gray-500 hover:text-blue-600 px-3 py-2 text-sm font-medium">Services</a>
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
            <Badge className="mb-4 bg-blue-100 text-blue-800">About BusinessPro</Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 mb-6">
              Transforming Businesses 
              <span className="text-blue-600"> Since 2018</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We're a team of passionate consultants, strategists, and innovators dedicated to 
              helping businesses achieve breakthrough growth and sustainable success.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded in 2018 by a team of former Fortune 500 executives, BusinessPro was born 
                from a simple belief: every business has untapped potential waiting to be unleashed.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                We've helped over 500 companies across various industries achieve remarkable growth, 
                from startups looking to scale to established enterprises seeking transformation.
              </p>
              <p className="text-lg text-gray-600">
                Our approach combines proven methodologies with innovative thinking, ensuring that 
                each client receives tailored solutions that drive real, measurable results.
              </p>
            </div>
            <div className="relative">
              <div className="bg-white rounded-lg shadow-xl p-8">
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
                    <div className="text-gray-600">Clients Served</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">150%</div>
                    <div className="text-gray-600">Avg. Growth</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-600 mb-2">50+</div>
                    <div className="text-gray-600">Team Members</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-2">6</div>
                    <div className="text-gray-600">Years Experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Values
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do and shape how we work with our clients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-8">
                  <div className="mb-6 flex justify-center">{value.icon}</div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                  <p className="text-gray-600">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Meet Our Team
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Experienced professionals passionate about driving your business success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className={`w-20 h-20 ${member.color} rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4`}>
                    {member.avatar}
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-medium mb-3">{member.role}</p>
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
              Our Journey
            </h2>
            <p className="text-xl text-gray-600">
              Key milestones in our company's growth and evolution.
            </p>
          </div>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-blue-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div key={index} className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <Card className="inline-block">
                      <CardContent className="p-6">
                        <div className="text-2xl font-bold text-blue-600 mb-2">{milestone.year}</div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">{milestone.event}</h3>
                        <p className="text-gray-600">{milestone.description}</p>
                      </CardContent>
                    </Card>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-blue-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-1/2"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold text-white mb-4">
            Ready to Work Together?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help transform your business and achieve your goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors">
              Schedule a Meeting
            </button>
            <button className="border-2 border-white text-white hover:bg-white hover:text-blue-600 px-8 py-3 rounded-lg font-semibold transition-colors">
              View Our Work
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

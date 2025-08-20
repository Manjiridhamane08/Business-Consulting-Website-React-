import { useState } from "react";
import { ArrowRight, ArrowLeft, Check, Users, Target, Award, Building, Zap, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";

const businessTypes = [
  {
    id: "startup",
    icon: <Zap className="h-8 w-8 text-brand-600" />,
    title: "Startup",
    description: "Early-stage company looking to scale and grow rapidly",
    features: ["Growth strategy", "Team building", "Market validation"]
  },
  {
    id: "smb",
    icon: <Building className="h-8 w-8 text-accent-600" />,
    title: "Small-Medium Business",
    description: "Established business ready to optimize and expand",
    features: ["Process optimization", "Digital transformation", "Market expansion"]
  },
  {
    id: "enterprise",
    icon: <TrendingUp className="h-8 w-8 text-purple-600" />,
    title: "Enterprise",
    description: "Large organization seeking innovation and efficiency",
    features: ["Strategic consulting", "Change management", "Innovation programs"]
  }
];

const challenges = [
  {
    id: "growth",
    title: "Need faster growth",
    description: "Revenue and customer acquisition challenges",
    icon: <TrendingUp className="h-6 w-6" />
  },
  {
    id: "team",
    title: "Team performance issues",
    description: "Leadership, productivity, or collaboration problems",
    icon: <Users className="h-6 w-6" />
  },
  {
    id: "strategy",
    title: "Strategic direction unclear",
    description: "Need help with business planning and decision making",
    icon: <Target className="h-6 w-6" />
  },
  {
    id: "operations",
    title: "Operational inefficiencies",
    description: "Process optimization and cost reduction needs",
    icon: <Award className="h-6 w-6" />
  }
];

const timeframes = [
  { id: "immediate", label: "Need help immediately", description: "Urgent business challenges" },
  { id: "month", label: "Within 1 month", description: "Planning for near-term initiatives" },
  { id: "quarter", label: "Within 3 months", description: "Medium-term strategic planning" },
  { id: "flexible", label: "Flexible timeline", description: "Exploring options and possibilities" }
];

export default function GetStarted() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedBusiness, setSelectedBusiness] = useState("");
  const [selectedChallenges, setSelectedChallenges] = useState<string[]>([]);
  const [selectedTimeframe, setSelectedTimeframe] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: ""
  });

  const handleBusinessSelect = (businessId: string) => {
    setSelectedBusiness(businessId);
  };

  const handleChallengeToggle = (challengeId: string) => {
    setSelectedChallenges(prev => 
      prev.includes(challengeId) 
        ? prev.filter(id => id !== challengeId)
        : [...prev, challengeId]
    );
  };

  const handleTimeframeSelect = (timeframeId: string) => {
    setSelectedTimeframe(timeframeId);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    const onboardingData = {
      businessType: selectedBusiness,
      challenges: selectedChallenges,
      timeframe: selectedTimeframe,
      contact: formData
    };
    
    console.log("Onboarding data:", onboardingData);
    
    // Navigate to consultation booking
    window.location.href = "/consultation";
  };

  const canProceed = () => {
    switch (currentStep) {
      case 1: return selectedBusiness !== "";
      case 2: return selectedChallenges.length > 0;
      case 3: return selectedTimeframe !== "";
      case 4: return formData.name && formData.email && formData.company;
      default: return false;
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-brand-50 to-accent-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              {[1, 2, 3, 4].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                    step <= currentStep 
                      ? 'bg-brand-600 text-white' 
                      : 'bg-gray-200 text-gray-500'
                  }`}>
                    {step < currentStep ? <Check className="h-5 w-5" /> : step}
                  </div>
                  {step < 4 && (
                    <div className={`w-20 h-1 mx-2 ${
                      step < currentStep ? 'bg-brand-600' : 'bg-gray-200'
                    }`} />
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <p className="text-gray-600">Step {currentStep} of 4</p>
            </div>
          </div>

          {/* Step Content */}
          <Card className="shadow-xl">
            <CardContent className="p-8">
              {currentStep === 1 && (
                <div>
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      What type of business do you have?
                    </h2>
                    <p className="text-xl text-gray-600">
                      Help us understand your business so we can provide the most relevant solutions.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {businessTypes.map((business) => (
                      <Card 
                        key={business.id}
                        className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                          selectedBusiness === business.id 
                            ? 'ring-2 ring-brand-500 bg-brand-50' 
                            : 'hover:bg-gray-50'
                        }`}
                        onClick={() => handleBusinessSelect(business.id)}
                      >
                        <CardContent className="p-6 text-center">
                          <div className="mb-4 flex justify-center">{business.icon}</div>
                          <h3 className="text-xl font-semibold text-gray-900 mb-2">{business.title}</h3>
                          <p className="text-gray-600 mb-4">{business.description}</p>
                          <div className="space-y-2">
                            {business.features.map((feature, index) => (
                              <div key={index} className="flex items-center justify-center text-sm text-gray-600">
                                <Check className="h-4 w-4 text-green-500 mr-2" />
                                {feature}
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 2 && (
                <div>
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      What challenges are you facing?
                    </h2>
                    <p className="text-xl text-gray-600">
                      Select all that apply. This helps us prioritize the right solutions for you.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {challenges.map((challenge) => (
                      <Card 
                        key={challenge.id}
                        className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                          selectedChallenges.includes(challenge.id) 
                            ? 'ring-2 ring-brand-500 bg-brand-50' 
                            : 'hover:bg-gray-50'
                        }`}
                        onClick={() => handleChallengeToggle(challenge.id)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start space-x-4">
                            <div className={`p-2 rounded-lg ${
                              selectedChallenges.includes(challenge.id) 
                                ? 'bg-brand-100 text-brand-600' 
                                : 'bg-gray-100 text-gray-600'
                            }`}>
                              {challenge.icon}
                            </div>
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold text-gray-900 mb-2">{challenge.title}</h3>
                              <p className="text-gray-600">{challenge.description}</p>
                            </div>
                            {selectedChallenges.includes(challenge.id) && (
                              <Check className="h-5 w-5 text-brand-600" />
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 3 && (
                <div>
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      What's your timeline?
                    </h2>
                    <p className="text-xl text-gray-600">
                      When would you like to start working together?
                    </p>
                  </div>
                  
                  <div className="space-y-4 max-w-2xl mx-auto">
                    {timeframes.map((timeframe) => (
                      <Card 
                        key={timeframe.id}
                        className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
                          selectedTimeframe === timeframe.id 
                            ? 'ring-2 ring-brand-500 bg-brand-50' 
                            : 'hover:bg-gray-50'
                        }`}
                        onClick={() => handleTimeframeSelect(timeframe.id)}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <h3 className="text-lg font-semibold text-gray-900 mb-1">{timeframe.label}</h3>
                              <p className="text-gray-600">{timeframe.description}</p>
                            </div>
                            {selectedTimeframe === timeframe.id && (
                              <Check className="h-5 w-5 text-brand-600" />
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {currentStep === 4 && (
                <div>
                  <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">
                      Let's get in touch!
                    </h2>
                    <p className="text-xl text-gray-600">
                      Provide your contact information so we can schedule your free consultation.
                    </p>
                  </div>
                  
                  <div className="max-w-md mx-auto space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="John Smith"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="john@company.com"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="company"
                        value={formData.company}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="Your Company"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-500"
                        placeholder="+1 (555) 123-4567"
                      />
                    </div>
                  </div>

                  {/* Summary */}
                  <div className="mt-8 bg-gray-50 rounded-lg p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Selection Summary:</h3>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Business Type:</span>
                        <Badge className="bg-brand-100 text-brand-800">
                          {businessTypes.find(b => b.id === selectedBusiness)?.title}
                        </Badge>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Challenges:</span>
                        <span className="text-gray-900">{selectedChallenges.length} selected</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Timeline:</span>
                        <span className="text-gray-900">
                          {timeframes.find(t => t.id === selectedTimeframe)?.label}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  disabled={currentStep === 1}
                  className="flex items-center"
                >
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Previous
                </Button>

                {currentStep < 4 ? (
                  <Button
                    onClick={nextStep}
                    disabled={!canProceed()}
                    className="bg-brand-600 hover:bg-brand-700 flex items-center"
                  >
                    Next Step
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={!canProceed()}
                    className="bg-brand-600 hover:bg-brand-700 flex items-center"
                  >
                    Schedule Consultation
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </Layout>
  );
}

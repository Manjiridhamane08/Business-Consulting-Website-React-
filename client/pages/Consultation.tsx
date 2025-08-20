import { useState } from "react";
import { Calendar, Clock, Check, Video, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Layout from "@/components/Layout";

const consultationTypes = [
  {
    id: "video",
    icon: <Video className="h-6 w-6" />,
    title: "Video Call",
    description: "Zoom/Teams meeting from anywhere",
    duration: "30 minutes",
    popular: true
  },
  {
    id: "phone",
    icon: <Phone className="h-6 w-6" />,
    title: "Phone Call",
    description: "Traditional phone consultation",
    duration: "30 minutes",
    popular: false
  },
  {
    id: "office",
    icon: <MapPin className="h-6 w-6" />,
    title: "In-Person",
    description: "Visit our office in your city",
    duration: "45 minutes",
    popular: false
  }
];

const timeSlots = [
  "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"
];

const nextWeekDays = Array.from({ length: 7 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() + i + 1);
  return {
    date: date.toISOString().split('T')[0],
    dayName: date.toLocaleDateString('en-US', { weekday: 'short' }),
    dayNumber: date.getDate(),
    monthName: date.toLocaleDateString('en-US', { month: 'short' })
  };
});

export default function Consultation() {
  const [selectedType, setSelectedType] = useState("video");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [isBooked, setIsBooked] = useState(false);

  const handleBooking = () => {
    if (selectedDate && selectedTime && selectedType) {
      setIsBooked(true);
      
      // Simulate booking confirmation
      setTimeout(() => {
        alert(`Consultation booked! You'll receive a confirmation email shortly for your ${consultationTypes.find(t => t.id === selectedType)?.title} on ${selectedDate} at ${selectedTime}.`);
      }, 1000);
    }
  };

  if (isBooked) {
    return (
      <Layout>
        <div className="min-h-screen bg-gradient-to-br from-brand-50 to-accent-50 py-12">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <Card className="shadow-xl">
              <CardContent className="p-12 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="h-10 w-10 text-green-600" />
                </div>
                <h1 className="text-3xl font-bold text-gray-900 mb-4">
                  Consultation Booked Successfully!
                </h1>
                <p className="text-xl text-gray-600 mb-6">
                  Thank you for choosing BusinessPro. We're excited to help transform your business.
                </p>
                <div className="bg-gray-50 rounded-lg p-6 mb-8">
                  <h3 className="font-semibold text-gray-900 mb-4">What happens next?</h3>
                  <div className="space-y-3 text-left">
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-brand-100 rounded-full flex items-center justify-center">
                        <span className="text-brand-600 text-sm font-semibold">1</span>
                      </div>
                      <span className="text-gray-700">You'll receive a confirmation email within 5 minutes</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-brand-100 rounded-full flex items-center justify-center">
                        <span className="text-brand-600 text-sm font-semibold">2</span>
                      </div>
                      <span className="text-gray-700">We'll send you a brief questionnaire to prepare</span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-brand-100 rounded-full flex items-center justify-center">
                        <span className="text-brand-600 text-sm font-semibold">3</span>
                      </div>
                      <span className="text-gray-700">Our expert will call you at the scheduled time</span>
                    </div>
                  </div>
                </div>
                <div className="flex gap-4 justify-center">
                  <Button 
                    className="bg-brand-600 hover:bg-brand-700"
                    onClick={() => window.location.href = "/"}
                  >
                    Return Home
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => window.location.href = "/about"}
                  >
                    Learn About Our Team
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="min-h-screen bg-gradient-to-br from-brand-50 to-accent-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <Badge className="mb-4 bg-brand-100 text-brand-800">Free Consultation</Badge>
            <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Schedule Your Free
              <span className="text-brand-600"> Strategy Session</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Get personalized insights and recommendations for your business in a 30-minute consultation with our experts.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Consultation Type Selection */}
            <div className="lg:col-span-1">
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Choose Format</h3>
                  <div className="space-y-3">
                    {consultationTypes.map((type) => (
                      <div
                        key={type.id}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          selectedType === type.id
                            ? 'border-brand-500 bg-brand-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => setSelectedType(type.id)}
                      >
                        <div className="flex items-start space-x-3">
                          <div className={`p-2 rounded-lg ${
                            selectedType === type.id ? 'bg-brand-100 text-brand-600' : 'bg-gray-100 text-gray-600'
                          }`}>
                            {type.icon}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <h4 className="font-semibold text-gray-900">{type.title}</h4>
                              {type.popular && <Badge className="bg-accent-100 text-accent-800 text-xs">Popular</Badge>}
                            </div>
                            <p className="text-sm text-gray-600 mt-1">{type.description}</p>
                            <p className="text-xs text-gray-500 mt-1">{type.duration}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* What to Expect */}
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-semibold text-gray-900 mb-3">What to Expect:</h4>
                    <ul className="space-y-2 text-sm text-gray-600">
                      <li className="flex items-center">
                        <Check className="h-4 w-4 text-green-500 mr-2" />
                        Business assessment & insights
                      </li>
                      <li className="flex items-center">
                        <Check className="h-4 w-4 text-green-500 mr-2" />
                        Custom recommendations
                      </li>
                      <li className="flex items-center">
                        <Check className="h-4 w-4 text-green-500 mr-2" />
                        No sales pressure
                      </li>
                      <li className="flex items-center">
                        <Check className="h-4 w-4 text-green-500 mr-2" />
                        Actionable next steps
                      </li>
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Date and Time Selection */}
            <div className="lg:col-span-2">
              <Card className="shadow-lg">
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-6">Select Date & Time</h3>
                  
                  {/* Date Selection */}
                  <div className="mb-8">
                    <h4 className="font-medium text-gray-700 mb-4 flex items-center">
                      <Calendar className="h-5 w-5 mr-2" />
                      Choose a Date
                    </h4>
                    <div className="grid grid-cols-7 gap-2">
                      {nextWeekDays.map((day) => (
                        <div
                          key={day.date}
                          className={`p-3 text-center rounded-lg border-2 cursor-pointer transition-all ${
                            selectedDate === day.date
                              ? 'border-brand-500 bg-brand-50'
                              : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                          }`}
                          onClick={() => setSelectedDate(day.date)}
                        >
                          <div className="text-xs text-gray-500">{day.dayName}</div>
                          <div className="text-lg font-semibold text-gray-900">{day.dayNumber}</div>
                          <div className="text-xs text-gray-500">{day.monthName}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Time Selection */}
                  {selectedDate && (
                    <div>
                      <h4 className="font-medium text-gray-700 mb-4 flex items-center">
                        <Clock className="h-5 w-5 mr-2" />
                        Choose a Time
                      </h4>
                      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {timeSlots.map((time) => (
                          <button
                            key={time}
                            className={`p-3 text-center rounded-lg border-2 transition-all ${
                              selectedTime === time
                                ? 'border-brand-500 bg-brand-50 text-brand-700'
                                : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50 text-gray-700'
                            }`}
                            onClick={() => setSelectedTime(time)}
                          >
                            {time}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Book Button */}
                  <div className="mt-8 pt-6 border-t border-gray-200">
                    <Button
                      onClick={handleBooking}
                      disabled={!selectedDate || !selectedTime}
                      className="w-full bg-brand-600 hover:bg-brand-700 text-lg py-3"
                    >
                      Book Your Free Consultation
                    </Button>
                    <p className="text-center text-sm text-gray-500 mt-3">
                      No credit card required • 100% free consultation
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 text-center">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div>
                <div className="text-2xl font-bold text-gray-900">500+</div>
                <div className="text-sm text-gray-600">Consultations Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">4.9/5</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">150%</div>
                <div className="text-sm text-gray-600">Average Growth</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-gray-900">24hr</div>
                <div className="text-sm text-gray-600">Response Time</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}

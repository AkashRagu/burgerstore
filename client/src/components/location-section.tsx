import { MapPin, Phone, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function LocationSection() {
  const hours = [
    { day: "Monday - Thursday", time: "11:00 AM - 10:00 PM" },
    { day: "Friday - Saturday", time: "11:00 AM - 11:00 PM" },
    { day: "Sunday", time: "12:00 PM - 9:00 PM" },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Visit Us Today</h2>
            <p className="text-xl text-muted-foreground">
              Come experience the difference that passion makes
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Location Info */}
            <Card className="bg-card rounded-xl shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">Location & Hours</h3>
                
                <div className="space-y-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <MapPin className="text-primary text-xl" />
                    <div>
                      <div className="font-semibold" data-testid="address-street">123 Burger Street</div>
                      <div className="text-muted-foreground" data-testid="address-city">Downtown, CA 90210</div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Phone className="text-primary text-xl" />
                    <div>
                      <div className="font-semibold" data-testid="phone-number">(555) 123-BURGER</div>
                      <div className="text-muted-foreground">Call for reservations</div>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-6">
                  <div className="flex items-center space-x-2 mb-4">
                    <Clock className="text-primary text-lg" />
                    <h4 className="font-semibold text-lg">Operating Hours</h4>
                  </div>
                  <div className="space-y-2">
                    {hours.map((schedule, index) => (
                      <div key={index} className="flex justify-between" data-testid={`hours-${index}`}>
                        <span>{schedule.day}</span>
                        <span className="font-semibold">{schedule.time}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Restaurant Images */}
            <div className="space-y-6">
              <img 
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Restaurant Exterior" 
                className="rounded-xl shadow-lg w-full"
              />
              <img 
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300" 
                alt="Dining Area" 
                className="rounded-xl shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

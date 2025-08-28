export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Story</h2>
              <p className="text-lg mb-6 leading-relaxed">
                Founded in 2010, Burger Palace started as a small neighborhood joint with a big dream: 
                to create the perfect burger experience. Our founders, passionate food enthusiasts, 
                believed that great burgers come from great ingredients and even greater care.
              </p>
              <p className="text-lg mb-6 leading-relaxed">
                Today, we source our beef from local farms, bake our buns fresh daily, and hand-cut 
                our fries. Every burger is crafted with love and attention to detail that has made 
                us a beloved fixture in the community.
              </p>
              <div className="grid grid-cols-3 gap-4 mt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-customers">50k+</div>
                  <div className="text-sm text-muted-foreground">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-years">12</div>
                  <div className="text-sm text-muted-foreground">Years of Excellence</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-primary mb-2" data-testid="stat-menu-items">25+</div>
                  <div className="text-sm text-muted-foreground">Menu Items</div>
                </div>
              </div>
            </div>
            <div className="lg:order-first">
              <img 
                src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=600" 
                alt="Restaurant Interior" 
                className="rounded-xl shadow-lg w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

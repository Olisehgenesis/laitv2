export function FeaturesSection() {
  const features = [
    {
      title: "45+ secure payment methods",
      icon: "🛡️",
      description: "Choose from a wide variety of trusted payment options"
    },
    {
      title: "The best fiat-to-crypto rates",
      icon: "📈",
      description: "Get competitive rates with our optimized pricing"
    },
    {
      title: "125+ supported countries",
      icon: "🌍",
      description: "Access our services from almost anywhere in the world"
    }
  ];

  return (
    <section className="py-16 bg-transparent">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-black mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

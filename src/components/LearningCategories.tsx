const categories = [
  {
    icon: 'Aa',
    title: 'Letter Sounds',
    level: 'Level 0',
    description: 'Letters and short vowels.',
    bgColor: 'bg-purple-100',
    textColor: 'text-purple-600',
  },
  {
    icon: '◆ ◆',
    title: 'Spelling Patterns',
    level: 'Levels 1-2',
    badge: 'Active Adventure',
    description: 'Vowels and syllables.',
    bgColor: 'bg-amber-100',
    textColor: 'text-amber-600',
  },
  {
    icon: '📄',
    title: 'Word Building',
    level: 'Levels 3-4',
    badge: 'Coming Soon',
    description: 'Schwa, prefixes, and suffixes.',
    bgColor: 'bg-gray-100',
    textColor: 'text-gray-600',
  },
  {
    icon: '🌍',
    title: 'Word Origins',
    level: 'Level 5',
    badge: 'Roadmap',
    description: 'Greek and Latin roots.',
    bgColor: 'bg-green-100',
    textColor: 'text-green-600',
  },
];

export default function LearningCategories() {
  return (
    <section className="w-full py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-16">
          {/* Category Cards */}
          <div className="flex-1 grid grid-cols-2 gap-4">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 ${category.bgColor} rounded-xl flex items-center justify-center mb-3`}>
                  <span className={`font-bold ${category.textColor}`}>{category.icon}</span>
                </div>
                <h3 className="font-semibold text-foreground mb-1">{category.title}</h3>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-text-muted">{category.level}</span>
                  {category.badge && (
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      category.badge === 'Active Adventure' 
                        ? 'bg-amber-100 text-amber-700' 
                        : category.badge === 'Coming Soon'
                        ? 'bg-gray-100 text-gray-600'
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {category.badge}
                    </span>
                  )}
                </div>
                <p className="text-sm text-text-muted">{category.description}</p>
              </div>
            ))}
          </div>

          {/* Right Content */}
          <div className="flex-1">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground leading-tight mb-4">
              What kids <span className="text-primary italic">will</span> learn
            </h2>
            <p className="text-text-muted max-w-md">
              From letter sounds to spelling patterns, word building, and word origins, every adventure helps kids become more confident spellers—one step at a time.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

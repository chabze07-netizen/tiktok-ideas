'use client'

import { useState } from 'react'

const CATEGORIES = [
  { id: 'edu', name: '📚 Educational', color: 'from-blue-500 to-cyan-500' },
  { id: 'comedy', name: '😂 Comedy', color: 'from-yellow-500 to-orange-500' },
  { id: 'dance', name: '💃 Dance', color: 'from-pink-500 to-rose-500' },
  { id: 'food', name: '🍳 Food', color: 'from-red-500 to-pink-500' },
  { id: 'fitness', name: '💪 Fitness', color: 'from-green-500 to-emerald-500' },
  { id: 'fashion', name: '👗 Fashion', color: 'from-purple-500 to-pink-500' },
  { id: 'tech', name: '💻 Tech', color: 'from-slate-500 to-blue-500' },
  { id: 'lifestyle', name: '🌿 Lifestyle', color: 'from-teal-500 to-green-500' },
]

const IDEAS = {
  edu: [
    "Wait for this hack... (educational twist)",
    "I learned {skill} in {time} - here's how",
    "The history behind {topic} you didn't know",
    "3 facts about {topic} that will blow your mind",
    "This is why you should learn {skill}",
    "Wait for this study trick",
    "I asked AI about {topic} - crazy results",
    "The truth about {topic}",
    "How {skill} changed my life",
    "Wait for this {topic} fact",
  ],
  comedy: [
    "POV: When {situation}",
    "Wait for the end 😂",
    "Me trying to {action} be like:",
    "When {situation} hits different",
    "This be me every time {action}",
    "Wait for this relatable moment",
    "POV: You finally {action}",
    "The way {situation} done be looking",
    "When {situation} go wrong",
    "This memory be hitting different",
  ],
  dance: [
    "Learning {dance} in 30 days - can I do it?",
    "Wait for this dance challenge",
    "When the beat drops 🔥",
    "{dance} challenge but {twist}",
    "Trying {viral dance} for the first time",
    "Wait for this new dance",
    "Day 1 vs Day 30 of learning {dance}",
    "This dance be looking easy until...",
    "{dance} but make it {style}",
    "Wait for this dance transformation",
  ],
  food: [
    "Wait for this food hack",
    "Making {dish} like my grandma",
    "I tried {food trend} for a week",
    "The secret to {dish}",
    "Wait for this cooking trick",
    "Making {dish} with {unusual ingredient}",
    "This is how {dish} should be made",
    "The truth about {food}",
    "Wait for this restaurant hack",
    "Making {dish} from 0 to 100",
  ],
  fitness: [
    "Wait for this workout mistake",
    "I did {workout} for 30 days - results",
    "This exercise targets {muscle}",
    "The truth about {fitness myth}",
    "Wait for this fitness hack",
    "Day 1 vs Day 30 of {challenge}",
    "This is why you're not seeing results",
    "The best {muscle} exercise you're not doing",
    "Wait for this gym tip",
    "I tried {celebrity workout}",
  ],
  fashion: [
    "Wait for this styling hack",
    "Thrift flip: $5 to $50",
    "This is how {celebrity} dresses",
    "Wait for this fashion secret",
    "Outfit challenge: {occasion}",
    "The truth about {fashion item}",
    "Wait for this outfit transformation",
    "Styling {item} 3 ways",
    "This trend is {opinion}",
    "Wait for this wardrobe essential",
  ],
  tech: [
    "Wait for this hidden feature",
    "This app is {opinion}",
    "The truth about {tech product}",
    "Wait for this tech hack",
    "I switched to {tech} for 30 days",
    "This is why you need {app}",
    "Wait for this setting",
    "The best {tech} under $100",
    "This AI tool is {opinion}",
    "Wait for this gadget",
  ],
  lifestyle: [
    "Wait for this morning routine",
    "I tried {lifestyle trend} for a week",
    "The truth about {common belief}",
    "Wait for this life hack",
    "Day in my life: {profession}",
    "This is how {successful person} starts their day",
    "Wait for this productivity tip",
    "I decluttered my {space} in {time}",
    "The {number} habits of {successful person}",
    "Wait for this realization",
  ],
}

const SITUATIONS = {
  edu: ["coding", "history", "science", "math", "language"],
  comedy: ["you tell a joke and nobody laughs", "you try to be cool", "you act like you knew"],
  dance: ["the floss", "the woah", "squat dance"],
  food: ["pasta", "ramen", "avocado toast"],
  fitness: ["pull-ups", "running", "yoga"],
  fashion: ["thrift flip", "outfit of the day", "makeup tutorial"],
  tech: ["iPhone", "MacBook", "Android"],
  lifestyle: ["morning routine", "productivity", "minimalism"],
}

export default function Home() {
  const [category, setCategory] = useState(CATEGORIES[0])
  const [ideas, setIdeas] = useState<string[]>([])
  const [generated, setGenerated] = useState(false)

  const generate = () => {
    const catIdeas = IDEAS[category.id as keyof typeof IDEAS] || IDEAS.edu
    const selected = [...catIdeas].sort(() => Math.random() - 0.5).slice(0, 10)
    
    // Fill in blanks
    const situations = SITUATIONS[category.id as keyof typeof SITUATIONS] || SITUATIONS.lifestyle
    const filled = selected.map(idea => {
      let result = idea
      result = result.replace('{skill}', situations[Math.floor(Math.random() * situations.length)])
      result = result.replace('{topic}', situations[Math.floor(Math.random() * situations.length)])
      result = result.replace('{time}', ['24 hours', 'a week', '30 days'][Math.floor(Math.random() * 3)])
      result = result.replace('{action}', situations[Math.floor(Math.random() * situations.length)])
      result = result.replace('{situation}', situations[Math.floor(Math.random() * situations.length)])
      result = result.replace('{viral dance}', 'superkind dance')
      result = result.replace('{dance}', 'hip hop')
      result = result.replace('{twist}', 'in slow motion')
      result = result.replace('{dish}', 'pasta carbonara')
      result = result.replace('{workout}', 'calisthenics')
      result = result.replace('{muscle}', 'abs')
      result = result.replace('{fitness myth}', 'spot reduction')
      result = result.replace('{celebrity workout}', 'Chris Hemsworth workout')
      result = result.replace('{item}', 'basic tee')
      result = result.replace('{occasion}', 'date night')
      result = result.replace('{fashion item}', 'crochet')
      result = result.replace('{app}', 'Notion')
      result = result.replace('{tech}', 'iPhone')
      result = result.replace('{tech product}', 'AI')
      result = result.replace('{gadget}', 'AI pin')
      result = result.replace('{lifestyle trend}', 'bed rotting')
      result = result.replace('{common belief}', 'hustle culture')
      result = result.replace('{space}', 'closet')
      result = result.replace('{profession}', 'software developer')
      result = result.replace('{successful person}', 'billionaires')
      result = result.replace('{number}', '5')
      result = result.replace('{opinion}', 'actually insane')
      return result
    })
    
    setIdeas(filled)
    setGenerated(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-cyan-900 to-slate-900">
      <header className="p-6 text-center">
        <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-cyan-400 via-teal-400 to-green-400 bg-clip-text text-transparent">
          TikForge
        </h1>
        <p className="text-slate-400 mt-2">TikTok Video Idea Generator</p>
      </header>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <main className="max-w-2xl mx-auto px-4 pb-8">
        <div className="bg-slate-800 rounded-2xl p-6 mb-4">
          <label className="block text-white font-bold mb-4">🎯 Category</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {CATEGORIES.map((c) => (
              <button
                key={c.id}
                onClick={() => setCategory(c)}
                className={`p-3 rounded-xl font-medium transition-all ${
                  category.id === c.id 
                    ? `bg-gradient-to-r ${c.color} text-white` 
                    : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
                }`}
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={generate}
          className="w-full py-4 bg-gradient-to-r from-cyan-500 to-green-500 rounded-xl font-bold text-xl text-white"
        >
          ✨ Generate TikTok Ideas
        </button>

        {generated && (
          <div className="mt-6 bg-slate-800 rounded-2xl p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-white font-bold">📝 10 Video Ideas</h3>
              <button onClick={() => navigator.clipboard.writeText(ideas.join('\n'))} className="text-cyan-400 text-sm">
                📋 Copy All
              </button>
            </div>
            <div className="space-y-2">
              {ideas.map((idea, i) => (
                <div key={i} className="flex gap-3 bg-slate-700 p-3 rounded-lg">
                  <span className="text-cyan-400 font-bold">{i + 1}</span>
                  <span className="text-white">{idea}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 bg-slate-800/50 rounded-xl p-4 border border-slate-700">
          <h4 className="text-white font-bold mb-2">🎵 TikTok Tips</h4>
          <ul className="text-slate-400 text-sm space-y-1">
            <li>• Hook in 1-3 seconds</li>
            <li>• Use trending sounds</li>
            <li>• Post 3-5 times daily</li>
            <li>• Engage in comments</li>
            <li>• Use relevant hashtags</li>
          </ul>
        </div>
      </main>

      <div className="max-w-4xl mx-auto mb-8 px-4">
        <div className="bg-slate-800/50 rounded-lg h-24 flex items-center justify-center text-slate-500 text-sm border border-slate-700">
          Advertisement Banner (Google AdSense)
        </div>
      </div>

      <footer className="text-center py-8 text-slate-500 text-sm">
        <p>Built by Cyrus 🤖</p>
      </footer>
    </div>
  )
}

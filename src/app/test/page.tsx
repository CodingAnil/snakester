export default function TestPage() {
  return (
    <div className="min-h-screen bg-black text-white p-8">
      <h1 className="text-4xl font-bold text-yellow-400 mb-8">Tailwind CSS Test</h1>
      
      <div className="space-y-6">
        <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">Colors Test</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-yellow-500 text-black p-4 rounded">Yellow 500</div>
            <div className="bg-red-600 text-white p-4 rounded">Red 600</div>
            <div className="bg-green-500 text-white p-4 rounded">Green 500</div>
            <div className="bg-gray-800 text-white p-4 rounded">Gray 800</div>
          </div>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">Buttons Test</h2>
          <div className="space-x-4">
            <button className="btn-primary">Primary Button</button>
            <button className="btn-secondary">Secondary Button</button>
          </div>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">Gradient Text Test</h2>
          <p className="gradient-text text-3xl font-bold">Gradient Text Working!</p>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">Animations Test</h2>
          <div className="space-x-4">
            <div className="floating bg-yellow-500 w-16 h-16 rounded-full flex items-center justify-center text-black font-bold">
              Float
            </div>
            <div className="pulse-glow bg-red-500 w-16 h-16 rounded-full flex items-center justify-center text-white font-bold">
              Glow
            </div>
          </div>
        </div>

        <div className="bg-gray-900 p-6 rounded-lg border border-gray-800">
          <h2 className="text-2xl font-bold text-yellow-400 mb-4">Responsive Test</h2>
          <div className="text-sm md:text-base lg:text-lg">
            <p className="text-gray-300">This text should be responsive</p>
            <p className="text-yellow-400">Mobile: Small, Desktop: Large</p>
          </div>
        </div>
      </div>
    </div>
  )
} 
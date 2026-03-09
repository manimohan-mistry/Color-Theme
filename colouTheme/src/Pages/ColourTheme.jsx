import React from 'react'

export default function colourTheme() {
    return (
        <div className='bg-gray-100 p-10 space-y-16'>

            <h1 className="text-4xl font-bold text-center">Color Theme Preview</h1>
            <div className='grid lg:grid-cols-2 md:grid-cols-1 gap-10 py-10 px-10'>
                <section className="bg-white rounded-2xl shadow-lg p-10">
                    <h2 className="text-2xl font-semibold mb-6">Emerald + Teal Theme</h2>
                    <div className="p-10 rounded-xl text-white bg-gradient-to-r from-emerald-500 to-teal-500">
                        <h3 className="text-3xl font-bold">Hashtag Generator</h3>
                        <p className="mt-2 opacity-90">Generate trending hashtags instantly</p>
                        <button className="mt-6 px-6 py-3 rounded-lg bg-white text-emerald-600 font-semibold hover:scale-105 transition">Generate</button>
                    </div>
                </section>


                <section className="bg-white rounded-2xl shadow-lg p-10">
                    <h2 className="text-2xl font-semibold mb-6">Orange + Red Theme</h2>
                    <div className="p-10 rounded-xl text-white bg-gradient-to-r from-orange-500 to-red-500">
                        <h3 className="text-3xl font-bold">Hashtag Generator</h3>
                        <p className="mt-2 opacity-90">Generate trending hashtags instantly</p>
                        <button className="mt-6 px-6 py-3 rounded-lg bg-white text-orange-600 font-semibold hover:scale-105 transition">Generate</button>
                    </div>
                </section>

                <section className="bg-white rounded-2xl shadow-lg p-10">
                    <h2 className="text-2xl font-semibold mb-6">Indigo + Sky Theme</h2>
                    <div className="p-10 rounded-xl text-white bg-gradient-to-r from-indigo-600 to-sky-500">
                        <h3 className="text-3xl font-bold">Hashtag Generator</h3>
                        <p className="mt-2 opacity-90">Generate trending hashtags instantly</p>
                        <button className="mt-6 px-6 py-3 rounded-lg bg-white text-indigo-600 font-semibold hover:scale-105 transition">Generate</button>
                    </div>
                </section>

                <section className="bg-white rounded-2xl shadow-lg p-10">
                    <h2 className="text-2xl font-semibold mb-6">Cyber Blue Theme</h2>
                    <div className="p-10 rounded-xl text-white bg-gradient-to-r from-sky-400 to-cyan-400">
                        <h3 className="text-3xl font-bold">Hashtag Generator</h3>
                        <p className="mt-2 opacity-90">Generate trending hashtags instantly</p>
                        <button className="mt-6 px-6 py-3 rounded-lg bg-white text-sky-600 font-semibold hover:scale-105 transition">Generate</button>
                    </div>
                </section>

                <section className="bg-white rounded-2xl shadow-lg p-10">
                    <h2 className="text-2xl font-semibold mb-6">Ocean Breeze Theme</h2>
                    <div className="p-10 rounded-xl text-white bg-gradient-to-r from-teal-500 to-cyan-500">
                        <h3 className="text-3xl font-bold">Hashtag Generator</h3>
                        <p className="mt-2 opacity-90">Generate trending hashtags instantly</p>
                        <button className="mt-6 px-6 py-3 rounded-lg bg-white text-teal-600 font-semibold hover:scale-105 transition">Generate</button>
                    </div>
                </section>

                <section className="bg-white rounded-2xl shadow-lg p-10">
                    <h2 className="text-2xl font-semibold mb-6">Sunset Gradient Theme</h2>
                    <div className="p-10 rounded-xl text-white bg-gradient-to-r from-pink-500 to-yellow-400">
                        <h3 className="text-3xl font-bold">Hashtag Generator</h3>
                        <p className="mt-2 opacity-90">Generate trending hashtags instantly</p>
                        <button className="mt-6 px-6 py-3 rounded-lg bg-white text-pink-600 font-semibold hover:scale-105 transition">Generate</button>
                    </div>
                </section>

                <section className="bg-white rounded-2xl shadow-lg p-10">
                    <h2 className="text-2xl font-semibold mb-6">Mint Wave Theme</h2>
                    <div className="p-10 rounded-xl text-white bg-gradient-to-r from-emerald-300 to-sky-300">
                        <h3 className="text-3xl font-bold">Hashtag Generator</h3>
                        <p className="mt-2 opacity-90">Generate trending hashtags instantly</p>
                        <button className="mt-6 px-6 py-3 rounded-lg bg-white text-emerald-600 font-semibold hover:scale-105 transition">Generate</button>
                    </div>
                </section>

                <section className="bg-white rounded-2xl shadow-lg p-10">
                    <h2 className="text-2xl font-semibold mb-6">Holographic Theme</h2>
                    <div className="p-10 rounded-xl text-white bg-gradient-to-r from-red-400 via-purple-500 to-blue-500">
                        <h3 className="text-3xl font-bold">Hashtag Generator</h3>
                        <p className="mt-2 opacity-90">Generate trending hashtags instantly</p>
                        <button className="mt-6 px-6 py-3 rounded-lg bg-white text-purple-600 font-semibold hover:scale-105 transition">Generate</button>
                    </div>
                </section>
            </div>
        </div>
    )
}

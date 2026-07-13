import React from 'react'
import heroImage from '../assets/hero.png'

const Banner = () => {
  return (
    <section className="relative mb-8 overflow-hidden rounded-lg border border-imdb-border bg-gradient-to-br from-imdb-card via-[#232323] to-black px-6 py-10 shadow-xl shadow-black/20 sm:px-8 lg:px-10">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 sm:block">
        <img
          src={heroImage}
          alt=""
          aria-hidden="true"
          className="absolute right-0 top-1/2 h-64 w-64 -translate-y-1/2 translate-x-8 object-contain opacity-30 lg:h-80 lg:w-80 lg:opacity-40"
        />
      </div>

      <div className="relative z-10 max-w-2xl">
        <p className="mb-3 inline-flex rounded-md bg-imdb-yellow px-3 py-1 text-xs font-bold uppercase tracking-wide text-black">
          Popular picks
        </p>
        <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl">
          Find your next movie night favorite
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-6 text-gray-300 sm:text-base">
          Browse trending movies, discover new titles, and keep track of what
          you want to watch next.
        </p>
      </div>
    </section>
  )
}

export default Banner

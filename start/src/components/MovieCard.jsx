import React from 'react'

function MovieCard({ movie: {
    title, poster_path, vote_average, overview,release_date,original_language
}
  
}) {
  return (
    <div className='movie-card' >
      <img src={poster_path ? `https://image.tmdb.org/t/p/w500${poster_path}` : ' No image  found'} alt={title} />
      <div className='mt-4'>
        <h2>{title}</h2>
        <div className='content'>
          <div className='rating'>
            <img src="./Vector.svg" alt="Star Icon" />
            <p> {vote_average? vote_average.toFixed(1) :'N/A'}</p>
          </div>
          
          <span>•</span>
          <p className='lang'>{original_language}</p>
          <span>•</span>
          <p className='year'>
            {release_date ? release_date.split('-') [0]:'N/A' }
          </p>

         </div>
        
       </div>
       


    </div>
  )
}

export default MovieCard
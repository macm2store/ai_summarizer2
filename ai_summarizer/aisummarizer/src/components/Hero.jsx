import {logo} from '../assets';

const Hero = () => {
  return (
    <header className="w-full flex justify-center items-center flex-col">
      <nav className='flex justify-between items-center w-full mb-10 pt-3'>
      <div className="flex items-center space-x-2">
      <img 
    src="/favicon.ico" // change path as per your assets folder
    alt="logo"
    className="w-10 h-10"
  />
    <p className="font-extrabold text-[30px]">KeyPoint</p>
  </div>
      
        
        
        

        <button type='button' onClick={() => window.open('https://github.com/theHARI962n/Summize')} className='black_btn'>
          GitHub
        </button>

      </nav>

      <h1 className='head_text'>
      Your AI Reading Assistant <br 
        className='max-md:hidden'
        />
        <span className='orange_gradient'>KEY-POINT</span>
      </h1>
      <h2 className='desc'>
      Paste a link, get a summary,Transform any article into a quick summary and focus on what really matters. Your knowledge, optimized — all in one place.
      </h2>
    </header>
  )
}

export default Hero
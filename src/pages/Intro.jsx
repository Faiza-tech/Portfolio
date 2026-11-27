import { FaArrowDown } from "react-icons/fa";
import { Link } from "react-scroll";
import '../pages/Intro.css'
import bg from '../assets/myPic.jpg'

const Intro = () => {

  // Function to handle the download action
  const handleDownload = () => {
   
    window.open(
      'https://livelink.cv/faiza-khan',
      '_blank',
      'noopener,noreferrer'
    );

  }

  return (
    <>
      <section id="intro">
        <div className="introContent">

          <span className='hello'> 👋 Hello, I am</span>


          <h1 className="introText">
            <span className="introName">Faiza Khan</span>
          </h1>

          <h2 className="jobTitle">
            Junior Full Stack Developer
          </h2>

          <p className="introPara">

            I build responsive full-stack web applications using React, Node.js, Express and PostgreSQL. Passionate about creating clean user interfaces, scalable APIs and modern web experiences.
          </p>
          <button className='btn' onClick={handleDownload}>
            View CV
          </button>
        </div>

        <img src={bg} alt="profile" className='bg' />



        <Link
          to="skills"
          smooth={true}
          duration={600}
          offset={-70}
          className="scrollDown"
        >
          <FaArrowDown />
        </Link>


      </section>


    </>
  )
}

export default Intro

import React from 'react'
// import './Footer.css'
const Footer = () => {
    let footerStyle={
        position:"relative",
        top:"60vh",
        width:"100%",
        border:"2px solid black",
        margin:3
    }
  return (
    <footer className='bg-dark text-light py-3'style={footerStyle}>
        <p className='text-center'>
            Copyright &copy; 2026muskan   
        </p>
    </footer>
  )
}

export default Footer

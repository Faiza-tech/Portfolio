import React from 'react'
import styles from './Footer.module.css'

const Footer = () => {
  return (
    <div>
      <footer className={styles.footer}>
        Copyright © {new Date().getFullYear()} Faiza Khan.
        All rights reserved.
      </footer>
    </div>
  )
}

export default Footer
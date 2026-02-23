import React from 'react'

const Portfolio = () => {
    return (
        <div className='body'>
            <header class="glass-header">
                <nav>
                    <div class="logo">KSA</div>
                    <ul class="nav-links">
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#education">Education</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </nav>
            </header>

            <main>
                <section id='home' className='hero-section'>
                    <div className='hero-content'>
                        <div className='profile-container'>
                            <img src='/images/profile_avatar.png' alt='Aakash' className='profile-avatar floating-animation' />
                        </div>
                        <span className='greeting'>Hello, I'm</span>
                        <h1>Aakash K S</h1>
                        <p className='subtitle'>Bsc-Cs Student & Aspiring MERN Stack Developer</p>
                        <div className='cta-buttons'>
                            <a href='#projects' className='btn primary'>View Projects</a>
                            <a href='#contact' className='btn secondary'>Contact Me</a>
                        </div>
                    </div>
                </section>

                <section id='about' className='cintent-section'>
                    <div className='glass-card'>
                        <h2>About Me</h2>
                        <div className='about-grid'>
                            <div className='about-text'>
                                <p>I am a dedicated Bachelor of Science (Bsc) student at A.R.C Viswanathan
                                    College. I am passionate about technology and building modern web solutions.</p>
                                <p>I am currently mastering the <strong>MERN Stack</strong> (MongoDB, Express.js, React,
                                    Node.js) at <strong>Livewireindia</strong>, equipping myself with full-stack development
                                    skills.</p>
                                <div class="personal-info">
                                    <div class="info-item">
                                        <i class="fas fa-map-marker-alt"></i>
                                        <span>No 15/1 Uthira South Street, Kuttalam, Mayiladuthurai</span>
                                    </div>
                                    <div class="info-item">
                                        <i class="fas fa-envelope"></i>
                                        <span>ksaakash2000@gmail.com</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                <section id="education" class="content-section">
                    <h2 class="section-title">Education Journey</h2>
                    <div class="timeline">
                        <div class="timeline-item">
                            <div class="timeline-content glass-card">
                                <span class="date">2016</span>
                                <h3>SSLC (10th Grade)</h3>
                                <p class="institution">Raj Vidyalaya Matric, Higher Secondary School, Kuttalam.</p>
                            </div>
                        </div>
                        <div class="timeline-item">
                            <div class="timeline-content glass-card">
                                <span class="date">2018</span>
                                <h3>HSC (12th Grade)</h3>
                                <p class="institution">Rice City Matric, Higher Secondary School, Aduthurai.
                                </p>
                            </div>
                        </div>
                        <div class="timeline-item">
                            <div class="timeline-content glass-card">
                                <span class="date">2019 - 2022</span>
                                <h3>Bachelor of Science (Bsc)</h3>
                                <p class="institution">A.R.C Viswanathan College, Sitharkadu, Mayiladuthurai</p>

                            </div>
                        </div>
                    </div>

                </section>

                <section id="contact" class="content-section">
                    <div class="glass-card contact-card">
                        <h2>Get In Touch</h2>
                        <p>Feel free to reach out for collaborations or just a friendly hello</p>

                        <div class="contact-details">
                            <a href="mailto:ksaakash2000@gmail.com" class="contact-link">
                                <i class="fas fa-envelope"></i>
                                ksaakash2000@gmail.com
                            </a>
                            <a href="tel:+918015912838" class="contact-link">
                                <i class="fas fa-phone"></i>
                                +91 8015912838
                            </a>
                        </div>
                    </div>
                </section>
            </main>

            <footer>
                <p>&copy; 2026 Aakash K S All rights reserved.</p>
            </footer>
        </div>
    )
}

export default Portfolio
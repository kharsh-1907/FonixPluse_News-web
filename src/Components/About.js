import React from 'react'

const About = () => {
    return (
        <div className="container my-5 pt-5">
            <h2 className="text-center mb-4">About FonixPluse</h2>

            <div className="accordion" id="accordionExample">

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne">
                            What is FonixPluse?
                        </button>
                    </h2>
                    <div id="collapseOne" className="accordion-collapse collapse show">
                        <div className="accordion-body">
                            FonixPluse is a React-based news application that allows users to read the latest news from different categories.
                        </div>
                    </div>
                </div>

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo">
                            How does FonixPluse work?
                        </button>
                    </h2>
                    <div id="collapseTwo" className="accordion-collapse collapse">
                        <div className="accordion-body">
                            FonixPluse uses NewsAPI to fetch news articles and displays them according to the selected category.
                        </div>
                    </div>
                </div>

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree">
                            Features
                        </button>
                    </h2>
                    <div id="collapseThree" className="accordion-collapse collapse">
                        <div className="accordion-body">
                            <ul>
                                <li>Different news categories</li>
                                <li>Latest news articles</li>
                                <li>Infinite scrolling</li>
                                <li>Responsive design</li>
                                <li>Original article links</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour">
                            Technologies Used
                        </button>
                    </h2>
                    <div id="collapseFour" className="accordion-collapse collapse">
                        <div className="accordion-body">
                            <ul>
                                <li>React.js</li>
                                <li>JavaScript</li>
                                <li>Bootstrap</li>
                                <li>NewsAPI</li>
                                <li>React Infinite Scroll</li>
                            </ul>
                        </div>
                    </div>
                </div>

                <div className="accordion-item">
                    <h2 className="accordion-header">
                        <button className="accordion-button collapsed" type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive">
                            Our Goal
                        </button>
                    </h2>
                    <div id="collapseFive" className="accordion-collapse collapse">
                        <div className="accordion-body">
                            Our goal is to provide a simple and convenient platform where users can quickly discover and read news from different topics.
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default About
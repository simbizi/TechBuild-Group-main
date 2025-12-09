import React, { useState, useEffect } from "react";

export default function Projects() {
  // Grid images
  const images = [
    { 
      src: '/images/buildarchitect.PNG', 
      alt: 'Build Architect', 
      caption: 'Concept & architect sketch', 
      description: 'Early concept sketches showing massing, circulation and site layout for the proposed development.' 
    },
    { 
      src: '/images/Plan details.PNG', 
      alt: 'Plan Details', 
      caption: 'Plan and details', 
      description: 'Detailed floor plans and annotations highlighting room dimensions, structural notes and material callouts.' 
    },
    { 
      src: '/images/structure_of_civil.jpeg', 
      alt: 'Structure of Civil', 
      caption: 'Structural overview', 
      description: 'Structural diagrams illustrating beam and column placement, load paths and foundation considerations.' 
    },
    { 
      src: '/images/arch1.jpg', 
      alt: 'Interior Design', 
      caption: 'Interior layout', 
      description: 'Interior renderings showcasing spatial flow, furniture placement, and lighting strategy.' 
    },
    { 
      src: '/images/3D_model_structure.jpeg', 
      alt: '3D Model Structure', 
      caption: '3D structural model', 
      description: '3D structural visualization showing building layout, framework, and spatial arrangement.' 
    },
    { 
      src: '/images/swe1.jpg', 
      alt: '3D Model', 
      caption: 'Programming', 
      description: 'Code development and logic implementation in a software environment.' 
    },
  ];

  // Slideshow images
  const slideshowImages = [
    { src: '/images/1000097474.jpg', caption: 'Before',  },
    { src: '/images/1000097475.jpg', caption: 'After',  },
    { src: '/images/1000097476.jpg', caption: 'Before',  },
    { src: '/images/1000097477.jpg', caption: 'After',  },
    { src: '/images/1000097478.jpg', caption: 'Before',  },
    { src: '/images/1000097479.jpg', caption: 'After',  },
    { src: '/images/1000097480.jpg', caption: 'Before',  },
    { src: '/images/1000097481.jpg', caption: 'After',  },
    { src: '/images/1000097486.jpg', caption: 'Before', },
    { src: '/images/1000097487.jpg', caption: 'After',  },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slideshowImages.length);
    }, 4000); // change every 4 seconds
    return () => clearInterval(interval);
  }, [slideshowImages.length]);

  return (
    <section className="container projects-page">
      <h2>Projects</h2>
      <p className="lead">
        Representative project images and notes from our recent designs.
      </p>

      {/* Grid of projects */}
      <div className="projects-grid">
        {images.map((img, idx) => (
          <figure key={idx} className="project-item">
            <img src={img.src} alt={img.alt} />
            <figcaption>
              <strong>{img.caption}</strong>
              <p className="project-desc">{img.description}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Slideshow section */}
      <div className="projects-slideshow">
        <img
          key={currentIndex}
          src={slideshowImages[currentIndex].src}
          alt={slideshowImages[currentIndex].caption}
          className="slideshow-image"
        />
        <div className="slideshow-caption">
          <h4>{slideshowImages[currentIndex].caption}</h4>
          <p>{slideshowImages[currentIndex].description}</p>
        </div>
      </div>

      {/* Conclusion */}
      <div className="projects-conclusion">
        <h3>Conclusion</h3>
        <p className="muted">
          These visuals show our workflow: concept, detailed planning, and
          structural design, core strengths of TechBuild Group.
        </p>
      </div>
    </section>
  );
}

import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { Link as ScrollLink } from 'react-scroll';
import CertificateModal from './CertificateModal';

const CertificateSlider = ({ certificates }) => {
    const [selectedImage, setSelectedImage] = React.useState(null);

    if (!certificates || certificates.length === 0) {
        return (
            <div className="text-center text-gray-500 py-8">
                <p>No hay certificados disponibles.</p>
            </div>
        );
    }

    const settings = {
        dots: true,
        infinite: certificates.length > 3, // Solo bucle si hay más de 3 imágenes
        speed: 500,
        slidesToShow: Math.min(3, certificates.length), // Muestra 3 imágenes o menos si no hay suficientes
        slidesToScroll: 1,
        draggable: true,
        responsive: [
            {
                breakpoint: 800, // Pantallas medianas
                settings: {
                    slidesToShow: Math.min(2, certificates.length), // Muestra 2 o menos imágenes
                },
            },
            {
                breakpoint: 600, // Pantallas pequeñas
                settings: {
                    slidesToShow: 1, // Muestra solo 1 imagen
                },
            },
        ],
    };

    const openCertificateModal = (image) => {
        setSelectedImage(image);
    };

    return (
        <section name="Educacion" className="relative w-full text-white">
            <div className="max-w-screen-lg p-4 mx-auto flex flex-col justify-center">
                <div className="mb-6">
                    <h2 className="text-4xl font-bold inline border-b-4 border-primary-color/40 pb-2">Educación</h2>
                    <p className="py-4">Explora algunos de mis certificados</p>
                </div>

                <Slider {...settings} className="grid w-[90%] lg:w-full mx-auto">
                    {certificates.map((certificate, index) => (
                        <div
                            key={index}
                            onClick={() => openCertificateModal(certificate.image)}
                            className="p-4 cursor-zoom-in"
                        >
                            <img
                                src={certificate.image}
                                alt={`Certificate ${index + 1}`}
                                className="mx-auto w-full h-[200px] lg:h-[220px] rounded-md object-contain"
                            />
                        </div>
                    ))}
                </Slider>
            </div>

            <ScrollLink
                to="Contacto"
                smooth
                duration={500}
                className="absolute bottom-2 left-1/2 transform -translate-x-1/2 cursor-pointer hover:text-primary-color"
            >
                <i className="bx bx-chevron-down text-7xl text-gray-400 animate-bounce"></i>
            </ScrollLink>

            <CertificateModal selectedImage={selectedImage} setSelectedImage={setSelectedImage} />
        </section>
    );
};

export default CertificateSlider;

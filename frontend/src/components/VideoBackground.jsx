import React from 'react';
import './VideoBackground.css';

const VideoBackground = ({ videoUrl, opacity = 0.3 }) => {
    return (
        <div className="video-bg-container">
            <video
                autoPlay
                loop
                muted
                playsInline
                className="video-bg"
                style={{ opacity }}
            >
                <source src={videoUrl} type="video/mp4" />
            </video>
            <div className="video-overlay-dark"></div>
        </div>
    );
};

export default VideoBackground;

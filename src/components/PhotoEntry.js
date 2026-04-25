import React from 'react';
import './master.css';

class PhotoEntry extends React.Component {
    render() {

        console.log("this.props.breed = " + this.props.breed);

        const image_path = "../images/" + this.props.src;

        return <div className = "photo-entry-block">
            <a href={image_path}>
                <img className="photo-img" src={image_path} alt="Guina Pig"/>
            </a>
            <h4>{this.props.name}</h4>
            <h5>Breed: {this.props.breed}</h5>
            <h5>Favorite Snack: {this.props.favorite_snack}</h5>
            <h6>Photo by: {this.props.photo_by}</h6>
            
        </div>
    }
}

export default PhotoEntry;



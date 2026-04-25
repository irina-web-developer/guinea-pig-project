import React from 'react';
import PhotoEntry from './PhotoEntry';
import entries from './data/photo-entries';

class AlbumMaker extends React.Component {
    
    render() {

return (
    <div className='flex-container'>
        {
            entries.itemlist.map((photo) => {
                return <PhotoEntry key={photo.src} src={photo.src} name={photo.name} breed={photo.breed} favorite_snack={photo.favorite_snack} photo_by={photo.photo_by}> </PhotoEntry>
            })
        }

        {/*<PhotoEntry src="GuineaPig1.jpg" name="Milky123" breed="American123"/>*/}
    </div>

)

    }
}

export default AlbumMaker;